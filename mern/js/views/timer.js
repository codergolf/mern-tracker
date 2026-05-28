// ═══════════════════════════════════════════════════
// VIEW: STUDY POMODORO TIMER
// ═══════════════════════════════════════════════════

function renderTimer(c) {
  const total = timerMode === 'focus' ? 25 * 60 : timerMode === 'short' ? 5 * 60 : 15 * 60;
  const pct = timerLeft / total;
  const circ = 2 * Math.PI * 88;
  const offset = circ * (1 - pct);
  const col = timerMode === 'focus' ? 'var(--b)' : timerMode === 'short' ? 'var(--g)' : 'var(--o)';
  const logs = (D.tLog || []).filter(l => l.date === new Date().toDateString()).slice(-6).reverse();
  const topicOpts = getTimerTopicOptions();
  const linkedTopic = timerLinkedTopic ? allTopics().find(t => t.id === timerLinkedTopic) : null;

  c.innerHTML = `<div class="timer-view">
    <div style="font-size:15px;font-weight:800;text-transform:uppercase;margin-bottom:14px;letter-spacing:.05em">Study Timer</div>
    <div class="tmodes">
      <button class="tmbtn${timerMode === 'focus' ? ' on' : ''}" onclick="setTM('focus')">Focus 25m</button>
      <button class="tmbtn${timerMode === 'short' ? ' on' : ''}" onclick="setTM('short')">Break 5m</button>
      <button class="tmbtn${timerMode === 'long' ? ' on' : ''}" onclick="setTM('long')">Long 15m</button>
    </div>
    ${timerMode === 'focus' ? `
    <div style="width:100%;margin-bottom:8px;">
      <div style="font-size:10px;font-weight:800;text-transform:uppercase;margin-bottom:5px;color:rgba(0,0,0,.5)">📚 What are you studying?</div>
      <select class="timer-topic-sel" id="timerTopicSel" onchange="setTimerTopic(this.value)">
        <option value="">— Select topic (optional) —</option>
        ${topicOpts.map(t => `<option value="${t.id}" ${t.id === timerLinkedTopic ? 'selected' : ''}>[${t.module}] ${t.name}</option>`).join('')}
      </select>
      ${linkedTopic ? `<div class="timer-active-topic">🎯 Studying: ${linkedTopic.module} → ${linkedTopic.name}</div>` : ''}
    </div>` : ''
    }
    <div class="timer-ring">
      <svg viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="88" stroke="var(--bg4)" stroke-width="8"/>
        <circle cx="100" cy="100" r="88" stroke="${col}" stroke-width="8" stroke-linecap="square"
          stroke-dasharray="${circ}" stroke-dashoffset="${offset}" transform="rotate(-90 100 100)"
          style="transition:stroke-dashoffset .5s"/>
      </svg>
      <div class="timer-center">
        <div class="t-time" id="tDisp">${fmt(timerLeft)}</div>
        <div class="t-lbl">${timerMode === 'focus' ? 'FOCUS' : timerMode === 'short' ? 'BREAK' : 'LONG BREAK'}</div>
      </div>
    </div>
    <div class="tbtns">
      <button class="tbtn pri" onclick="togTimer()">${timerRunning ? '⏸ PAUSE' : '▶ START'}</button>
      <button class="tbtn" onclick="rstTimer()">↺ RESET</button>
      ${linkedTopic && timerMode === 'focus' ? `<button class="tbtn" onclick="markTopicDone('${linkedTopic.id}')" style="background:var(--g);border-color:var(--g2);color:white">✓ Mark Done</button>` : ''}
    </div>
    <div class="tstats">
      <div class="tst"><div class="tst-v" style="color:var(--b)">${D.tSess || 0}</div><div class="tst-l">Sessions</div></div>
      <div class="tst"><div class="tst-v" style="color:var(--g)">${D.tToday || 0}m</div><div class="tst-l">Today</div></div>
      <div class="tst"><div class="tst-v" style="color:var(--o)">${Math.round((D.tTotal || 0) / 60 * 10) / 10}h</div><div class="tst-l">Total</div></div>
    </div>
    <div class="t-log"><div class="t-log-hdr">Today's log</div>
    ${logs.length ? logs.map(l => `<div class="t-log-item">
      <span style="color:var(--black);font-weight:700">${l.mode}${l.topic ? ' — ' + l.topic : ''}</span>
      <span style="font-family:var(--m);color:var(--b);font-weight:700">${l.min}m</span>
    </div>`).join('') : '<div style="color:rgba(0,0,0,.4);font-size:12px;text-align:center;padding:16px;font-weight:700">Start a session to track your time 💪</div>'}
    </div></div>`;
}

function setTimerTopic(topicId) {
  timerLinkedTopic = topicId || null;
  renderContent();
}

function markTopicDone(topicId) {
  setStatus(topicId, 'done');
  showToast('✓ Topic marked as done!');
  checkNewBadges();
  timerLinkedTopic = null;
  renderAll();
}

function fmt(s) {
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}

function setTM(m) {
  if (timerRunning) return;
  timerMode = m;
  timerLeft = m === 'focus' ? 25 * 60 : m === 'short' ? 5 * 60 : 15 * 60;
  renderContent();
}

function togTimer() {
  if (timerRunning) {
    clearInterval(timerInterval);
    timerRunning = false;
    renderContent();
    return;
  }
  timerRunning = true;
  timerInterval = setInterval(() => {
    timerLeft--;
    const d = document.getElementById('tDisp');
    if (d) d.textContent = fmt(timerLeft);
    const arc = document.querySelector('.timer-ring circle:last-child');
    if (arc) {
      const total = timerMode === 'focus' ? 25 * 60 : timerMode === 'short' ? 5 * 60 : 15 * 60;
      arc.setAttribute('stroke-dashoffset', 2 * Math.PI * 88 * (1 - timerLeft / total));
    }
    if (timerLeft <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      const min = timerMode === 'focus' ? 25 : timerMode === 'short' ? 5 : 15;
      if (!D.tLog) D.tLog = [];
      const linkedT = timerLinkedTopic ? allTopics().find(t => t.id === timerLinkedTopic) : null;
      D.tLog.push({ mode: timerMode, min, date: new Date().toDateString(), topic: linkedT ? linkedT.name : null });
      if (timerMode === 'focus') {
        D.tSess = (D.tSess || 0) + 1;
        // Auto-mark linked topic as in-progress after focus session
        if (timerLinkedTopic && ts(timerLinkedTopic).status === 'todo') {
          setStatus(timerLinkedTopic, 'inprog');
        }
        showToast('🎉 Focus session done! ' + min + ' min logged.');
      }
      D.tToday = (D.tToday || 0) + min;
      D.tTotal = (D.tTotal || 0) + min;
      sv();
      checkNewBadges();
      setTM(timerMode === 'focus' ? 'short' : 'focus');
    }
  }, 1000);
  renderContent();
}

function rstTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  timerLeft = timerMode === 'focus' ? 25 * 60 : timerMode === 'short' ? 5 * 60 : 15 * 60;
  renderContent();
}

function getTimerTopicOptions() {
  // Get all in-progress + recent todo topics
  const inprog = allTopics().filter(t => ts(t.id).status === 'inprog');
  const mustTodo = allTopics().filter(t => ts(t.id).status === 'todo' && t.level === 'must').slice(0, 10);
  return [...inprog, ...mustTodo];
}
