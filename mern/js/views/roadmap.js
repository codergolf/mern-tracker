// ═══════════════════════════════════════════════════
// VIEW: ROADMAP & AUTO-PLANNER GENERATOR
// ═══════════════════════════════════════════════════

function renderRoadmap(c) {
  const plan = getPlan();

  // No plan yet — show setup
  if (!plan) {
    renderRoadmapSetup(c);
    return;
  }

  const todayNum = getTodayDayNum(plan);
  const prog = getPlanProgress(plan);
  const startDate = new Date(plan.startDate);
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + plan.totalDays - 1);
  const daysLeft = plan.totalDays - Math.max(0, todayNum - 1);
  const allTopics2 = getOrderedTopics();
  const topicMap = {};
  allTopics2.forEach(t => { topicMap[t.id] = t; });

  // Missed tasks (past incomplete)
  const missedTasks = getMissedTasks(plan, Math.min(todayNum, plan.totalDays));
  const isFuture = todayNum < 1;
  const isPast = todayNum > plan.totalDays;

  // Check if plan needs regeneration (old plan without DSA)
  const needsRegen = plan.dsaEnabled === undefined;

  let h = `<div class="roadmap-view">
    ${needsRegen ? `<div style="background:var(--o);color:white;border:var(--border);padding:12px 16px;margin-bottom:14px;font-size:13px;font-weight:800;text-transform:uppercase;display:flex;align-items:center;justify-content:space-between;">
      <span>⚠️ Plan generated before DSA parallel feature — regenerate to enable DSA daily practice!</span>
      <button onclick="confirmRegenerate()" style="padding:6px 14px;border:2px solid white;background:transparent;color:white;font-size:12px;font-weight:800;cursor:pointer;font-family:var(--f);text-transform:uppercase;">REGENERATE</button>
    </div>` : ''}
    <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
      <div>
        <div style="font-size:16px;font-weight:800;text-transform:uppercase;margin-bottom:3px;">🗺️ Your Learning Roadmap</div>
        <div style="font-size:12px;color:rgba(0,0,0,.55);font-weight:500;">${plan.totalDays}-Day Plan · ${startDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} → ${endDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
      </div>
      <button class="addbtn" onclick="confirmRegenerate()">🔄 New Plan</button>
    </div>

    <div class="rm-stats-row">
      <div class="stat-box"><div class="stat-val" style="color:var(--b)">${isPast ? plan.totalDays : isFuture ? 0 : Math.max(0, todayNum - 1)}</div><div class="stat-lbl">Days Done</div></div>
      <div class="stat-box"><div class="stat-val" style="color:var(--o)">${isPast ? 0 : isFuture ? plan.totalDays : Math.max(0, daysLeft)}</div><div class="stat-lbl">Days Left</div></div>
      <div class="stat-box"><div class="stat-val" style="color:var(--g)">${prog.done}</div><div class="stat-lbl">Topics Done</div></div>
      <div class="stat-box"><div class="stat-val" style="color:var(--p)">${missedTasks.length}</div><div class="stat-lbl">Missed Tasks</div></div>
    </div>

    <div class="rm-progress-bar-wrap">
      <div class="rm-prog-top">
        <div class="rm-prog-title">Overall Progress</div>
        <div class="rm-prog-nums">${prog.done} / ${prog.total} topics · ${prog.pct}%</div>
      </div>
      <div class="rm-prog-bar"><div class="rm-prog-fill" style="width:${prog.pct}%"></div></div>
    </div>`;

  // TODAY CARD
  if (!isFuture && !isPast && todayNum >= 1 && todayNum <= plan.totalDays) {
    const todayPlan = plan.days[todayNum - 1];
    const todayProgress = getDayProgress(plan, todayNum);
    
    // Resolve stretched topic parts for rendering today topics
    const todayTopics = todayPlan ? todayPlan.topicIds.map(id => {
      const baseId = id.includes('_day_') ? id.split('_day_')[0] : id;
      const t = topicMap[baseId];
      if (t && id.includes('_day_')) {
        const partString = id.split('_day_')[1].replace(/_/g, ' ');
        return { ...t, id: id, name: `${t.name} (Part ${partString})` };
      }
      return t;
    }).filter(Boolean) : [];

    // Add missed tasks supporting stretched base ID resolution
    const missedForToday = missedTasks.map(m => {
      const baseId = m.topicId.includes('_day_') ? m.topicId.split('_day_')[0] : m.topicId;
      const t = topicMap[baseId];
      if (t && m.topicId.includes('_day_')) {
        const partString = m.topicId.split('_day_')[1].replace(/_/g, ' ');
        return {
          ...t,
          id: m.topicId,
          name: `${t.name} (Part ${partString})`,
          _missedFrom: m.dayNum,
          _taskDayNum: m.dayNum
        };
      } else if (t) {
        return { ...t, id: m.topicId, _missedFrom: m.dayNum, _taskDayNum: m.dayNum };
      }
      return null;
    }).filter(t => t && t.id);

    h += `${missedTasks.length > 0 ? `<div class="rm-missed-banner">⚠ ${missedTasks.length} missed task${missedTasks.length > 1 ? 's' : ''} from previous days — shown below <span style="opacity:.7;font-size:10px;font-weight:600">Complete them today!</span></div>` : ''}
    <div class="rm-today-card">
      <div class="rm-today-hdr">
        <div>
          <div style="font-size:11px;font-weight:800;text-transform:uppercase;opacity:.6;margin-bottom:2px;">Today</div>
          <div class="rm-today-day">Day ${todayNum}</div>
          <div style="font-size:11px;font-weight:700;color:rgba(255,225,53,.6);margin-top:2px;">${getDayLabel(todayTopics)}</div>
        </div>
        <div class="rm-today-info">
          <div class="rm-today-date">${new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</div>
          <div class="rm-today-left">${daysLeft} day${daysLeft !== 1 ? 's' : ''} left in plan</div>
          <div style="font-family:var(--m);font-size:18px;font-weight:700;color:var(--y);margin-top:6px;">${todayProgress.done}/${todayProgress.total + missedForToday.length} done</div>
          ${plan.dsaEnabled && todayPlan && todayPlan.dsaTasks && todayPlan.dsaTasks.length > 0 ?
        `<div style="font-size:10px;color:rgba(255,225,53,.6);font-weight:700;margin-top:2px;">+ ${todayPlan.dsaTasks.length} DSA task${todayPlan.dsaTasks.length > 1 ? 's' : ''}</div>` :
        ''}
        </div>
      </div>`;

    if (missedForToday.length > 0) {
      h += `<div style="font-size:10px;font-weight:800;text-transform:uppercase;opacity:.5;margin-bottom:6px;letter-spacing:.08em;">⚠ Missed from previous days</div>`;
      missedForToday.forEach(t => {
        const done2 = ts(t.id.includes('_day_') ? t.id.split('_day_')[0] : t.id).status === 'done';
        h += `<div class="rm-task${done2 ? ' done' : ''}" onclick="toggleRMTask(${t._taskDayNum},'${t.id}')">
          <div class="rm-task-chk">${done2 ? '✓' : ''}</div>
          <div class="rm-task-text">${t.name} <span style="opacity:.5;font-size:10px">(Day ${t._missedFrom})</span></div>
          <div class="rm-task-mod" style="background:${t.modColor};color:white;border-color:${t.modColor}">${t.module}</div>
        </div>`;
      });
      h += `<div style="height:1px;background:rgba(255,225,53,.2);margin:8px 0;"></div>`;
    }

    if (todayTopics.length > 0) {
      h += `<div style="font-size:10px;font-weight:800;text-transform:uppercase;opacity:.5;margin-bottom:6px;letter-spacing:.08em;">📚 Today's syllabus tasks</div>`;
      todayTopics.forEach(t => {
        const done2 = getRMTask(todayNum, t.id) || ts(t.id.includes('_day_') ? t.id.split('_day_')[0] : t.id).status === 'done';
        h += `<div class="rm-task${done2 ? ' done' : ''}" onclick="toggleRMTask(${todayNum},'${t.id}')">
          <div class="rm-task-chk">${done2 ? '✓' : ''}</div>
          <div class="rm-task-text">${t.name}</div>
          <div class="rm-task-mod" style="background:${t.modColor};color:white;border-color:${t.modColor}">${t.module}</div>
        </div>`;
      });
    } else {
      h += `<div style="font-size:13px;font-weight:600;color:rgba(255,225,53,.6);padding:8px 0;">🎉 Rest day! Revise or relax.</div>`;
    }

    // DSA Parallel tasks for today
    if (plan.dsaEnabled && todayPlan && todayPlan.dsaTasks && todayPlan.dsaTasks.length > 0) {
      h += `<div style="height:1px;background:rgba(255,225,53,.2);margin:10px 0;"></div>
      <div style="font-size:10px;font-weight:800;text-transform:uppercase;opacity:.5;margin-bottom:6px;letter-spacing:.08em;">🧠 DSA (Daily Practice)</div>`;
      todayPlan.dsaTasks.forEach(task => {
        const dsaDone = ts(task.topicId).subs && ts(task.topicId).subs[task.subIndex];
        h += `<div class="rm-task${dsaDone ? ' done' : ''}" onclick="toggleRMDSA(${todayNum},'${task.topicId}',${task.subIndex})">
          <div class="rm-task-chk">${dsaDone ? '✓' : ''}</div>
          <div class="rm-task-text"><span style="color:var(--y);font-weight:700;">${task.topicName}:</span> ${task.name}</div>
          <div class="rm-task-mod" style="background:#ec4899;color:white;border-color:#be185d">DSA</div>
        </div>`;
      });
    }
    h += `</div>`;
  } else if (isFuture) {
    const startStr = new Date(plan.startDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
    h += `<div class="rm-today-card" style="text-align:center;padding:24px;">
      <div style="font-size:32px;margin-bottom:8px;">⏳</div>
      <div style="font-size:16px;font-weight:800;text-transform:uppercase;margin-bottom:6px;">Plan starts ${startStr}</div>
      <div style="font-size:13px;font-weight:600;color:rgba(255,225,53,.6);">Come back on Day 1 to start your journey!</div>
    </div>`;
  } else if (isPast) {
    h += `<div class="rm-today-card" style="text-align:center;padding:24px;">
      <div style="font-size:32px;margin-bottom:8px;">🏆</div>
      <div style="font-size:16px;font-weight:800;text-transform:uppercase;margin-bottom:6px;">Plan Complete!</div>
      <div style="font-size:13px;font-weight:600;color:rgba(255,225,53,.6);">${prog.pct}% of topics covered. Generate a new plan to continue!</div>
    </div>`;
  }

  // WEEKLY CALENDAR VIEW
  const weeksData = [];
  for (let w = 0; w * 7 < plan.totalDays; w++) {
    const weekDays = [];
    for (let d = w * 7; d < Math.min((w + 1) * 7, plan.totalDays); d++) {
      weekDays.push(d + 1);
    }
    weeksData.push(weekDays);
  }

  h += `<div style="margin-top:6px;">`;
  weeksData.forEach((weekDays, wi) => {
    const weekStart = weekDays[0];
    const weekEnd = weekDays[weekDays.length - 1];
    const wStartDate = new Date(startDate);
    wStartDate.setDate(wStartDate.getDate() + weekStart - 1);
    const wEndDate = new Date(startDate);
    wEndDate.setDate(wEndDate.getDate() + weekEnd - 1);

    // Week progress
    let wDone = 0, wTotal = 0;
    weekDays.forEach(dn => {
      const dp = getDayProgress(plan, dn);
      wDone += dp.done; wTotal += dp.total;
    });
    const wPct = wTotal ? Math.round(wDone / wTotal * 100) : 0;

    h += `<div class="rm-week">
      <div class="rm-week-title">
        <span>Week ${wi + 1} · Days ${weekStart}–${weekEnd}</span>
        <span style="font-size:11px;opacity:.7;">${wStartDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} – ${wEndDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} · ${wPct}%</span>
      </div>`;

    weekDays.forEach(dayNum => {
      const dayPlan = plan.days[dayNum - 1];
      
      // Resolve stretched topic parts for weekly view
      const dayTopics2 = dayPlan ? dayPlan.topicIds.map(id => {
        const baseId = id.includes('_day_') ? id.split('_day_')[0] : id;
        const t = topicMap[baseId];
        if (t && id.includes('_day_')) {
          const partString = id.split('_day_')[1].replace(/_/g, ' ');
          return { ...t, id: id, name: `${t.name} (Part ${partString})` };
        }
        return t;
      }).filter(Boolean) : [];

      const dp = getDayProgress(plan, dayNum);
      const isToday = dayNum === todayNum;
      const isPastDay = todayNum && dayNum < todayNum;
      const isFutureDay = todayNum && dayNum > todayNum;
      const isRestDay = dayTopics2.length === 0 && (!dayPlan || !dayPlan.dsaTasks || dayPlan.dsaTasks.length === 0);

      // Past day status
      let rowClass = 'rm-day-row';
      let badge = '';
      if (isToday) { rowClass += ' today'; badge = '<span class="rm-day-badge" style="background:var(--b);color:white;border-color:var(--b2);">TODAY</span>'; }
      else if (isPastDay && dp.pct === 100) { rowClass += ' past-done'; badge = `<span class="rm-day-badge" style="background:var(--g);color:white;border-color:var(--g2);">✓ DONE</span>`; }
      else if (isPastDay && dp.pct < 100 && dp.total > 0) { rowClass += ' past-missed'; badge = `<span class="rm-day-badge" style="background:var(--p);color:white;border-color:var(--p2);">${dp.done}/${dp.total}</span>`; }
      else if (isRestDay) { badge = '<span class="rm-day-badge">REST</span>'; }
      else if (!isFutureDay) { badge = `<span class="rm-day-badge">${dp.done}/${dp.total}</span>`; }

      const dayDate = new Date(startDate);
      dayDate.setDate(dayDate.getDate() + dayNum - 1);
      const dayDateStr = dayDate.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
      const isExpanded = rmExpandedDays[dayNum];

      h += `<div class="${rowClass}">
        <div class="rm-day-hdr" onclick="toggleRMDay(${dayNum})">
          <div class="rm-day-num">Day ${dayNum}</div>
          <div style="flex:1">
            <div class="rm-day-label">${getDayLabel(dayTopics2)}</div>
            <div class="rm-day-topics">${dayDateStr}${dayTopics2.length > 0 ? ` · ${dayTopics2.length} topic${dayTopics2.length !== 1 ? 's' : ''}` : ' · Rest day'}${plan.dsaEnabled && dayPlan && dayPlan.dsaTasks && dayPlan.dsaTasks.length > 0 ? ` + ${dayPlan.dsaTasks.length} 🧠 DSA` : ''}</div>
          </div>
          ${badge}
          ${dp.total > 0 ? `<div class="rm-day-pct" style="color:${dp.pct === 100 ? 'var(--g)' : dp.pct > 0 ? 'var(--o)' : 'rgba(0,0,0,.4)'}">${dp.pct}%</div>` : ''}
          <div style="font-size:11px;font-weight:800;color:rgba(0,0,0,.3);margin-left:6px;">${isExpanded ? '▲' : '▼'}</div>
        </div>
        <div class="rm-day-body${isExpanded ? ' show' : ''}">
          ${dayTopics2.length > 0 ? dayTopics2.map(t => {
        const done3 = getRMTask(dayNum, t.id) || ts(t.id.includes('_day_') ? t.id.split('_day_')[0] : t.id).status === 'done';
        return `<div class="rm-day-task${done3 ? ' done' : ''}" onclick="toggleRMTask(${dayNum},'${t.id}')">
              <div class="rm-day-task-chk">${done3 ? '✓' : ''}</div>
              <div class="rm-day-task-name">${t.name}</div>
              <div class="rm-day-task-mod" style="background:${t.modColor}18;border-color:${t.modColor}40;color:${t.modColor}">${t.module}</div>
            </div>`;
      }).join('') : '<div style="font-size:12px;color:rgba(0,0,0,.4);font-weight:600;padding:4px 0;">Rest day — review, practice, or relax 😌</div>'}
          ${plan.dsaEnabled && dayPlan && dayPlan.dsaTasks && dayPlan.dsaTasks.length > 0 ?
        '<div style="height:1px;background:rgba(0,0,0,.08);margin:6px 0;"></div>' +
        dayPlan.dsaTasks.map(task => {
          const dsaDone2 = ts(task.topicId).subs && ts(task.topicId).subs[task.subIndex];
          return '<div class="rm-day-task' + (dsaDone2 ? ' done' : '') + '" onclick="toggleRMDSA(' + dayNum + ',\'' + task.topicId + '\',' + task.subIndex + ')">' +
            '<div class="rm-day-task-chk">' + (dsaDone2 ? '✓' : '') + '</div>' +
            '<div class="rm-day-task-name">🧠 <span style="font-weight:700;">' + task.topicName + ':</span> ' + task.name + '</div>' +
            '<div class="rm-day-task-mod" style="background:#ec489918;border-color:#ec489940;color:#ec4899">DSA</div>' +
            '</div>';
        }).join('') : ''}
        </div>
      </div>`;
    });
    h += `</div>`;
  });
  h += `</div></div>`;

  c.innerHTML = h;
}

