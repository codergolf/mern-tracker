// ═══════════════════════════════════════════════════
// VIEW: PROJECTS, GOALS, RESUME, JOBS, & COMPANIES TRACKERS
// ═══════════════════════════════════════════════════

// ───────────────────────────────────────────────────
// 1. Projects Tracker
// ───────────────────────────────────────────────────

function getProjState(pid, i) {
  const k = 'p_' + pid + '_' + i;
  return D[k] || false;
}

function toggleProjItem(pid, i) {
  const k = 'p_' + pid + '_' + i;
  D[k] = !D[k];
  touchDay();
  sv();
  renderContent();
}

function renderProjects(c) {
  const projects = D.customProjects ? [...DEFAULT_PROJECTS, ...D.customProjects] : DEFAULT_PROJECTS;
  let h = `<div class="proj-view">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
      <div>
        <div style="font-size:16px;font-weight:800;text-transform:uppercase">Project Tracker</div>
        <div style="font-size:12px;color:rgba(0,0,0,.6);font-weight:500">Track features, deploy checklist, GitHub polish for each project</div>
      </div>
      <button class="addbtn" onclick="openAddProject()">+ Add Project</button>
    </div>`;

  for (const proj of projects) {
    const done = proj.features.filter((_, i) => getProjState(proj.id, i)).length;
    const pct = proj.features.length ? Math.round(done / proj.features.length * 100) : 0;
    h += `<div class="proj-card">
      <div class="proj-hdr">
        <div class="proj-icon">${proj.icon}</div>
        <div class="proj-info">
          <div class="proj-name">${proj.name}</div>
          <div class="proj-tech">${proj.tech}</div>
        </div>
        <div>
          <div class="proj-pct">${pct}%</div>
          <div style="font-size:10px;text-align:right;font-weight:700;color:rgba(0,0,0,.4);text-transform:uppercase;margin-top:2px">${done}/${proj.features.length}</div>
        </div>
      </div>
      <div class="proj-bar"><div class="proj-barf" style="width:${pct}%"></div></div>
      <div class="proj-chk-list">
        ${proj.features.map((f, i) => {
      const done2 = getProjState(proj.id, i);
      return `<div class="proj-chk-item${done2 ? ' done-item' : ''}" onclick="toggleProjItem('${proj.id}',${i})">
            <div class="sub-chk" style="flex-shrink:0">${done2 ? '✓' : ''}</div>
            <span>${f}</span>
          </div>`;
    }).join('')}
      </div>
    </div>`;
  }
  h += `</div>`;
  c.innerHTML = h;
}

function openAddProject() {
  openMdl('Add Project', `
    <label class="mlbl">Project Name</label><input class="minp" id="pN" placeholder="e.g. Job Application Tracker">
    <label class="mlbl">Icon (emoji)</label><input class="minp" id="pI" placeholder="🚀">
    <label class="mlbl">Tech Stack</label><input class="minp" id="pT" placeholder="Next.js · TypeScript · MongoDB">
    <label class="mlbl">Features (one per line)</label>
    <textarea class="minp" id="pF" style="height:120px;resize:vertical" placeholder="User authentication with Google OAuth&#10;Job application kanban board&#10;AI skill matcher with OpenAI&#10;Deploy on Vercel"></textarea>
    <div class="mbtn-row"><button class="mbtn sec" onclick="closeMdl()">Cancel</button><button class="mbtn pri" onclick="doAddProject()">Add Project</button></div>`);
}

function doAddProject() {
  const name = document.getElementById('pN').value.trim();
  if (!name) return;
  const feats = document.getElementById('pF').value.trim().split('\n').map(s => s.trim()).filter(Boolean);
  if (!D.customProjects) D.customProjects = [];
  D.customProjects.push({
    id: 'cp_' + Date.now(),
    name,
    icon: document.getElementById('pI').value || '📁',
    tech: document.getElementById('pT').value || '',
    features: feats
  });
  sv();
  closeMdl();
  renderContent();
}

// ───────────────────────────────────────────────────
// 2. Goals Tracker
// ───────────────────────────────────────────────────

