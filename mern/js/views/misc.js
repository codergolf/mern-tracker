// ═══════════════════════════════════════════════════
// VIEW: HEATMAP, ACHIEVEMENTS, EXPORT, BACKUP/RESTORE
// ═══════════════════════════════════════════════════

const BADGES = [
  {
    id: 'first_step',
    name: 'First Step',
    icon: '🚀',
    desc: 'Mark your first topic as done',
    category: 'Milestones',
    check: () => overall().done >= 1,
    progress: () => [overall().done, 1]
  },
  {
    id: 'ten_done',
    name: 'Double Digits',
    icon: '🎯',
    desc: 'Complete 10 topics',
    category: 'Milestones',
    check: () => overall().done >= 10,
    progress: () => [overall().done, 10]
  },
  {
    id: 'halfway',
    name: 'Halfway There',
    icon: '🏃‍♂️',
    desc: 'Complete 50% of the syllabus',
    category: 'Milestones',
    check: () => {
      const o = overall();
      return o.tot > 0 && o.done >= Math.ceil(o.tot / 2);
    },
    progress: () => {
      const o = overall();
      return [o.done, Math.ceil(o.tot / 2)];
    }
  },
  {
    id: 'graduate',
    name: 'MERN Master',
    icon: '👑',
    desc: 'Complete all topics in the syllabus!',
    category: 'Milestones',
    check: () => {
      const o = overall();
      return o.tot > 0 && o.done === o.tot;
    },
    progress: () => {
      const o = overall();
      return [o.done, o.tot];
    }
  },
  {
    id: 'streak_3',
    name: 'Consistency is Key',
    icon: '🔥',
    desc: 'Maintain a 3-day study streak',
    category: 'Streaks',
    check: () => (D.streak || 0) >= 3,
    progress: () => [D.streak || 0, 3]
  },
  {
    id: 'streak_7',
    name: 'Unstoppable',
    icon: '⚡',
    desc: 'Maintain a 7-day study streak',
    category: 'Streaks',
    check: () => (D.streak || 0) >= 7,
    progress: () => [D.streak || 0, 7]
  },
  {
    id: 'subtopic_scholar',
    name: 'Deep Learner',
    icon: '📚',
    desc: 'Check 15 subtopics',
    category: 'Learning',
    check: () => {
      let c = 0;
      for (const m of mods()) {
        c += modStat(m).sd;
      }
      return c >= 15;
    },
    progress: () => {
      let c = 0;
      for (const m of mods()) {
        c += modStat(m).sd;
      }
      return [c, 15];
    }
  },
  {
    id: 'interview_prep',
    name: 'Ready for Battle',
    icon: '🎤',
    desc: 'Rate 10 interview questions',
    category: 'Interviews',
    check: () => Object.keys(D.iqAnswers || {}).length >= 10,
    progress: () => [Object.keys(D.iqAnswers || {}).length, 10]
  },
  {
    id: 'job_applicant',
    name: 'Hustler',
    icon: '💼',
    desc: 'Track your first job application',
    category: 'Career',
    check: () => (D.jobs || []).length >= 1,
    progress: () => [(D.jobs || []).length, 1]
  },
  {
    id: 'timer_master',
    name: 'Focus Champion',
    icon: '⏱',
    desc: 'Accumulate 2 hours (120 min) of study time',
    category: 'Learning',
    check: () => (D.tTotal || 0) >= 120,
    progress: () => [Math.round(D.tTotal || 0), 120]
  }
];

// ───────────────────────────────────────────────────
// 1. Activity Heatmap
// ───────────────────────────────────────────────────