function toggleRMDay(dayNum) {
  rmExpandedDays[dayNum] = !rmExpandedDays[dayNum];
  renderContent();
}

function toggleRMDSA(dayNum, topicId, subIndex) {
  toggleSub(topicId, subIndex);
  renderAll();
}

function confirmRegenerate() {
  if (confirm('Generate a new roadmap? Your current plan progress will be cleared.')) {
    D.rmPlan = null;
    sv();
    renderContent();
  }
}

function renderRoadmapSetup(c) {
  const allTopicsOrdered = getOrderedTopics();

  // Group topics by module for selection UI
  const modGroups = {};
  const modMeta = {};
  for (const t of allTopicsOrdered) {
    if (!modGroups[t.modId]) {
      modGroups[t.modId] = [];
      modMeta[t.modId] = { name: t.module, color: t.modColor, id: t.modId };
    }
    modGroups[t.modId].push(t);
  }

  // Selected modules (default = all selected)
  if (!D.rmSetup) D.rmSetup = {};
  if (!D.rmSetup.selectedMods) {
    D.rmSetup.selectedMods = Object.keys(modGroups);
    sv();
  }
  if (!D.rmSetup.dailyHours) {
    D.rmSetup.dailyHours = 5;
    sv();
  }

  const selectedMods = D.rmSetup.selectedMods || Object.keys(modGroups);
  const selectedTopics = allTopicsOrdered.filter(t => selectedMods.includes(t.modId));
  const totalDays = D.rmSetup?.duration || 90;
  const dailyHours = D.rmSetup?.dailyHours || 5;

  // Compute total estimated workload hours dynamically
  let totalRequiredHours = 0;
  selectedTopics.forEach(t => {
    if (t.modId !== 'dsa') {
      totalRequiredHours += getTopicEstimatedHours(t);
    }
  });

  const availableHours = totalDays * dailyHours;
  const isUnrealistic = totalRequiredHours > availableHours;
  const recommendedDays = Math.ceil(totalRequiredHours / dailyHours);

  // Default start date = tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];
  const savedStart = D.rmSetup?.startDate || tomorrowStr;

  // End date
  const endDate = new Date(savedStart);
  endDate.setDate(endDate.getDate() + totalDays - 1);
  const endDateStr = endDate.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  // Pace label
  let totalDsaProblems = 0;
  if (selectedMods.includes('dsa')) {
    const dsaMod = (D.mods || DEF).find(m => m.id === 'dsa');
    if (dsaMod) {
      dsaMod.sections.forEach(sec => {
        sec.topics.forEach(tp => {
          if (tp.subs) totalDsaProblems += tp.subs.length;
        });
      });
    }
  }

  const dsaPerDay = totalDays > 0 ? (totalDsaProblems / totalDays).toFixed(1) : 0;
  const perDay = selectedTopics.filter(t => t.modId !== 'dsa').length > 0 ? (selectedTopics.filter(t => t.modId !== 'dsa').length / totalDays).toFixed(1) : 0;
  const paceLabel = totalDays <= 30 ? '<span style="color:var(--p);font-weight:800">Intense</span>' : totalDays <= 60 ? '<span style="color:var(--o);font-weight:800">Balanced</span>' : '<span style="color:var(--g);font-weight:800">Comfortable</span>';
  const durations = [15, 30, 45, 60, 90, 120, 150, 180];

  c.innerHTML = `<div class="roadmap-view">
    <div style="font-size:16px;font-weight:800;text-transform:uppercase;margin-bottom:4px;">🗺️ Generate Your Roadmap</div>
    <div style="font-size:12px;color:rgba(0,0,0,.55);font-weight:500;margin-bottom:16px;">Customize which modules to include, pick your duration, and generate a day-by-day plan.</div>

    <div class="mock-setup" style="margin-bottom:12px;">
      <div class="mock-setup-title">Step 1 — Set Your Learning Sequence</div>
      <div style="font-size:12px;color:rgba(0,0,0,.5);font-weight:500;margin-bottom:10px;">Drag order below using ▲▼ buttons. Default: Web Fundamentals → HTML → CSS → JS → and so on.</div>
      <div style="background:var(--bg);border:var(--border);padding:10px 12px;margin-bottom:12px;">
        ${getModuleOrder().map((modId, idx) => {
    const mod = (D.mods || DEF).find(m => m.id === modId);
    if (!mod) return '';
    const order = getModuleOrder();
    return '<div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid rgba(0,0,0,.08);">' +
      '<div style="font-family:var(--m);font-size:11px;font-weight:700;color:rgba(0,0,0,.3);min-width:22px;">' + String(idx + 1).padStart(2, '0') + '</div>' +
      '<div style="width:6px;height:6px;border-radius:50%;background:' + mod.color + ';flex-shrink:0;"></div>' +
      '<div style="flex:1;font-size:12px;font-weight:700;">' + mod.icon + ' ' + mod.name + '</div>' +
      '<button onclick="rmMoveUp(\'' + modId + '\')" style="padding:2px 7px;border:var(--border);background:transparent;cursor:pointer;font-size:10px;font-weight:800;' + (idx === 0 ? 'opacity:.2;' : '') + '">▲</button>' +
      '<button onclick="rmMoveDown(\'' + modId + '\')" style="padding:2px 7px;border:var(--border);background:transparent;cursor:pointer;font-size:10px;font-weight:800;' + (idx === order.length - 1 ? 'opacity:.2;' : '') + '">▼</button>' +
      '</div>';
  }).join('')}
        <div style="display:flex;gap:6px;margin-top:8px;">
          <button class="comp-btn" onclick="resetModuleOrder()" style="font-size:10px;">↺ Reset to Default</button>
        </div>
      </div>

      <div class="mock-setup-title" style="margin-top:4px;">Step 2 — Select Modules to Include</div>
      <div style="font-size:12px;color:rgba(0,0,0,.5);font-weight:500;margin-bottom:10px;">All selected by default. Deselect modules you want to skip for now.</div>

      <div style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap;">
        <button class="comp-btn" onclick="rmSelectAll()" style="background:var(--black);color:var(--y);">Select All</button>
        <button class="comp-btn" onclick="rmSelectNone()" style="background:transparent;">Clear All</button>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px;">
        ${Object.values(modMeta).map(mod => {
    const isSelected = selectedMods.includes(mod.id);
    const topicCount = modGroups[mod.id].length;
    return `<div onclick="rmToggleMod('${mod.id}')" style="
            display:flex;align-items:center;gap:8px;padding:10px 12px;
            border:2px solid ${isSelected ? mod.color : 'rgba(0,0,0,.15)'};
            background:${isSelected ? mod.color + '12' : 'var(--white)'};
            cursor:pointer;transition:all .1s;
          ">
            <div style="width:16px;height:16px;border:2px solid ${isSelected ? mod.color : 'rgba(0,0,0,.2)'};
              background:${isSelected ? mod.color : 'transparent'};display:flex;align-items:center;
              justify-content:center;font-size:10px;font-weight:800;color:white;flex-shrink:0;">
              ${isSelected ? '✓' : ''}
            </div>
            <div style="flex:1;">
              <div style="font-size:12px;font-weight:800;text-transform:uppercase;">${mod.name}</div>
              <div style="font-size:10px;color:rgba(0,0,0,.45);font-weight:600;">${topicCount} topics</div>
            </div>
          </div>`;
  }).join('')}
      </div>
    </div>

    <div class="mock-setup" style="margin-bottom:12px;">
      <div class="mock-setup-title">Step 3 — Pick Duration</div>
      <div class="rm-duration-btns">
        ${durations.map(d => `<button class="rm-dur-btn${totalDays === d ? ' on' : ''}" onclick="setRMSetup('duration',${d})">${d} days</button>`).join('')}
        <button class="rm-dur-btn${!durations.includes(totalDays) ? ' on' : ''}" onclick="askCustomDuration()">Custom</button>
      </div>
    </div>

    <div class="mock-setup" style="margin-bottom:12px;">
      <div class="mock-setup-title">Step 4 — Pick Daily Study Duration</div>
      <div style="font-size:12px;color:rgba(0,0,0,.5);font-weight:500;margin-bottom:10px;">Select how many hours you can realistically study each day.</div>
      <div class="rm-duration-btns">
        ${[2, 4, 5, 6, 8].map(h => `<button class="rm-dur-btn${dailyHours === h ? ' on' : ''}" onclick="setRMSetup('dailyHours',${h})">${h} hours/day</button>`).join('')}
      </div>
    </div>

    <div class="mock-setup" style="margin-bottom:12px;">
      <div class="mock-setup-title">Step 5 — Start Date</div>
      <input type="date" class="minp" id="rmStartDate" value="${savedStart}"
        onchange="setRMSetup('startDate',this.value)" style="max-width:220px;">
    </div>

    ${isUnrealistic ? `<div style="background:#ef444415;color:#ef4444;border:1px solid #ef444430;padding:12px 14px;font-size:12px;font-weight:600;line-height:1.6;margin-bottom:14px;border-radius:8px;">
      ⚠️ <strong>UNREALISTIC TIMELINE WARNING!</strong><br>
      To complete these selected modules studying <strong>${dailyHours}h/day</strong>, you need approximately <strong>${totalRequiredHours} study hours</strong>.<br>
      Your current <strong>${totalDays} days</strong> timeline only provides <strong>${availableHours} hours</strong>, creating a heavy overload (average <strong>${(totalRequiredHours / totalDays).toFixed(1)}h/day</strong> required).<br>
      👉 <em>We strongly recommend picking at least <strong>${recommendedDays} days</strong> or reducing the selected modules.</em>
    </div>` : `<div style="background:#22c55e15;color:#15803d;border:1px solid #22c55e30;padding:12px 14px;font-size:12px;font-weight:600;line-height:1.6;margin-bottom:14px;border-radius:8px;">
      ✅ <strong>REALISTIC PLAN TIMELINE!</strong><br>
      Your selected <strong>${totalDays} days</strong> studying <strong>${dailyHours}h/day</strong> provides <strong>${availableHours} hours</strong>, which comfortably covers the estimated <strong>${totalRequiredHours} hours</strong> required for the selected curriculum.
    </div>`}

    <div style="background:var(--bg);border:var(--border);padding:16px 18px;margin-bottom:14px;">
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;color:rgba(0,0,0,.5);margin-bottom:10px;">Plan Preview</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px;">
        <div class="stat-box"><div class="stat-val" style="color:var(--b)">${totalDays}</div><div class="stat-lbl">Days</div></div>
        <div class="stat-box"><div class="stat-val" style="color:var(--g)">${selectedTopics.length}</div><div class="stat-lbl">Topics</div></div>
        <div class="stat-box"><div class="stat-val" style="color:var(--o)">${dailyHours}h</div><div class="stat-lbl">Daily Limit</div></div>
        <div class="stat-box"><div class="stat-val" style="color:var(--p)">${selectedMods.length}</div><div class="stat-lbl">Modules</div></div>
      </div>
      <div style="font-size:12px;font-weight:600;color:rgba(0,0,0,.6);line-height:1.7;">
        📊 Required Load: estimated <strong>${totalRequiredHours} hours</strong> total (${(totalRequiredHours / totalDays).toFixed(1)}h/day average)<br>
        🏁 End date: ${endDateStr}<br>
        📚 Modules: ${Object.values(modMeta).filter(m => selectedMods.includes(m.id)).map(m => m.name).join(', ')}
      </div>
    </div>

    ${selectedTopics.length === 0 ? `<div style="background:var(--p);color:white;border:var(--border);padding:12px 16px;font-size:13px;font-weight:800;text-transform:uppercase;margin-bottom:14px;">⚠ Select at least one module!</div>` : ''}

    <button class="addbtn" style="width:100%;padding:14px;font-size:14px;letter-spacing:.05em;text-align:center;${selectedTopics.length === 0 ? 'opacity:.5;cursor:not-allowed;' : ''}"
      onclick="${selectedTopics.length > 0 ? 'doGeneratePlan()' : 'showToast(\"Select at least one module first!\")'}">
      🗺️ GENERATE MY ROADMAP
    </button>

    <div style="background:var(--black);color:var(--y);border:var(--border);box-shadow:var(--shadow);padding:16px 18px;margin-top:14px;">
      <div style="font-size:12px;font-weight:800;text-transform:uppercase;margin-bottom:8px;opacity:.7;">How it works</div>
      <div style="font-size:12px;font-weight:600;line-height:1.9;color:rgba(255,225,53,.85);">
        📚 Topics spread EVENLY across all days — no wasted REST days<br>
        🔴 Must-know topics come first within each module<br>
        ✅ Tick tasks daily — auto-marks topic Done in Syllabus too<br>
        ⚠️ Missed tasks automatically appear on next day<br>
        🔄 Regenerate anytime with different modules or duration
      </div>
    </div>
  </div>`;
}