function renderGoals(c) {
  const goals = D.goals || [];
  const done = goals.filter(g => g.done).length;
  const pct = goals.length ? Math.round(done / goals.length * 100) : 0;
  const rev = allTopics().filter(t => {
    const tst = ts(t.id);
    return tst.status === 'done' && tst.dueRev;
  }).sort((a, b) => ts(a.id).dueRev - ts(b.id).dueRev).slice(0, 8);

  c.innerHTML = `<div class="goals-view">
    <div class="week-card">
      <div class="wc-top"><div><div class="wc-title">This Week's Goals</div><div class="wc-sub">Set specific achievable targets</div></div><div class="wc-pct">${pct}%</div></div>
      <div class="wc-bar"><div class="wc-barf" style="width:${pct}%"></div></div>
      <div class="wc-stat">${done} / ${goals.length} goals complete</div>
    </div>
    <div class="goal-add"><input class="goal-inp" id="gInp" placeholder='e.g. "Complete all React hooks topics"' onkeydown="if(event.key==='Enter')addGoal()"><button class="goal-addbtn" onclick="addGoal()">+ Add</button></div>
    ${goals.length ? goals.map((g, i) => `<div class="gitem${g.done ? ' gd' : ''}"><div class="g-chk" onclick="togGoal(${i})">${g.done ? '✓' : ''}</div><div class="g-txt">${g.text}</div><button class="g-del" onclick="delGoal(${i})">✕</button></div>`).join('') : '<div style="text-align:center;padding:24px;color:rgba(0,0,0,.45)">No goals yet — add your first! 🎯</div>'}
    <div class="rev-sec"><div class="rev-title">Spaced repetition schedule</div>
    ${rev.map(t => {
    const due = ts(t.id).dueRev;
    const now = Date.now();
    const diff = Math.round((due - now) / 86400000);
    let cls = 'up', lbl = 'in ' + diff + 'd';
    if (diff <= 0) {
      cls = 'ov'; lbl = 'overdue!';
    } else if (diff === 1) {
      cls = 'td'; lbl = 'tomorrow';
    }
    return `<div class="rev-item"><div class="rev-dot" style="background:${t.modColor}"></div><div class="rev-name">${t.name} <span style="color:rgba(0,0,0,.45);font-size:10px">(${t.module})</span></div><div class="rev-due ${cls}">${lbl}</div></div>`;
  }).join('') || '<div style="font-size:12px;color:rgba(0,0,0,.45);padding:8px 0">Mark topics as Done and rate in Flashcards to build schedule.</div>'}
    </div></div>`;
}

function getDailyPlan() {
  const inprog = allTopics().filter(t => ts(t.id).status === 'inprog').slice(0, 3);
  const overdue = allTopics().filter(t => {
    const tst = ts(t.id);
    return tst.status === 'done' && tst.dueRev && tst.dueRev < Date.now();
  }).slice(0, 2);
  const nextUp = allTopics().filter(t => ts(t.id).status === 'todo' && t.level === 'must').slice(0, 3);
  return { inprog, overdue, nextUp };
}

function addGoal() {
  const inp = document.getElementById('gInp');
  if (!inp || !inp.value.trim()) return;
  if (!D.goals) D.goals = [];
  D.goals.push({ text: inp.value.trim(), done: false });
  sv();
  renderContent();
}

function togGoal(i) {
  if (!D.goals) return;
  D.goals[i].done = !D.goals[i].done;
  sv();
  renderContent();
}

function delGoal(i) {
  if (!D.goals) return;
  D.goals.splice(i, 1);
  sv();
  renderContent();
}

// ───────────────────────────────────────────────────
// 3. Resume & ATS Skills Tracker
// ───────────────────────────────────────────────────

