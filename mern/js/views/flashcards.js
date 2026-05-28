// ═══════════════════════════════════════════════════
// VIEW: SPACED REPETITION FLASHCARDS
// ═══════════════════════════════════════════════════

function buildCards() {
  let cards = allTopics();
  if (flashMF !== 'all') cards = cards.filter(t => t.modId === flashMF);
  const now = Date.now();
  return cards.sort((a, b) => {
    const ta = ts(a.id), tb = ts(b.id);
    const ao = ta.dueRev && ta.dueRev < now ? 1 : 0;
    const bo = tb.dueRev && tb.dueRev < now ? 1 : 0;
    return bo - ao;
  });
}

function getDue() {
  const now = Date.now();
  return allTopics().filter(t => {
    const tst = ts(t.id);
    return tst.status === 'done' && tst.dueRev && tst.dueRev <= now + 86400000;
  });
}

function renderFlash(c) {
  const cards = buildCards();
  if (flashIdx >= cards.length) flashIdx = 0;
  const card = cards[flashIdx];
  const pct = cards.length ? Math.round(flashIdx / cards.length * 100) : 0;
  const due = getDue();
  c.innerHTML = `<div class="flash-view">
    <div style="font-size:15px;font-weight:700;margin-bottom:4px">Flashcard Review</div>
    <div style="font-size:12px;color:rgba(0,0,0,.65);margin-bottom:12px">Click card to reveal → rate for spaced repetition</div>
    <div class="fmod-filter">${[{ id: 'all', name: 'All' }, ...mods().map(m => ({ id: m.id, name: m.name }))].map(m => `<button class="fb${flashMF === m.id ? ' on' : ''}" onclick="setFM('${m.id}')">${m.name}</button>`).join('')}</div>
    <div class="fprog"><div class="fprogf" style="width:${pct}%"></div></div>
    ${card ? `<div class="fcard" onclick="revCard()">
      <div class="fcard-mod" style="color:${card.modColor}">${card.module}</div>
      <div class="fcard-q">${card.name}</div>
      ${flashRev ? `<div class="fcard-a">${card.desc || ''}<br><br><small style="color:rgba(0,0,0,.45)">${(card.subs || []).slice(0, 3).join(' · ')}</small></div><div class="fcard-hint">Rate below ↓</div>` : '<div class="fcard-hint">Tap to reveal →</div>'}
    </div>
    ${flashRev ? `<div class="frate"><button class="fr fr-e" onclick="rateC('easy')">Easy ✓ +7d</button><button class="fr fr-a" onclick="rateC('again')">Again ~3d</button><button class="fr fr-h" onclick="rateC('hard')">Hard ✗ +1d</button></div>` : ''}
    <div class="fnav" style="margin-top:14px"><button class="fnbtn" onclick="prevC()">← Prev</button><div class="fncnt">${flashIdx + 1} / ${cards.length}</div><button class="fnbtn" onclick="nextC()">Next →</button></div>` : '<div style="text-align:center;padding:40px;color:rgba(0,0,0,.45)">No cards 🎉</div>'}
    <div class="due-box"><div class="due-title">Due for review (${due.length})</div>
    ${due.slice(0, 6).map(t => `<div class="due-item"><div style="width:6px;height:6px;border-radius:50%;background:${t.modColor};flex-shrink:0"></div><span style="flex:1;color:rgba(0,0,0,.65)">${t.name}</span><span style="font-family:var(--m);font-size:10px;color:var(--o)">review</span></div>`).join('') || '<div style="font-size:12px;color:rgba(0,0,0,.45)">All caught up! 🎉</div>'}
    </div></div>`;
}

function setFM(m) {
  flashMF = m;
  flashIdx = 0;
  flashRev = false;
  renderContent();
}

function revCard() {
  flashRev = true;
  renderContent();
}

function prevC() {
  flashIdx = Math.max(0, flashIdx - 1);
  flashRev = false;
  renderContent();
}

function nextC() {
  flashIdx = (flashIdx + 1) % Math.max(1, buildCards().length);
  flashRev = false;
  renderContent();
}

function rateC(d) {
  const cards = buildCards();
  if (cards[flashIdx]) setDiff(cards[flashIdx].id, d);
  nextC();
}