function renderHeatmap(c) {
  const log = D.al || {};
  const weeks = 52, days = 7;
  const today = new Date();
  let cols = [];
  for (let w = weeks - 1; w >= 0; w--) {
    const col = [];
    for (let d = 0; d < days; d++) {
      const dt = new Date(today);
      dt.setDate(dt.getDate() - (w * 7 + (days - 1 - d)));
      const key = dt.toDateString();
      col.push({ d: dt.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }), v: log[key] || 0 });
    }
    cols.push(col);
  }
  let h = `<div class="hm-wrap"><div style="font-size:16px;font-weight:700;margin-bottom:4px">Activity Heatmap</div><div style="font-size:12px;color:rgba(0,0,0,.65);margin-bottom:14px">Every topic marked or subtopic checked = green square</div>
  <div class="hm-card"><div class="hm-title">📅 This year — ${Object.keys(log).length} active days</div>
  <div class="hm-grid">${cols.map(col => `<div class="hm-col">${col.map(cell => `<div class="hm-cell${cell.v === 0 ? '' : cell.v <= 2 ? ' l1' : cell.v <= 5 ? ' l2' : cell.v <= 10 ? ' l3' : ' l4'}" title="${cell.d}: ${cell.v} actions"></div>`).join('')}</div>`).join('')}</div>
  <div class="hm-legend">Less <div class="hml" style="background:var(--bg5)"></div><div class="hml l1"></div><div class="hml l2"></div><div class="hml l3"></div><div class="hml l4"></div> More</div></div>
  <div class="mod-grid">${mods().map(m => {
    const { tot, done } = modStat(m);
    const pct = tot ? Math.round(done / tot * 100) : 0;
    return `<div class="mod-stat" onclick="selMod('${m.id}');V('syllabus')"><div class="ms-top"><div class="sbi-dot" style="background:${m.color}"></div><div class="ms-name">${m.icon} ${m.name}</div></div><div class="ms-bar"><div class="ms-barf" style="width:${pct}%;background:${m.color}"></div></div><div class="ms-bot"><span>${done}/${tot}</span><span style="color:${m.color}">${pct}%</span></div></div>`;
  }).join('')}</div></div>`;
  c.innerHTML = h;
}

// ───────────────────────────────────────────────────
// 2. Achievements & Badges System
// ───────────────────────────────────────────────────

function checkNewBadges() {
  const prev = D.unlockedBadges || [];
  const now = BADGES.filter(b => b.check()).map(b => b.id);
  const newOnes = now.filter(id => !prev.includes(id));
  if (newOnes.length) {
    D.unlockedBadges = now;
    sv();
    newOnes.forEach(id => {
      const badge = BADGES.find(b => b.id === id);
      if (badge) showToast('🏆 Badge unlocked: ' + badge.name + '!');
    });
  }
}

function renderAchievements(c) {
  const unlocked = BADGES.filter(b => b.check()).map(b => b.id);
  const unlockedCount = unlocked.length;
  const { tot, done } = overall();
  const totalStudyHours = Math.round((D.tTotal || 0) / 60 * 10) / 10;
  const streak = D.streak || 0;
  const categories = [...new Set(BADGES.map(b => b.category))];

  let h = `<div style="max-width:860px;margin:0 auto;">
    <div class="streak-card">
      <div>
        <div style="font-size:13px;font-weight:800;text-transform:uppercase;margin-bottom:6px;color:rgba(255,225,53,.7)">Current Streak</div>
        <div class="streak-num">${streak} 🔥</div>
      </div>
      <div style="flex:1;padding-left:24px;border-left:2px solid rgba(255,225,53,.3)">
        <div class="streak-title">Keep Going!</div>
        <div class="streak-sub">Every day you study counts. Miss a day, streak resets.</div>
      </div>
      <div style="text-align:right">
        <div style="font-size:36px;font-weight:700;font-family:var(--m)">${unlockedCount}/${BADGES.length}</div>
        <div style="font-size:11px;color:rgba(255,225,53,.6);text-transform:uppercase;font-weight:800">Badges earned</div>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-box"><div class="stat-val" style="color:var(--g)">${done}</div><div class="stat-lbl">Topics Done</div></div>
      <div class="stat-box"><div class="stat-val" style="color:var(--b)">${streak}</div><div class="stat-lbl">Day Streak</div></div>
      <div class="stat-box"><div class="stat-val" style="color:var(--o)">${totalStudyHours}h</div><div class="stat-lbl">Study Time</div></div>
      <div class="stat-box"><div class="stat-val" style="color:var(--p)">${(D.jobs || []).length}</div><div class="stat-lbl">Jobs Applied</div></div>
    </div>`;

  for (const cat of categories) {
    const catBadges = BADGES.filter(b => b.category === cat);
    h += `<div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;padding:8px 12px;background:var(--black);color:var(--y);margin-bottom:10px;">${cat}</div>
    <div class="ach-grid">`;
    for (const badge of catBadges) {
      const isUnlocked = badge.check();
      const prog = badge.progress ? badge.progress() : null;
      const pct = prog ? Math.round(prog[0] / prog[1] * 100) : (isUnlocked ? 100 : 0);
      h += `<div class="ach-card ${isUnlocked ? 'unlocked' : 'locked'}">
        <span class="ach-icon">${badge.icon}</span>
        <div class="ach-name">${badge.name}</div>
        <div class="ach-desc">${badge.desc}</div>
        ${prog && !isUnlocked ? `<div class="ach-progress"><div class="ach-prog-fill" style="width:${pct}%"></div></div><div style="font-family:var(--m);font-size:10px;margin-top:4px;font-weight:700;color:rgba(0,0,0,.45)">${prog[0]}/${prog[1]}</div>` : ''}
        <div class="ach-badge ${isUnlocked ? 'done' : 'locked'}">${isUnlocked ? '✓ Unlocked' : 'Locked'}</div>
      </div>`;
    }
    h += `</div>`;
  }
  h += `</div>`;
  c.innerHTML = h;
}

