// ═══════════════════════════════════════════════════
// VIEW: INTERVIEW QUESTIONS & MOCK INTERVIEW SIMULATOR
// ═══════════════════════════════════════════════════

function renderInterview(c) {
  const mods2 = [
    { id: 'all', name: 'All' },
    { id: 'html', name: 'HTML5' }, { id: 'css', name: 'CSS3' }, { id: 'js', name: 'JavaScript' },
    { id: 'ts', name: 'TypeScript' }, { id: 'react', name: 'React' }, { id: 'nextjs', name: 'Next.js' },
    { id: 'node', name: 'Node.js' }, { id: 'express', name: 'Express' }, { id: 'mongo', name: 'MongoDB' },
    { id: 'dsa', name: 'DSA' }
  ];
  let questions = [];
  if (iqMod === 'all') {
    for (const k in IQ) questions.push(...IQ[k].map(q => ({ ...q, mod: k })));
  }
  else if (IQ[iqMod]) {
    questions = IQ[iqMod].map(q => ({ ...q, mod: iqMod }));
  }

  // Load saved answers
  const saved = D.iqAnswers || {};

  let h = `<div class="iq-view">
    <div style="font-size:16px;font-weight:800;text-transform:uppercase;margin-bottom:4px">Interview Question Bank</div>
    <div style="font-size:12px;color:rgba(0,0,0,.6);margin-bottom:14px;font-weight:500">${questions.length} questions — click to reveal answer. Rate confidence for tracking.</div>
    <div class="iq-filter">${mods2.map(m => `<button class="fb${iqMod === m.id ? ' on' : ''}" onclick="setIQMod('${m.id}')">${m.name}</button>`).join('')}</div>`;

  questions.forEach((q, i) => {
    const isOpen = iqOpen[i];
    const rating = saved[q.mod + '_' + i] || null;
    const ratingColors = { easy: 'var(--g)', hard: 'var(--p)', again: 'var(--o)' };
    h += `<div class="iq-card">
      <div class="iq-front" onclick="toggleIQ(${i})">
        <div class="iq-num">${String(i + 1).padStart(2, '0')}</div>
        <div class="iq-q">${q.q}</div>
        ${rating ? `<div style="font-size:10px;padding:2px 7px;border:var(--border);font-weight:800;text-transform:uppercase;background:${ratingColors[rating]};color:white">${rating}</div>` : ''}
        <div class="iq-tag" style="background:${q.mod === 'js' ? 'var(--y)' : q.mod === 'react' ? '#e8f4ff' : q.mod === 'dsa' ? '#ffe8f4' : 'var(--bg4)'}">${q.mod.toUpperCase()}</div>
        <div class="iq-arr${isOpen ? ' open' : ''}">▼</div>
      </div>
      <div class="iq-ans${isOpen ? ' show' : ''}">
        <div class="iq-ans-text">${q.a}</div>
        ${q.code ? `<pre class="iq-code">${q.code.replace(/\\n/g, "\n")}</pre>` : ''}
        <div class="iq-difficulty">
          <button class="iq-diff-btn" style="background:var(--g);color:white;border-color:var(--g2)" onclick="rateIQ('${q.mod}',${i},'easy')">✓ Got it</button>
          <button class="iq-diff-btn" style="background:var(--o);color:white;border-color:var(--o2)" onclick="rateIQ('${q.mod}',${i},'again')">~ Kinda</button>
          <button class="iq-diff-btn" style="background:var(--p);color:white;border-color:var(--p2)" onclick="rateIQ('${q.mod}',${i},'hard')">✗ Missed it</button>
        </div>
      </div>
    </div>`;
  });

  // Stats
  const total = questions.length;
  const gotIt = questions.filter((q, i) => (D.iqAnswers || {})[q.mod + '_' + i] === 'easy').length;
  h += `<div style="background:var(--white);border:var(--border);box-shadow:var(--shadow-sm);padding:14px 16px;margin-top:14px;display:flex;gap:16px;align-items:center">
    <div style="font-size:11px;font-weight:800;text-transform:uppercase">Progress:</div>
    <div style="font-family:var(--m);font-weight:700;font-size:13px;color:var(--g)">${gotIt} Got it</div>
    <div style="font-family:var(--m);font-weight:700;font-size:13px;color:rgba(0,0,0,.4)">${total - gotIt} Remaining</div>
    <div style="flex:1;height:6px;background:var(--bg4);border:1px solid rgba(0,0,0,.2);"><div style="height:100%;background:var(--g);width:${total ? Math.round(gotIt / total * 100) : 0}%"></div></div>
    <div style="font-family:var(--m);font-weight:700">${total ? Math.round(gotIt / total * 100) : 0}%</div>
  </div>`;

  h += `</div>`;
  c.innerHTML = h;
}