function renderResume(c) {
  const allT = allTopics();
  const byMod = {};
  for (const t of allT) {
    if (!byMod[t.module]) byMod[t.module] = { color: t.modColor, topics: [] };
    byMod[t.module].topics.push(t);
  }

  const doneSkills = allT.filter(t => ts(t.id).status === 'done');
  const inProgSkills = allT.filter(t => ts(t.id).status === 'inprog');

  const resumeReady = doneSkills.filter(t => t.level === 'must');
  const resumeLearning = inProgSkills.filter(t => t.level === 'must');

  const atsKeywords = {
    'Frontend': ['React.js', 'Next.js 14', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'shadcn/ui', 'TanStack Query', 'Zustand', 'Framer Motion', 'React Hook Form + Zod'],
    'Backend': ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'MongoDB', 'Mongoose', 'Redis', 'Multer', 'Cloudinary'],
    'Real-time': ['Socket.io', 'WebSockets', 'Canvas API', 'Server-Sent Events'],
    'DevOps': ['Git', 'GitHub', 'Vercel', 'Railway', 'Docker', 'GitHub Actions', 'MongoDB Atlas'],
    'AI': ['OpenAI API', 'Prompt Engineering', 'AI Integration'],
  };

  let h = `<div class="resume-view">
    <div style="font-size:16px;font-weight:800;text-transform:uppercase;margin-bottom:4px">Resume & Skills Tracker</div>
    <div style="font-size:12px;color:rgba(0,0,0,.6);font-weight:500;margin-bottom:16px">Track what to add to your resume based on your progress</div>

    <div class="resume-card">
      <div class="resume-section-title">✅ Resume-Ready Skills (Done + Must Know)</div>
      <div>${resumeReady.length ? resumeReady.map(t => `<span class="skill-chip new">${t.name}</span>`).join('') : '<span style="font-size:12px;color:rgba(0,0,0,.4);font-weight:500">Mark topics as Done to see them here</span>'}</div>
    </div>

    <div class="resume-card">
      <div class="resume-section-title">🟡 In Progress (Learning — add to resume soon)</div>
      <div>${resumeLearning.length ? resumeLearning.map(t => `<span class="skill-chip learning">${t.name}</span>`).join('') : '<span style="font-size:12px;color:rgba(0,0,0,.4);font-weight:500">Nothing in progress yet</span>'}</div>
    </div>

    <div class="resume-card">
      <div class="resume-section-title">📋 ATS Keywords — Copy to Resume</div>
      <div style="font-size:12px;color:rgba(0,0,0,.6);font-weight:500;margin-bottom:10px">These keywords are searched by ATS systems. Add the ones you know.</div>
      ${Object.entries(atsKeywords).map(([cat, kws]) => `
        <div style="margin-bottom:12px">
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;margin-bottom:5px;color:rgba(0,0,0,.5)">${cat}</div>
          <div>${kws.map(kw => `<span class="skill-chip" style="cursor:pointer" onclick="copyText('${kw}')" title="Click to copy">${kw}</span>`).join('')}</div>
        </div>`).join('')}
    </div>

    <div class="resume-card">
      <div class="resume-section-title">📊 Progress by Module</div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${Object.entries(byMod).map(([name, { color, topics }]) => {
        const d = topics.filter(t => ts(t.id).status === 'done').length;
        const pct = topics.length ? Math.round(d / topics.length * 100) : 0;
        return `<div style="display:flex;align-items:center;gap:12px">
            <div style="width:8px;height:8px;border:2px solid ${color};flex-shrink:0"></div>
            <div style="font-size:12px;font-weight:700;min-width:120px">${name}</div>
            <div style="flex:1;height:5px;background:var(--bg4);border:1px solid rgba(0,0,0,.15)"><div style="height:100%;background:${color};width:${pct}%"></div></div>
            <div style="font-family:var(--m);font-size:11px;font-weight:700;min-width:55px;text-align:right">${d}/${topics.length} · ${pct}%</div>
          </div>`;
      }).join('')}
      </div>
    </div>

    <div class="resume-card">
      <div class="resume-section-title">📝 Resume Checklist</div>
      ${[
        ['GitHub profile link in resume header', 'rchk_1'],
        ['Portfolio/live project links in projects section', 'rchk_2'],
        ['TypeScript listed in skills section', 'rchk_3'],
        ['Next.js listed in skills section', 'rchk_4'],
        ['Socket.io / Real-time listed (your strength!)', 'rchk_5'],
        ['AI integration mentioned (OpenAI/Claude API)', 'rchk_6'],
        ['Each project has: name + tech + 3-4 bullet points + live link', 'rchk_7'],
        ['Bullet points have numbers/metrics where possible', 'rchk_8'],
        ['Resume is 1 page', 'rchk_9'],
        ['No "Objective" section — replace with summary', 'rchk_10'],
        ['LinkedIn URL in header', 'rchk_11'],
        ['ATS-friendly formatting (no tables/columns/images)', 'rchk_12'],
      ].map(([text, key]) => {
        const checked = D[key] || false;
        return `<div class="proj-chk-item${checked ? ' done-item' : ''}" onclick="togResumeChk('${key}')">
          <div class="sub-chk" style="flex-shrink:0">${checked ? '✓' : ''}</div>
          <span style="font-size:13px">${text}</span>
        </div>`;
      }).join('')}
    </div>
  </div>`;
  c.innerHTML = h;
}