// ───────────────────────────────────────────────────
// 3. Notes Export & Backups
// ───────────────────────────────────────────────────

function generateNotesText() {
  const lines = [];
  lines.push('═══════════════════════════════════════');
  lines.push('  MERN STACK STUDY NOTES');
  lines.push('  Generated: ' + new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }));
  lines.push('═══════════════════════════════════════');
  lines.push('');

  const { tot, done } = overall();
  lines.push(`Overall Progress: ${done}/${tot} topics (${tot ? Math.round(done / tot * 100) : 0}%)`);
  lines.push(`Study Streak: ${D.streak || 0} days`);
  lines.push(`Total Study Time: ${Math.round((D.tTotal || 0) / 60 * 10) / 10} hours`);
  lines.push('');

  for (const mod of mods()) {
    const { done: md, tot: mt } = modStat(mod);
    if (md === 0) continue; // skip empty modules
    lines.push('───────────────────────────────────────');
    lines.push(`${mod.icon} ${mod.name.toUpperCase()} — ${md}/${mt} done`);
    lines.push('───────────────────────────────────────');
    for (const sec of mod.sections) {
      const doneTops = sec.topics.filter(t => ts(t.id).status === 'done');
      const noteTops = sec.topics.filter(t => { const tst = ts(t.id); return tst.note || tst.code || tst.res; });
      if (doneTops.length === 0 && noteTops.length === 0) continue;
      lines.push('');
      lines.push(`  ▸ ${sec.title}`);
      for (const tp of sec.topics) {
        const tst = ts(tp.id);
        if (tst.status === 'todo' && !tst.note && !tst.code && !tst.res) continue;
        const status = tst.status === 'done' ? '✓' : tst.status === 'inprog' ? '~' : '○';
        lines.push(`    ${status} ${tp.name}`);
        if (tst.note) lines.push(`      📝 ${tst.note}`);
        if (tst.res) lines.push(`      🔗 ${tst.res}`);
        if (tst.code) {
          lines.push('      💻 Code:');
          const codeLines = tst.code.replace(/\n/g, '\n').split('\n');
          codeLines.forEach(cl => lines.push('         ' + cl));
        }
        // Subtopics
        const subs = tp.subs || [];
        const doneS = subs.filter((_, i) => tst.subs && tst.subs[i]);
        if (doneS.length > 0) lines.push(`      ✅ Subtopics done: ${doneS.join(', ')}`);
      }
    }
    lines.push('');
  }

  // Interview Q ratings
  const iqAnswers = D.iqAnswers || {};
  const gotIt = Object.values(iqAnswers).filter(v => v === 'easy').length;
  const missed = Object.values(iqAnswers).filter(v => v === 'hard').length;
  if (Object.keys(iqAnswers).length > 0) {
    lines.push('───────────────────────────────────────');
    lines.push('🎤 INTERVIEW Q PROGRESS');
    lines.push('───────────────────────────────────────');
    lines.push(`  ✓ Got it: ${gotIt}`);
    lines.push(`  ~ Kinda: ${Object.values(iqAnswers).filter(v => v === 'again').length}`);
    lines.push(`  ✗ Missed: ${missed}`);
    lines.push('');
  }

  return lines.join('\n');
}