function rmToggleMod(modId) {
  if (!D.rmSetup) D.rmSetup = {};
  if (!D.rmSetup.selectedMods) {
    const allTopicsOrdered2 = getOrderedTopics();
    const modIds = [...new Set(allTopicsOrdered2.map(t => t.modId))];
    D.rmSetup.selectedMods = modIds;
  }
  const idx = D.rmSetup.selectedMods.indexOf(modId);
  if (idx > -1) D.rmSetup.selectedMods.splice(idx, 1);
  else D.rmSetup.selectedMods.push(modId);
  sv();
  renderContent();
}

function rmSelectAll() {
  const allTopicsOrdered2 = getOrderedTopics();
  const modIds = [...new Set(allTopicsOrdered2.map(t => t.modId))];
  if (!D.rmSetup) D.rmSetup = {};
  D.rmSetup.selectedMods = modIds;
  sv();
  renderContent();
}

function rmSelectNone() {
  if (!D.rmSetup) D.rmSetup = {};
  D.rmSetup.selectedMods = [];
  sv();
  renderContent();
}

function setRMSetup(key, val) {
  if (!D.rmSetup) D.rmSetup = {};
  D.rmSetup[key] = (key === 'duration') ? parseInt(val) : val;
  sv();
  renderContent();
}

function askCustomDuration() {
  const val = prompt('Enter number of days (e.g. 45, 75, 100):');
  if (val && !isNaN(parseInt(val)) && parseInt(val) > 0) {
    setRMSetup('duration', parseInt(val));
  }
}

