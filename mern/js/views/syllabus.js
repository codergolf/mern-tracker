// ═══════════════════════════════════════════════════
// VIEW: SYLLABUS RENDERER & INTERACTION HANDLERS
// ═══════════════════════════════════════════════════

function renderSyllabus(c) {
  const ms = mods();
  const mod = ms.find(m => m.id === curMod);
  if (!mod) {
    c.innerHTML = '<p style="color:rgba(0,0,0,.45);padding:20px">Select a module from the sidebar.</p>';
    return;
  }
  const { tot, done, inp, st, sd } = modStat(mod);
  const pct = tot ? Math.round(done / tot * 100) : 0;
  const fLabels = { all: 'All', todo: '⬜ Todo', inprog: '🟡 In progress', done: '✅ Done', must: '🔴 Must', imp: '🟡 Important' };
  let h = `<div class="mhdr">
    <div class="mhdr-icon" style="background:${mod.color}15">${mod.icon}</div>
    <div class="mhdr-info">
      <div class="mhdr-title" style="color:${mod.color}">${mod.name}</div>
      <div class="mhdr-desc">${mod.desc}</div>
      <div class="mhdr-stats">
        <div class="mst"><span>Topics: </span>${tot}</div>
        <div class="mst" style="color:var(--g)"><span>Done: </span>${done}</div>
        <div class="mst" style="color:var(--o)"><span>In progress: </span>${inp}</div>
        <div class="mst" style="color:#009999"><span>Subtopics: </span>${sd}/${st}</div>
      </div>
      <div class="mhdr-acts">
        <button class="mhbtn" onclick="openEditMod('${mod.id}')">✏️ Edit</button>
        <button class="mhbtn" onclick="openAddSec('${mod.id}')">+ Section</button>
        <button class="mhbtn pri" onclick="openAddTopic('${mod.id}',null)">+ Topic</button>
      </div>
    </div>
    <div><div class="mhdr-pct" style="color:${mod.color}">${pct}%</div><div class="mhdr-plbl">complete</div></div>
  </div>
  <div class="frow">${['all', 'todo', 'inprog', 'done', 'must', 'imp'].map(f => `<button class="fb${curFilt === f ? ' on' : ''}" onclick="setFilt('${f}')">${fLabels[f]}</button>`).join('')}</div>`;

  for (const sec of mod.sections) {
    const visible = sec.topics.filter(tp => {
      const st2 = ts(tp.id).status;
      if (curFilt === 'todo') return st2 === 'todo';
      if (curFilt === 'inprog') return st2 === 'inprog';
      if (curFilt === 'done') return st2 === 'done';
      if (curFilt === 'must') return tp.level === 'must';
      if (curFilt === 'imp') return tp.level === 'imp';
      return true;
    });
    if (curFilt !== 'all' && visible.length === 0) continue;
    h += `<div class="sec-hdr">${sec.title}<div class="sec-acts"><button class="sec-btn" onclick="openAddTopic('${mod.id}','${sec.id}')">+ Topic</button><button class="sec-btn" onclick="openEditSec('${mod.id}','${sec.id}')">✏️</button><button class="sec-btn danger" onclick="delSec('${mod.id}','${sec.id}')">🗑</button></div></div>`;
    for (const tp of visible) {
      const tst = ts(tp.id);
      const exp = !!expanded[tp.id];
      const subs = tp.subs || [];
      const subsDone = subs.filter((_, i) => tst.subs && tst.subs[i]).length;
      const bMap = { must: 'badge-m', imp: 'badge-i', good: 'badge-g' };
      const bLbl = { must: 'Must', imp: 'Important', good: 'Good' };
      const chk = tst.status === 'done' ? '✓' : tst.status === 'inprog' ? '~' : '';
      h += `<div class="tcard ${tst.status}">
        <div class="tc-hdr" onclick="toggleExp('${tp.id}')">
          <div class="tc-check">${chk}</div>
          <div class="tc-name">${tp.name}${subs.length ? ` <span style="font-size:10px;color:rgba(0,0,0,.45);font-weight:400">(${subsDone}/${subs.length})</span>` : ''}</div>
          <div class="tc-badges">${tp.level ? `<span class="badge ${bMap[tp.level] || ''}">${bLbl[tp.level] || tp.level}</span>` : ''}</div>
          <div class="tc-menu" onclick="event.stopPropagation();openTopicEdit('${mod.id}','${sec.id}','${tp.id}')">⋯</div>
          <div class="tc-arr${exp ? ' open' : ''}">▼</div>
        </div>`;
      if (exp) {
        h += `<div class="tc-body"><div class="tc-desc">${tp.desc || ''}</div>`;
        if (subs.length) {
          h += `<div class="sub-hdr"><span>Subtopics (${subsDone}/${subs.length})</span></div><div class="sub-list">`;
          subs.forEach((s, i) => {
            const ck = tst.subs && tst.subs[i];
            h += `<div class="sub-item${ck ? ' chk' : ''}" onclick="doTogSub('${tp.id}',${i})"><div class="sub-chk">${ck ? '✓' : ''}</div><div class="sub-txt">${s}</div><button class="sub-del" onclick="event.stopPropagation();doDelSub('${tp.id}',${i})">✕</button></div>`;
          });
          h += `</div>`;
        }
        h += `<div class="sub-add"><input class="sub-inp" id="si_${tp.id}" placeholder="Add subtopic..." onkeydown="if(event.key==='Enter')doAddSub('${tp.id}')"><button class="sub-addbtn" onclick="doAddSub('${tp.id}')">+ Add</button></div>
        <div class="tc-acts">
          <button class="sbt${tst.status === 'todo' ? ' todo-on' : ''}" onclick="doSt('${tp.id}','todo')">To do</button>
          <button class="sbt${tst.status === 'inprog' ? ' prog-on' : ''}" onclick="doSt('${tp.id}','inprog')">In progress</button>
          <button class="sbt${tst.status === 'done' ? ' done-on' : ''}" onclick="doSt('${tp.id}','done')">Done ✓</button>
          <button class="sbt sbt-res" onclick="togRes('${tp.id}')">🔗 Resource</button>
          <button class="sbt sbt-flash" onclick="openFlashMdl('${tp.id}')">🃏 Test me</button>
          <button class="sbt sbt-code" onclick="togCode('${tp.id}')">💻 Code</button>
        </div>
        <textarea class="note-inp" placeholder="Notes, doubts, links..." onchange="doNote('${tp.id}',this.value)">${tst.note || ''}</textarea>
        <div id="cb_${tp.id}" style="display:${tst.code ? 'block' : 'none'}">
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;margin-bottom:4px;color:rgba(0,0,0,.5)">Code Snippet</div>
          <textarea class="code-area" placeholder="// Paste or write your code snippet here..." onchange="doCode('${tp.id}',this.value)">${tst.code || ''}</textarea>
        </div>
        <div id="rb_${tp.id}" style="display:${tst.res ? 'block' : 'none'}">
          <div class="res-row"><input class="res-inp" id="ri_${tp.id}" placeholder="YouTube / docs / article URL..." value="${tst.res || ''}"><button class="res-sv" onclick="doSaveRes('${tp.id}')">Save</button></div>
          ${tst.res ? `<div class="res-lnk">🔗 <a href="${tst.res}" target="_blank" rel="noopener">${tst.res.length > 55 ? tst.res.slice(0, 55) + '...' : tst.res}</a></div>` : ''}
        </div></div>`;
      }
      h += `</div>`;
    }
  }
  c.innerHTML = h;
}

function toggleExp(id) {
  expanded[id] = !expanded[id];
  renderContent();
}

function setFilt(f) {
  curFilt = f;
  renderAll();
}

function doSt(id, st) {
  setStatus(id, st);
  checkNewBadges();
  renderAll();
}

function doNote(id, v) {
  setNote(id, v);
}

function doTogSub(tid, i) {
  toggleSub(tid, i);
  renderAll();
}

function doDelSub(tid, i) {
  if (!confirm('Delete subtopic?')) return;
  delSubT(tid, i);
  renderAll();
}

function doAddSub(tid) {
  const inp = document.getElementById('si_' + tid);
  if (inp && inp.value.trim()) {
    addSubT(tid, inp.value.trim());
    renderAll();
  }
}

function doSaveRes(id) {
  const inp = document.getElementById('ri_' + id);
  if (inp) {
    setRes(id, inp.value.trim());
    renderContent();
  }
}

function togRes(id) {
  const el = document.getElementById('rb_' + id);
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function togCode(id) {
  const el = document.getElementById('cb_' + id);
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function doCode(id, v) {
  setCode(id, v);
}