function togResumeChk(key) {
  D[key] = !D[key];
  sv();
  renderContent();
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => showToast(text + ' copied!'));
}

// ───────────────────────────────────────────────────
// 4. Job Application Tracker
// ───────────────────────────────────────────────────

function renderJobs(c) {
  const jobs = D.jobs || [];
  const cols = ['Applied', 'Phone Screen', 'Interview', 'Offer', 'Rejected'];
  const colColors = ['#3b82f6', '#a855f7', '#f59e0b', '#22c55e', '#6b7280'];
  const stats = cols.map(col => jobs.filter(j => j.status === col).length);
  const resp = jobs.filter(j => j.status !== 'Applied').length;
  const rr = jobs.length ? Math.round(resp / jobs.length * 100) : 0;
  c.innerHTML = `<div class="jobs-view">
    <div style="font-size:15px;font-weight:700;margin-bottom:4px">Job Application Tracker</div>
    <div style="font-size:12px;color:rgba(0,0,0,.65);margin-bottom:14px">Click card to move to next stage. ⚠ = follow up needed (7+ days)</div>
    <div class="jstats">
      <div class="jst"><div class="jst-v" style="color:var(--bl)">${jobs.length}</div><div class="jst-l">Total</div></div>
      <div class="jst"><div class="jst-v" style="color:var(--b)">${rr}%</div><div class="jst-l">Response rate</div></div>
      <div class="jst"><div class="jst-v" style="color:var(--o)">${stats[2]}</div><div class="jst-l">Interviews</div></div>
      <div class="jst"><div class="jst-v" style="color:var(--g)">${stats[3]}</div><div class="jst-l">Offers</div></div>
      <div class="jst"><div class="jst-v" style="color:rgba(0,0,0,.45)">${stats[0]}</div><div class="jst-l">Pending</div></div>
    </div>
    <div class="job-form">
      <div class="jf-title">+ Add Application</div>
      <div class="jf-grid"><input class="jf-inp" id="jC" placeholder="Company name"><input class="jf-inp" id="jR" placeholder="Role (e.g. Frontend Dev)"><input class="jf-inp" id="jP" placeholder="Platform (LinkedIn, Instahyre...)"></div>
      <div class="jf-row"><select class="jf-inp" id="jS" style="flex:1">${cols.map(c => `<option>${c}</option>`).join('')}</select><input class="jf-inp" id="jU" placeholder="Job URL (optional)" style="flex:2"><button class="jf-btn" onclick="addJob()">Add</button></div>
    </div>
    <div class="kanban">${cols.map((col, ci) => `<div class="kcol"><div class="kcol-hdr"><div class="kdot" style="background:${colColors[ci]}"></div>${col} (${stats[ci]})</div>${jobs.filter(j => j.status === col).map(j => `<div class="kcard" onclick="moveJob('${j.id}')"><button class="kc-del" onclick="event.stopPropagation();delJob('${j.id}')">✕</button><div class="kc-co">${j.company}</div><div class="kc-role">${j.role}</div><div class="kc-date">${j.platform ? j.platform + ' · ' : ''}${j.date}</div>${needsFU(j) ? '<div class="kc-fu">⚠ Follow up!</div>' : ''}</div>`).join('')}</div>`).join('')}</div>
  </div>`;
}

function needsFU(j) {
  if (j.status !== 'Applied') return false;
  return (Date.now() - new Date(j.dateRaw || j.date).getTime()) > 7 * 86400000;
}

function addJob() {
  const co = document.getElementById('jC').value.trim();
  const ro = document.getElementById('jR').value.trim();
  if (!co || !ro) return;
  if (!D.jobs) D.jobs = [];
  D.jobs.unshift({
    id: 'j' + Date.now(),
    company: co,
    role: ro,
    platform: document.getElementById('jP').value.trim(),
    status: document.getElementById('jS').value,
    date: new Date().toLocaleDateString('en-IN'),
    dateRaw: new Date().toISOString(),
    url: document.getElementById('jU').value.trim()
  });
  sv();
  renderContent();
}

function delJob(id) {
  if (!D.jobs) return;
  D.jobs = D.jobs.filter(j => j.id !== id);
  sv();
  renderContent();
}