function setIQMod(m) {
  iqMod = m;
  iqOpen = {};
  renderContent();
}

function toggleIQ(i) {
  iqOpen[i] = !iqOpen[i];
  renderContent();
}

function rateIQ(mod, i, rating) {
  if (!D.iqAnswers) D.iqAnswers = {};
  D.iqAnswers[mod + '_' + i] = rating;
  sv();
  renderContent();
}

// ───────────────────────────────────────────────────
// Interactive Mock Interview Simulator Logic
// ───────────────────────────────────────────────────

function getAllIQQuestions() {
  const all = [];
  for (const mod in IQ) {
    IQ[mod].forEach((q, i) => all.push({ ...q, mod, idx: i }));
  }
  return all;
}

function startMock(numQ, timePerQ, difficulty) {
  let pool = getAllIQQuestions();
  if (difficulty !== 'all') {
    const levelMap = { easy: ['basics', 'core', 'fundamentals'], hard: ['advanced', 'implementations', 'design', 'async'] };
    const tags = levelMap[difficulty] || [];
    const filtered = pool.filter(q => tags.some(t => q.tag && q.tag.includes(t)));
    if (filtered.length >= numQ) pool = filtered;
  }
  // Shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const selected = pool.slice(0, numQ);

  mockState = {
    active: true,
    questions: selected,
    currentIdx: 0,
    answers: new Array(numQ).fill(''),
    timePerQ,
    timeLeft: timePerQ,
    showModel: false,
    difficulty,
    sessionDone: false,
    timerInterval: null,
    totalQ: numQ,
  };
  startMockTimer();
  renderContent();
}

function startMockTimer() {
  clearInterval(mockState.timerInterval);
  mockState.timerInterval = setInterval(() => {
    mockState.timeLeft--;
    const disp = document.getElementById('mockTimerDisp');
    if (disp) {
      disp.textContent = fmt(mockState.timeLeft);
      if (mockState.timeLeft <= 10) disp.classList.add('urgent');
      else disp.classList.remove('urgent');
    }
    if (mockState.timeLeft <= 0) {
      clearInterval(mockState.timerInterval);
      // Auto advance
      if (mockState.currentIdx < mockState.questions.length - 1) {
        mockNextQ(true);
      } else {
        mockState.sessionDone = true;
        mockState.active = false;
        renderContent();
      }
    }
  }, 1000);
}

function mockNextQ(autoAdvance) {
  // Save current answer
  const inp = document.getElementById('mockAnswerInp');
  if (inp) mockState.answers[mockState.currentIdx] = inp.value;

  if (mockState.currentIdx < mockState.questions.length - 1) {
    mockState.currentIdx++;
    mockState.timeLeft = mockState.timePerQ;
    mockState.showModel = false;
    clearInterval(mockState.timerInterval);
    startMockTimer();
    renderContent();
  } else {
    // Session done
    clearInterval(mockState.timerInterval);
    mockState.sessionDone = true;
    mockState.active = false;
    renderContent();
  }
}

function mockRevealAnswer() {
  const inp = document.getElementById('mockAnswerInp');
  if (inp) mockState.answers[mockState.currentIdx] = inp.value;
  clearInterval(mockState.timerInterval);
  mockState.showModel = true;
  renderContent();
}