function doGeneratePlan() {
  if (!D.rmSetup) D.rmSetup = {};
const dur = D.rmSetup.duration || 90;
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const startDate = D.rmSetup.startDate || tomorrow.toISOString().split('T')[0];
  // Use selected modules filter
  const selectedMods = D.rmSetup.selectedMods || null;
  generatePlan(dur, startDate, selectedMods);
  showToast('🗺️ ' + dur + '-day roadmap generated! ' + (selectedMods ? selectedMods.length : 'all') + ' modules included.');
  renderContent();
}

// ───────────────────────────────────────────────────
// Core algorithmic functions for the Planner
// ───────────────────────────────────────────────────

function getTopicEstimatedHours(t) {
  if (t.id.startsWith('jp_')) {
    if (t.id === 'jp_js') return 10;
    if (t.id === 'jp_ts') return 12;
    if (t.id === 'jp_nx') return 15;
    if (t.id === 'jp_fs') return 20;
    if (t.id === 'jp_final') return 25;
  }
  
  const highComplexity = ["Event loop", "Debounce", "useMemo", "useContext", "useReducer", "Custom hooks", "Nginx", "EC2", "PM2", "collaborative", "production-grade", "Security", "JWT"];
  const lowComplexity = ["Basics", "annotations", "structure", "introduction", "selectors"];
  
  if (highComplexity.some(word => t.name.includes(word))) return 3.5;
  if (lowComplexity.some(word => t.name.includes(word))) return 1.5;
  
  return 2.5;
}