function moveJob(id) {
  if (!D.jobs) return;
  const cols = ['Applied', 'Phone Screen', 'Interview', 'Offer', 'Rejected'];
  const j = D.jobs.find(x => x.id === id);
  if (!j) return;
  j.status = cols[(cols.indexOf(j.status) + 1) % cols.length];
  sv();
  renderContent();
}

// ───────────────────────────────────────────────────
// 5. Companies Research Tracker
// ───────────────────────────────────────────────────

function getCompData() {
  return D.companies || DEFAULT_COMPANIES;
}

function setCompData(d) {
  D.companies = d;
  sv();
}

function getCompNote(id) {
  return D['cn_' + id] || '';
}

function setCompNote(id, v) {
  D['cn_' + id] = v;
  sv();
}

function getCompStatus(id) {
  return D['cs_' + id] || 'target';
}

function setCompStatus(id, v) {
  D['cs_' + id] = v;
  sv();
}

function renderCompanies(c) {
  const companies = getCompData();
  const statuses = ['target', 'applied', 'interview', 'rejected'];
  const statusLabels = { target: 'Target', applied: 'Applied', interview: 'Interview', rejected: 'Rejected' };
  const statusColors = { target: 'var(--y)', applied: 'var(--b)', interview: 'var(--o)', rejected: 'rgba(0,0,0,.15)' };

  // Stats bar
  const counts = {};
  statuses.forEach(s => { counts[s] = companies.filter(comp => getCompStatus(comp.id) === s).length; });

  let h = `<div class="comp-view">
    <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:14px;gap:12px;flex-wrap:wrap;">
      <div>
        <div style="font-size:16px;font-weight:800;text-transform:uppercase;margin-bottom:3px;">Company Research</div>
        <div style="font-size:12px;color:rgba(0,0,0,.55);font-weight:500">Track target companies — tech stack, salary, interview process, notes</div>
      </div>
      <button class="addbtn" onclick="openAddCompany()">+ Add Company</button>
    </div>

    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;">
      ${statuses.map(s => `<div class="stat-box" style="border-top:4px solid ${statusColors[s]}">
        <div class="stat-val" style="font-size:20px;">${counts[s]}</div>
        <div class="stat-lbl">${statusLabels[s]}</div>
      </div>`).join('')}
    </div>`;

  statuses.forEach(status => {
    const filtered = companies.filter(comp => getCompStatus(comp.id) === status);
    if (filtered.length === 0) return;
    h += `<div style="font-size:11px;font-weight:800;text-transform:uppercase;padding:7px 12px;background:var(--black);color:var(--y);margin-bottom:8px;letter-spacing:.08em;">${statusLabels[status]} (${filtered.length})</div>`;

    filtered.forEach(comp => {
      const note = getCompNote(comp.id);
      const isOpen = compExpanded[comp.id];
      const statusColor = statusColors[status];
      h += `<div class="comp-card" style="${status !== 'target' ? `border-top:3px solid ${statusColor}` : ''}">
        <div class="comp-hdr" onclick="toggleComp('${comp.id}')">
          <div class="comp-icon">${comp.icon}</div>
          <div style="flex:1">
            <div class="comp-name">${comp.name}</div>
            <div style="font-size:11px;color:rgba(0,0,0,.5);font-weight:600">${comp.type} · ${comp.location}</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <div class="comp-type" style="background:${comp.difficulty === 'Hard' ? 'var(--p)' : comp.difficulty === 'Medium' ? 'var(--o)' : 'var(--g)'};color:white;border-color:transparent">${comp.difficulty}</div>
            <div class="comp-status ${status}" style="background:${statusColors[status]};color:${status === 'target' ? 'var(--black)' : 'white'};border-color:transparent">${statusLabels[status]}</div>
          </div>
          <div class="comp-arr${isOpen ? ' open' : ''}">▼</div>
        </div>
        <div class="comp-body${isOpen ? ' show' : ''}">
          <div class="comp-detail-grid">
            <div class="comp-detail"><div class="comp-detail-label">💰 Salary Range</div><div class="comp-detail-val">${comp.salary}</div></div>
            <div class="comp-detail"><div class="comp-detail-label">🏢 Company Size</div><div class="comp-detail-val">${comp.size} employees</div></div>
            <div class="comp-detail" style="grid-column:1/-1"><div class="comp-detail-label">🎯 Interview Process</div><div class="comp-detail-val" style="font-size:12px;font-weight:500;line-height:1.5">${comp.process}</div></div>
            <div class="comp-detail" style="grid-column:1/-1"><div class="comp-detail-label">🌟 Culture</div><div class="comp-detail-val" style="font-size:12px;font-weight:500">${comp.culture}</div></div>
          </div>
          <div class="comp-detail-label">⚙️ Tech Stack</div>
          <div class="comp-tech-tags">${comp.stack.map(t => `<span class="comp-tag">${t}</span>`).join('')}</div>
          <div class="comp-detail-label" style="margin-bottom:5px;">📝 My Notes / Research</div>
          <textarea class="comp-note-inp" placeholder="Add your research, contacts, application notes..." onchange="setCompNote('${comp.id}',this.value)">${note}</textarea>
          <div class="comp-action-row">
            <div style="font-size:11px;font-weight:800;text-transform:uppercase;margin-right:4px;color:rgba(0,0,0,.4)">Status:</div>
            ${statuses.map(s => `<button class="comp-btn" style="${getCompStatus(comp.id) === s ? `background:${statusColors[s]};color:${s === 'target' ? 'var(--black)' : 'white'};border-color:transparent` : ''}" onclick="setCompSt('${comp.id}','${s}')">${statusLabels[s]}</button>`).join('')}
            <button class="comp-btn danger" onclick="delCompany('${comp.id}')">Delete</button>
            ${comp.website ? `<a href="https://${comp.website}" target="_blank" rel="noopener" style="margin-left:auto"><button class="comp-btn" style="background:var(--b);color:white;border-color:var(--b2);">🌐 Website</button></a>` : ''}
          </div>
        </div>
      </div>`;
    });
  });

  h += `</div>`;
  c.innerHTML = h;
}