function mockReset() {
  clearInterval(mockState.timerInterval);
  mockState = { ...mockState, active: false, sessionDone: false, questions: [], answers: [] };
  renderContent();
}

function renderMock(c) {
  // Session complete screen
  if (mockState.sessionDone) {
    const qs = mockState.questions;
    let h = `<div class="mock-view">
      <div class="mock-result-card">
        <div style="font-size:20px;font-weight:800;text-transform:uppercase;margin-bottom:4px">Session Complete! 🎉</div>
        <div style="font-size:13px;color:rgba(0,0,0,.55);font-weight:500;margin-bottom:16px">${qs.length} questions answered. Review your answers vs model answers below.</div>
        <div style="display:flex;gap:10px;margin-bottom:16px;">
          <button class="mock-btn" style="background:var(--black);color:var(--y);flex:0;padding:10px 20px;" onclick="mockReset()">← New Session</button>
        </div>
      </div>`;

    qs.forEach((q, i) => {
      const userAns = mockState.answers[i] || '(no answer)';
      h += `<div class="mock-card">
        <div class="mock-top">
          <div class="mock-top-title">Q${i + 1}: ${q.mod.toUpperCase()}</div>
          <div style="font-size:10px;font-weight:700;color:var(--y);text-transform:uppercase">${q.tag || ''}</div>
        </div>
        <div class="mock-question-box">
          <div class="mock-q-label">Question</div>
          <div class="mock-q-text">${q.q}</div>
        </div>
        <div style="padding:14px 22px;border-bottom:var(--border);">
          <div class="mock-model-label">Your Answer</div>
          <div style="font-size:13px;font-weight:500;color:rgba(0,0,0,.7);background:var(--bg);padding:10px;border:1px solid rgba(0,0,0,.1);white-space:pre-wrap;">${userAns}</div>
        </div>
        <div style="padding:14px 22px;background:var(--bg);">
          <div class="mock-model-label" style="color:var(--g2)">✓ Model Answer</div>
          <div class="mock-model-text">${q.a}</div>
          ${q.code ? `<pre class="mock-code-block">${q.code.replace(/\n/g, "\n")}</pre>` : ''}
        </div>
      </div>`;
    });
    h += `</div>`;
    c.innerHTML = h;
    return;
  }

  // Active session
  if (mockState.active) {
    const q = mockState.questions[mockState.currentIdx];
    const progress = mockState.currentIdx + 1;
    const pct = Math.round(progress / mockState.questions.length * 100);

    let h = `<div class="mock-view">
      <div class="mock-progress">
        <div style="font-size:11px;font-weight:800;text-transform:uppercase;">Question ${progress} of ${mockState.questions.length}</div>
        <div style="flex:1;height:6px;background:var(--bg4);border:1px solid rgba(0,0,0,.15);margin:0 12px;"><div style="height:100%;background:var(--b);width:${pct}%"></div></div>
        <div style="font-family:var(--m);font-size:12px;font-weight:700;">${pct}%</div>
      </div>
      <div class="mock-card">
        <div class="mock-top">
          <div class="mock-top-title">🎤 Mock Interview</div>
          <div class="mock-timer-display${mockState.timeLeft <= 10 ? ' urgent' : ''}" id="mockTimerDisp">${fmt(mockState.timeLeft)}</div>
        </div>
        <div class="mock-question-box">
          <div class="mock-q-label">Answer this question</div>
          <div class="mock-q-text">${q.q}</div>
          <span class="mock-q-module">${q.mod.toUpperCase()} — ${q.tag || ''}</span>
        </div>
        <div class="mock-answer-box">
          <div class="mock-answer-label">Your answer (type it out — simulates real interview)</div>
          <textarea class="mock-answer-inp" id="mockAnswerInp" placeholder="Type your answer here... Explain clearly as if talking to an interviewer.">${mockState.answers[mockState.currentIdx] || ''}</textarea>
          <div class="mock-model-ans${mockState.showModel ? ' show' : ''}">
            <div class="mock-model-label" style="color:var(--g2)">✓ Model Answer</div>
            <div class="mock-model-text">${q.a}</div>
            ${q.code ? `<pre class="mock-code-block">${q.code.replace(/\n/g, "\n")}</pre>` : ''}
          </div>
        </div>
        <div class="mock-btns">
          ${!mockState.showModel
        ? `<button class="mock-btn" style="background:var(--b);color:white;border-color:var(--b2);" onclick="mockRevealAnswer()">👁 Reveal Answer</button>`
        : `<button class="mock-btn" style="background:var(--g);color:white;border-color:var(--g2);" onclick="mockNextQ(false)">${mockState.currentIdx < mockState.questions.length - 1 ? 'Next Question →' : 'Finish Session ✓'}</button>`
      }
          <button class="mock-btn" style="background:transparent;" onclick="mockReset()">✕ End Session</button>
        </div>
      </div>
    </div>`;
    c.innerHTML = h;
    return;
  }

  // Setup screen
  const allQ = getAllIQQuestions();
  let h = `<div class="mock-view">
    <div style="font-size:16px;font-weight:800;text-transform:uppercase;margin-bottom:4px">Mock Interview Simulator</div>
    <div style="font-size:12px;color:rgba(0,0,0,.55);font-weight:500;margin-bottom:16px">${allQ.length} questions in the bank. Timer runs per question. Type your answer, then reveal the model answer.</div>

    <div class="mock-setup">
      <div class="mock-setup-title">Configure Session</div>

      <div class="mlbl">Number of Questions</div>
      <div style="display:flex;gap:8px;margin-bottom:14px;">
        ${[3, 5, 10, 15].map(n => `<button class="diff-btn${(D.mockSetup?.numQ || 5) === n ? ' on' : ''}" onclick="setMockSetup('numQ',${n})">${n} Q</button>`).join('')}
      </div>

      <div class="mlbl">Time per Question</div>
      <div style="display:flex;gap:8px;margin-bottom:14px;">
        ${[[60, '1 min'], [120, '2 min'], [180, '3 min'], [300, '5 min']].map(([s, l]) => `<button class="diff-btn${(D.mockSetup?.timePerQ || 120) === s ? ' on' : ''}" onclick="setMockSetup('timePerQ',${s})">${l}</button>`).join('')}
      </div>

      <div class="mlbl">Difficulty Focus</div>
      <div class="difficulty-btns">
        <button class="diff-btn${(D.mockSetup?.difficulty || 'all') === 'all' ? ' on' : ''}" onclick="setMockSetup('difficulty','all')">All Topics</button>
        <button class="diff-btn${(D.mockSetup?.difficulty || 'all') === 'easy' ? ' on' : ''}" onclick="setMockSetup('difficulty','easy')">Fundamentals</button>
        <button class="diff-btn${(D.mockSetup?.difficulty || 'all') === 'hard' ? ' on' : ''}" onclick="setMockSetup('difficulty','hard')">Advanced</button>
      </div>

      <button class="addbtn" style="width:100%;padding:14px;font-size:14px;letter-spacing:.05em;" 
        onclick="startMock(${D.mockSetup?.numQ || 5},${D.mockSetup?.timePerQ || 120},'${D.mockSetup?.difficulty || 'all'}')">
        ▶ START SESSION
      </button>
    </div>

    <div style="background:var(--black);color:var(--y);border:var(--border);box-shadow:var(--shadow);padding:16px 18px;margin-bottom:14px;">
      <div style="font-size:12px;font-weight:800;text-transform:uppercase;margin-bottom:8px;opacity:.7">How it works</div>
      <div style="font-size:12px;font-weight:600;line-height:1.8;color:rgba(255,225,53,.85);">
        1. Question dikhta hai + timer start hota hai<br>
        2. Apna answer type karo jaise interview mein bolte<br>
        3. "Reveal Answer" se model answer dekho + compare karo<br>
        4. Next question — session end pe full review milta hai
      </div>
    </div>
  </div>`;
  c.innerHTML = h;
}

function setMockSetup(key, val) {
  if (!D.mockSetup) D.mockSetup = {};
  D.mockSetup[key] = val;
  sv();
  renderContent();
}