function generatePlan(totalDays, startDateStr, selectedMods) {
  let topics = getOrderedTopics();
  const dailyHours = D.rmSetup?.dailyHours || 5;

  // Separate DSA topics from rest
  const dsaTopics = topics.filter(t => t.modId === 'dsa');
  const nonDsaTopics = topics.filter(t => {
    if (!selectedMods || selectedMods.length === 0) return t.modId !== 'dsa';
    return selectedMods.includes(t.modId) && t.modId !== 'dsa';
  });

  const dsaSelected = !selectedMods || selectedMods.includes('dsa');

  // Distribute NON-DSA topics dynamically based on estimated workload hours
  const mainDays = distributeIntelligentDays(totalDays, dailyHours, nonDsaTopics);

  // DSA: distribute individual problems evenly across all days in parallel
  const dsaDays = distributeDaysDSAProblems(totalDays, dsaTopics);

  const plan = {
    totalDays,
    dailyHours,
    startDate: startDateStr,
    generatedAt: Date.now(),
    selectedMods: selectedMods || null,
    dsaEnabled: dsaSelected,
    days: mainDays.map((dayTopics, i) => ({
      dayNum: i + 1,
      topicIds: dayTopics,
      dsaTasks: dsaSelected ? (dsaDays[i] || []) : [],
    }))
  };
  setPlan(plan);
  return plan;
}