function toggleComp(id) {
  compExpanded[id] = !compExpanded[id];
  renderContent();
}

function setCompSt(id, status) {
  setCompStatus(id, status);
  renderContent();
}

function delCompany(id) {
  if (!confirm('Delete this company?')) return;
  const comps = getCompData().filter(c => c.id !== id);
  setCompData(comps);
  compExpanded[id] = false;
  renderContent();
}

function openAddCompany() {
  openMdl('Add Company', `
    <label class="mlbl">Company Name</label><input class="minp" id="cN" placeholder="e.g. Razorpay">
    <label class="mlbl">Icon (emoji)</label><input class="minp" id="cI" placeholder="💡">
    <label class="mlbl">Type</label><input class="minp" id="cT" placeholder="Fintech / SaaS / Startup">
    <label class="mlbl">Location</label><input class="minp" id="cL" placeholder="Bangalore / Remote">
    <label class="mlbl">Salary Range</label><input class="minp" id="cS" placeholder="8-20 LPA">
    <label class="mlbl">Tech Stack (comma separated)</label><input class="minp" id="cSt" placeholder="React, Node.js, PostgreSQL">
    <label class="mlbl">Interview Process</label><input class="minp" id="cP" placeholder="Online test → 2 tech rounds → HR">
    <label class="mlbl">Difficulty</label>
    <select class="msel" id="cD"><option value="Easy">Easy</option><option value="Medium" selected>Medium</option><option value="Hard">Hard</option></select>
    <label class="mlbl">Website</label><input class="minp" id="cW" placeholder="company.com">
    <div class="mbtn-row"><button class="mbtn sec" onclick="closeMdl()">Cancel</button><button class="mbtn pri" onclick="doAddCompany()">Add</button></div>`);
}

function doAddCompany() {
  const name = document.getElementById('cN').value.trim();
  if (!name) return;
  const stack = document.getElementById('cSt').value.split(',').map(s => s.trim()).filter(Boolean);
  const comps = getCompData();
  comps.push({
    id: 'comp_' + Date.now(),
    name,
    icon: document.getElementById('cI').value || '🏢',
    type: document.getElementById('cT').value || '',
    location: document.getElementById('cL').value || '',
    size: 'Unknown',
    salary: document.getElementById('cS').value || '',
    stack,
    process: document.getElementById('cP').value || '',
    culture: '',
    difficulty: document.getElementById('cD').value,
    website: document.getElementById('cW').value || ''
  });
  setCompData(comps);
  closeMdl();
  renderContent();
}