function generateProgressCSV() {
  const rows = ['Module,Section,Topic,Level,Status,Note,Resource'];
  for (const mod of mods()) {
    for (const sec of mod.sections) {
      for (const tp of sec.topics) {
        const tst = ts(tp.id);
        const note = (tst.note || '').replace(/,/g, ';').replace(/\n/g, ' ');
        rows.push([mod.name, sec.title, tp.name, tp.level || '', tst.status, note, tst.res || ''].join(','));
      }
    }
  }
  return rows.join('\n');
}

function renderExport(c) {
  const notesText = generateNotesText();
  const csvText = generateProgressCSV();
  const { tot, done } = overall();
  const topicsWithNotes = allTopics().filter(t => { const tst = ts(t.id); return tst.note || tst.code || tst.res; });

  c.innerHTML = `<div class="export-view">
    <div style="font-size:16px;font-weight:800;text-transform:uppercase;margin-bottom:4px">Export Notes & Progress</div>
    <div style="font-size:12px;color:rgba(0,0,0,.6);font-weight:500;margin-bottom:16px">Download your notes, progress CSV, or copy to clipboard</div>

    <div class="export-section">
      <div class="export-title">📊 Quick Stats</div>
      <div style="display:flex;gap:16px;flex-wrap:wrap;">
        <div class="stat-box" style="flex:1;min-width:120px"><div class="stat-val" style="color:var(--g)">${done}/${tot}</div><div class="stat-lbl">Topics Done</div></div>
        <div class="stat-box" style="flex:1;min-width:120px"><div class="stat-val" style="color:var(--b)">${topicsWithNotes.length}</div><div class="stat-lbl">Topics with Notes</div></div>
        <div class="stat-box" style="flex:1;min-width:120px"><div class="stat-val" style="color:var(--o)">${D.streak || 0}</div><div class="stat-lbl">Day Streak</div></div>
        <div class="stat-box" style="flex:1;min-width:120px"><div class="stat-val" style="color:var(--p)">${Math.round((D.tTotal || 0) / 60 * 10) / 10}h</div><div class="stat-lbl">Study Time</div></div>
      </div>
    </div>

    <div class="export-section">
      <div class="export-title">📝 Study Notes (Done topics + all notes)</div>
      <div class="export-preview" id="notesPreview">${notesText.replace(/</g, '&lt;')}</div>
      <button class="export-btn primary" onclick="downloadFile('mern-notes.txt', generateNotesText())">⬇ Download .txt</button>
      <button class="export-btn secondary" onclick="copyExport(generateNotesText())">📋 Copy to Clipboard</button>
    </div>

    <div class="export-section">
      <div class="export-title">📊 Progress CSV (all topics with status)</div>
      <div class="export-preview">${csvText.slice(0, 500).replace(/</g, '&lt;')}${csvText.length > 500 ? '\n...' : ''}  </div>
      <button class="export-btn green" onclick="downloadFile('mern-progress.csv', generateProgressCSV())">⬇ Download .csv</button>
      <button class="export-btn secondary" onclick="copyExport(generateProgressCSV())">📋 Copy CSV</button>
    </div>

    <div class="export-section">
      <div class="export-title">💾 Backup & Restore</div>
      <div style="font-size:12px;color:rgba(0,0,0,.6);font-weight:500;margin-bottom:10px">Save your entire tracker data (all progress, notes, jobs, goals) as a JSON backup file</div>
      <button class="export-btn primary" onclick="downloadBackup()">⬇ Download Backup (JSON)</button>
      <button class="export-btn secondary" onclick="document.getElementById('restoreFile').click()">📂 Restore Backup</button>
      <input type="file" id="restoreFile" accept=".json" style="display:none" onchange="restoreBackup(this)">
    </div>
  </div>`;
}

function downloadFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Downloaded: ' + filename);
}

function copyExport(text) {
  navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard!'));
}

function downloadBackup() {
  const backup = JSON.stringify(D, null, 2);
  downloadFile('mern-tracker-backup-' + new Date().toISOString().slice(0, 10) + '.json', backup);
}

function restoreBackup(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      Object.assign(D, data);
      sv();
      showToast('Backup restored successfully!');
      renderAll();
    } catch (err) {
      showToast('Error: Invalid backup file');
    }
  };
  reader.readAsText(file);
}