function distributeIntelligentDays(totalDays, dailyHours, topics) {
  const totalHours = topics.reduce((sum, t) => sum + getTopicEstimatedHours(t), 0);
  
  // Target average hours per day to fill the timeline
  let targetCapacity = totalHours / totalDays;
  // Day capacity must be at least 2 hours, and at most the max of dailyHours and targetCapacity
  let dayCapacity = Math.max(2, Math.max(dailyHours, targetCapacity));

  const days = Array.from({ length: totalDays }, () => []);
  const dayHours = Array(totalDays).fill(0);
  
  let currentDay = 0;
  
  for (let i = 0; i < topics.length; i++) {
    const t = topics[i];
    const duration = getTopicEstimatedHours(t);
    
    // Determine if we should stretch this task
    const isProject = t.id.startsWith('jp_');
    const isLongTask = duration >= 6 || duration > dayCapacity * 1.3;
    
    if (isProject || isLongTask) {
      let stretchDays = Math.ceil(duration / dayCapacity);
      if (stretchDays < 2) stretchDays = 2; // Projects/long tasks stretch at least 2 days
      
      const remainingDays = totalDays - currentDay;
      if (stretchDays > remainingDays && remainingDays > 1) {
        stretchDays = remainingDays;
      }
      
      const partHours = duration / stretchDays;
      
      for (let j = 0; j < stretchDays; j++) {
        const targetDay = Math.min(currentDay + j, totalDays - 1);
        days[targetDay].push(`${t.id}_day_${j + 1}_of_${stretchDays}`);
        dayHours[targetDay] += partHours;
      }
      
      currentDay = Math.min(currentDay + stretchDays, totalDays - 1);
    } else {
      if (dayHours[currentDay] > 0 && dayHours[currentDay] + duration > dayCapacity * 1.2) {
        if (currentDay < totalDays - 1) {
          currentDay++;
        }
      }
      
      days[currentDay].push(t.id);
      dayHours[currentDay] += duration;
    }
  }
  
  return days;
}

function distributeDaysDSAProblems(totalDays, dsaTopics) {
  const fullMods = mods();
  const dsaMod = fullMods.find(m => m.id === 'dsa');
  const allDsaProblems = [];
  
  if (dsaMod) {
    dsaMod.sections.forEach(sec => {
      sec.topics.forEach(tp => {
        if (tp.subs) {
          tp.subs.forEach((pName, subIndex) => {
            allDsaProblems.push({
              topicId: tp.id,
              topicName: tp.name,
              subIndex: subIndex,
              name: pName
            });
          });
        }
      });
    });
  }

  const total = allDsaProblems.length;
  if (total === 0) return Array(totalDays).fill([]);

  const base = Math.floor(total / totalDays);
  const extra = total % totalDays;

  const days = [];
  let idx = 0;
  for (let d = 0; d < totalDays; d++) {
    const count = (d < extra) ? base + 1 : base;
    const dayProblems = [];
    for (let j = 0; j < count && idx < total; j++) {
      dayProblems.push(allDsaProblems[idx++]);
    }
    days.push(dayProblems);
  }
  return days;
}

function getDayLabel(dayTopics) {
  if (!dayTopics || dayTopics.length === 0) return 'Rest / Review Day';
  const mods2 = [...new Set(dayTopics.map(t => t.module))];
  if (mods2.length === 1) return mods2[0];
  if (mods2.length === 2) return mods2.join(' + ');
  return mods2[0] + ' + more';
}

function getPlan() {
  return D.rmPlan || null;
}

function setPlan(p) {
  D.rmPlan = p;
  sv();
}

function getRMTask(dayNum, topicId) {
  return D['rmt_' + dayNum + '_' + topicId] || false;
}

function toggleRMTask(dayNum, topicId) {
  const key = 'rmt_' + dayNum + '_' + topicId;
  D[key] = !D[key];
  
  const baseId = topicId.includes('_day_') ? topicId.split('_day_')[0] : topicId;
  
  if (topicId.includes('_day_')) {
    const plan = getPlan();
    if (plan) {
      // Find all parts of this topic scheduled in the plan
      let allParts = [];
      plan.days.forEach(day => {
        day.topicIds.forEach(tid => {
          if (tid === baseId || tid.startsWith(baseId + '_day_')) {
            allParts.push({ dayNum: day.dayNum, topicId: tid });
          }
        });
      });
      
      const partsDone = allParts.filter(part => {
        const partKey = 'rmt_' + part.dayNum + '_' + part.topicId;
        return D[partKey];
      }).length;
      
      if (partsDone === allParts.length) {
        setStatus(baseId, 'done');
      } else if (partsDone > 0) {
        setStatus(baseId, 'inprog');
      } else {
        setStatus(baseId, 'todo');
      }
    }
  } else {
    if (D[key]) {
      setStatus(baseId, 'done');
    } else {
      setStatus(baseId, 'todo');
    }
  }
  
  sv();
  checkNewBadges();
  renderContent();
}

function getTodayDayNum(plan) {
  if (!plan) return null;
  const start = new Date(plan.startDate);
  start.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffMs = today - start;
  const diffDays = Math.floor(diffMs / 86400000);
  return diffDays + 1; // Day 1 = start date
}

function getMissedTasks(plan, todayNum) {
  if (!plan || !todayNum) return [];
  const missed = [];
  for (let d = 1; d < todayNum; d++) {
    const dayPlan = plan.days[d - 1];
    if (!dayPlan) continue;
    for (const tid of dayPlan.topicIds) {
      if (!getRMTask(d, tid)) {
        // Also not done in main tracker
        const baseId = tid.includes('_day_') ? tid.split('_day_')[0] : tid;
        if (ts(baseId).status !== 'done') {
          missed.push({dayNum: d, topicId: tid});
        }
      }
    }
  }
  return missed;
}

function getDayProgress(plan, dayNum) {
  const dayPlan = plan.days[dayNum - 1];
  if (!dayPlan) return { done: 0, total: 0, pct: 100 };
  let total = dayPlan.topicIds.length;
  let done = dayPlan.topicIds.filter(tid => {
    const baseId = tid.includes('_day_') ? tid.split('_day_')[0] : tid;
    return getRMTask(dayNum, tid) || ts(baseId).status === 'done';
  }).length;
  // Include DSA tasks in progress
  if (plan.dsaEnabled && dayPlan.dsaTasks) {
    dayPlan.dsaTasks.forEach(task => {
      total += 1;
      const isDone = ts(task.topicId).subs && ts(task.topicId).subs[task.subIndex];
      if (isDone) done += 1;
    });
  }
  if (total === 0) return { done: 0, total: 0, pct: 100 };
  return { done, total, pct: Math.round(done / total * 100) };
}

function getPlanProgress(plan) {
  if (!plan) return { done: 0, total: 0, pct: 0 };
  let total = 0, done = 0;
  plan.days.forEach((day, i) => {
    const dayNum = i + 1;
    for (const tid of day.topicIds) {
      total++;
      const baseId = tid.includes('_day_') ? tid.split('_day_')[0] : tid;
      if (getRMTask(dayNum, tid) || ts(baseId).status === 'done') done++;
    }
    // Count DSA tasks too
    if (plan.dsaEnabled && day.dsaTasks) {
      day.dsaTasks.forEach(task => {
        total++;
        const isDone = ts(task.topicId).subs && ts(task.topicId).subs[task.subIndex];
        if (isDone) done++;
      });
    }
  });
  return { done, total, pct: total ? Math.round(done / total * 100) : 0 };
}

// ───────────────────────────────────────────────────
// Learning Paths customization steps renderers
// ───────────────────────────────────────────────────

function renderSequenceStep(container) {
  const allMods2 = mods();
  const customOrder = getModuleOrder();
  const ordered = [
    ...customOrder.map(id => allMods2.find(m => m.id === id)).filter(Boolean),
    ...allMods2.filter(m => !customOrder.includes(m.id))
  ];

  let h = `<div style="margin-bottom:14px;">
    <div class="mlbl">Quick presets</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
      ${Object.entries(LEARNING_PATHS).map(([key, path]) => `
        <button onclick="applyPath('${key}')" style="padding:10px 12px;border:var(--border);background:var(--white);cursor:pointer;font-family:var(--f);text-align:left;box-shadow:var(--shadow-sm);transition:all .1s;"
          onmouseover="this.style.transform='translate(-1px,-1px)';this.style.boxShadow='4px 4px 0 #000'"
          onmouseout="this.style.transform='';this.style.boxShadow='2px 2px 0 #000'">
          <div style="font-size:14px;margin-bottom:3px;">${path.icon}</div>
          <div style="font-size:11px;font-weight:800;text-transform:uppercase;">${path.name}</div>
          <div style="font-size:10px;color:rgba(0,0,0,.5);font-weight:500;margin-top:2px;">${path.desc}</div>
        </button>`).join('')}
    </div>

    <div class="mlbl">Custom order — drag to reorder</div>
    <div style="font-size:11px;color:rgba(0,0,0,.4);font-weight:500;margin-bottom:8px;">Use ↑ ↓ buttons to move modules</div>
    <div id="seqList" style="border:var(--border);">
      ${ordered.map((mod, i) => `
        <div id="seq_${mod.id}" style="display:flex;align-items:center;gap:8px;padding:9px 12px;border-bottom:${i < ordered.length - 1 ? '1px solid rgba(0,0,0,.1)' : 'none'};background:var(--white);">
          <div style="font-family:var(--m);font-size:11px;font-weight:700;color:rgba(0,0,0,.3);min-width:24px;">${String(i + 1).padStart(2, '0')}</div>
          <div style="width:8px;height:8px;border:2px solid ${mod.color};background:${mod.color};flex-shrink:0;"></div>
          <div style="flex:1;">
            <div style="font-size:12px;font-weight:800;text-transform:uppercase;">${mod.icon} ${mod.name}</div>
            <div style="font-size:10px;color:rgba(0,0,0,.4);font-weight:500;">${modStat(mod).tot} topics</div>
          </div>
          <div style="display:flex;gap:3px;">
            ${i > 0 ? `<button onclick="seqMove('${mod.id}',-1)" style="width:26px;height:26px;border:var(--border);background:var(--white);cursor:pointer;font-size:12px;font-weight:800;font-family:var(--f);">↑</button>` : '<div style="width:26px;"></div>'}
            ${i < ordered.length - 1 ? `<button onclick="seqMove('${mod.id}',1)" style="width:26px;height:26px;border:var(--border);background:var(--white);cursor:pointer;font-size:12px;font-weight:800;font-family:var(--f);">↓</button>` : '<div style="width:26px;"></div>'}
          </div>
        </div>`).join('')}
    </div>
  </div>`;
  container.innerHTML = h;
}

function applyPath(key) {
  const path = LEARNING_PATHS[key];
  if (!path) return;
  saveModuleOrder(path.order);
  showToast(path.icon + ' ' + path.name + ' applied!');
  renderContent();
}

function seqMove(modId, direction) {
  const order = [...getModuleOrder()];
  // Also include any mods not in order
  const allModIds = mods().map(m => m.id);
  // Build full ordered list
  const full = [...order, ...allModIds.filter(id => !order.includes(id))];
  const idx = full.indexOf(modId);
  if (idx < 0) return;
  const newIdx = idx + direction;
  if (newIdx < 0 || newIdx >= full.length) return;
  [full[idx], full[newIdx]] = [full[newIdx], full[idx]];
  saveModuleOrder(full);
  renderContent();
}
