// ═══════════════════════════════════════════════════
// MAIN APPLICATION ORCHESTRATION & CORE FLOW
// ═══════════════════════════════════════════════════

function init() {
  ld();
  touchDay();
  curMod = mods()[0]?.id || null;
  document.getElementById('streakEl').textContent = '🔥 ' + (D.streak || 1) + ' day' + ((D.streak || 1) > 1 ? 's' : '');
  applyDarkMode();
  checkNewBadges();
  renderAll();
}

function renderAll() {
  renderSidebar();
  const { tot, done } = overall();
  const pct = tot ? Math.round(done / tot * 100) : 0;
  document.getElementById('pfill').style.width = pct + '%';
  document.getElementById('ppct').textContent = pct + '%';
  document.getElementById('pcnt').textContent = done + ' / ' + tot + ' done';
  renderContent();
}

function renderSidebar() {
  const sb = document.getElementById('sidebar');
  if (VIEW !== 'syllabus') {
    sb.style.display = 'none';
    return;
  }
  sb.style.display = 'block';
  const allMods = mods();
  let h = `<div class="sb-lbl" style="display:flex;align-items:center;justify-content:space-between;padding-right:4px;">
    <span>Modules</span>
    <button onclick="resetModuleOrder()" title="Reset order" style="font-size:9px;padding:1px 5px;border:1px solid rgba(0,0,0,.2);background:transparent;cursor:pointer;font-family:var(--f);font-weight:700;border-radius:3px;color:rgba(0,0,0,.4);">RESET</button>
  </div>`;
  allMods.forEach((mod, idx) => {
    const { tot, done } = modStat(mod);
    const pct = tot ? Math.round(done / tot * 100) : 0;
    const on = mod.id === curMod;
    h += `<div style="display:flex;align-items:center;gap:2px;margin-bottom:1px;">
      <div class="sbi${on ? ' on' : ''}" style="flex:1;margin-bottom:0;" onclick="selMod('${mod.id}')">
        <div class="sbi-dot" style="background:${mod.color}"></div>
        <div class="sbi-name">${mod.icon} ${mod.name}</div>
        <div class="sbi-pct">${pct}%</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:1px;">
        <button onclick="moveModuleUp('${mod.id}')" style="width:16px;height:14px;border:1px solid rgba(0,0,0,.15);background:var(--white);cursor:pointer;font-size:8px;padding:0;display:flex;align-items:center;justify-content:center;${idx === 0 ? 'opacity:.2;cursor:default;' : ''}">▲</button>
        <button onclick="moveModuleDown('${mod.id}')" style="width:16px;height:14px;border:1px solid rgba(0,0,0,.15);background:var(--white);cursor:pointer;font-size:8px;padding:0;display:flex;align-items:center;justify-content:center;${idx === allMods.length - 1 ? 'opacity:.2;cursor:default;' : ''}">▼</button>
      </div>
    </div>
    <div class="sbi-bar"><div class="sbi-barf" style="width:${pct}%;background:${mod.color}88"></div></div>`;
  });
  sb.innerHTML = h;
}

function selMod(id) {
  curMod = id;
  curFilt = 'all';
  renderAll();
}

function renderContent() {
  const c = document.getElementById('content');
  if (VIEW === 'syllabus') renderSyllabus(c);
  else if (VIEW === 'heatmap') renderHeatmap(c);
  else if (VIEW === 'timer') renderTimer(c);
  else if (VIEW === 'flash') renderFlash(c);
  else if (VIEW === 'interview') renderInterview(c);
  else if (VIEW === 'projects') renderProjects(c);
  else if (VIEW === 'goals') renderGoals(c);
  else if (VIEW === 'roadmap') renderRoadmap(c);
  else if (VIEW === 'resume') renderResume(c);
  else if (VIEW === 'jobs') renderJobs(c);
  else if (VIEW === 'export') renderExport(c);
  else if (VIEW === 'achievements') renderAchievements(c);
  else if (VIEW === 'mock') renderMock(c);
  else if (VIEW === 'companies') renderCompanies(c);
}

function V(v) {
  VIEW = v;
  const views = ['syllabus', 'heatmap', 'timer', 'flash', 'interview', 'projects', 'goals', 'roadmap', 'resume', 'jobs', 'export', 'achievements', 'mock', 'companies'];
  document.querySelectorAll('.nt').forEach((t, i) => t.classList.toggle('on', views[i] === v));
  renderAll();
}

// ───────────────────────────────────────────────────
// Modal/Dialog Manager & Alerts
// ───────────────────────────────────────────────────

function openMdl(title, body) {
  document.getElementById('mdlTitle').textContent = title;
  document.getElementById('mdlBody').innerHTML = body;
  document.getElementById('mbg').classList.add('open');
}

function closeMdl() {
  document.getElementById('mbg').classList.remove('open');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (t) {
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2000);
  }
}

// ───────────────────────────────────────────────────
// Dark Mode Toggle
// ───────────────────────────────────────────────────

function toggleDark() {
  const isDark = document.body.classList.toggle('dark');
  D.darkMode = isDark;
  sv();
  const btn = document.getElementById('darkBtn');
  if (btn) btn.textContent = isDark ? '☀️' : '🌙';
}

function applyDarkMode() {
  if (D.darkMode) {
    document.body.classList.add('dark');
    const btn = document.getElementById('darkBtn');
    if (btn) btn.textContent = '☀️';
  }
}

// ───────────────────────────────────────────────────
// Modal CRUD actions: Modules, Sections, & Topics
// ───────────────────────────────────────────────────

function openAddMod() {
  openMdl('Add New Module', `<label class="mlbl">Name</label><input class="minp" id="mN" placeholder="e.g. GraphQL"><label class="mlbl">Icon (emoji)</label><input class="minp" id="mI" placeholder="🔷"><label class="mlbl">Color (hex)</label><input class="minp" id="mC" placeholder="#3b82f6"><label class="mlbl">Description</label><input class="minp" id="mD" placeholder="Short description"><div class="mbtn-row"><button class="mbtn sec" onclick="closeMdl()">Cancel</button><button class="mbtn pri" onclick="doAddMod()">Add</button></div>`);
}

function doAddMod() {
  const n = document.getElementById('mN').value.trim();
  if (!n) return;
  const ms = mods();
  ms.push({
    id: 'mod_' + Date.now(),
    name: n,
    icon: document.getElementById('mI').value || '📦',
    color: document.getElementById('mC').value || '#7c6fff',
    desc: document.getElementById('mD').value || '',
    sections: []
  });
  setMods(ms);
  closeMdl();
  renderAll();
}

function openEditMod(id) {
  const mod = mods().find(m => m.id === id);
  if (!mod) return;
  openMdl('Edit Module', `<label class="mlbl">Name</label><input class="minp" id="mN" value="${mod.name}"><label class="mlbl">Icon</label><input class="minp" id="mI" value="${mod.icon}"><label class="mlbl">Color</label><input class="minp" id="mC" value="${mod.color}"><label class="mlbl">Description</label><input class="minp" id="mD" value="${mod.desc}"><div class="mbtn-row"><button class="mbtn dan" onclick="doDelMod('${id}')">Delete Module</button><button class="mbtn sec" onclick="closeMdl()">Cancel</button><button class="mbtn pri" onclick="doEditMod('${id}')">Save</button></div>`);
}

function doEditMod(id) {
  const ms = mods();
  const m = ms.find(x => x.id === id);
  if (!m) return;
  m.name = document.getElementById('mN').value.trim() || m.name;
  m.icon = document.getElementById('mI').value || m.icon;
  m.color = document.getElementById('mC').value || m.color;
  m.desc = document.getElementById('mD').value || m.desc;
  setMods(ms);
  closeMdl();
  renderAll();
}

function doDelMod(id) {
  if (!confirm('Delete this module?')) return;
  const ms = mods().filter(m => m.id !== id);
  setMods(ms);
  curMod = mods()[0]?.id || null;
  closeMdl();
  renderAll();
}

function openAddSec(modId) {
  openMdl('Add Section', `<label class="mlbl">Section Title</label><input class="minp" id="sT" placeholder="e.g. Advanced Patterns"><div class="mbtn-row"><button class="mbtn sec" onclick="closeMdl()">Cancel</button><button class="mbtn pri" onclick="doAddSec('${modId}')">Add</button></div>`);
}

function doAddSec(modId) {
  const t = document.getElementById('sT').value.trim();
  if (!t) return;
  const ms = mods();
  const mod = ms.find(m => m.id === modId);
  if (!mod) return;
  mod.sections.push({
    id: 'sec_' + Date.now(),
    title: t,
    topics: []
  });
  setMods(ms);
  closeMdl();
  renderContent();
}

function openEditSec(modId, secId) {
  const sec = mods().find(m => m.id === modId)?.sections.find(s => s.id === secId);
  if (!sec) return;
  openMdl('Edit Section', `<label class="mlbl">Title</label><input class="minp" id="sT" value="${sec.title}"><div class="mbtn-row"><button class="mbtn sec" onclick="closeMdl()">Cancel</button><button class="mbtn pri" onclick="doEditSec('${modId}','${secId}')">Save</button></div>`);
}

function doEditSec(modId, secId) {
  const ms = mods();
  const s = ms.find(m => m.id === modId)?.sections.find(s => s.id === secId);
  if (!s) return;
  s.title = document.getElementById('sT').value.trim() || s.title;
  setMods(ms);
  closeMdl();
  renderContent();
}

function delSec(modId, secId) {
  if (!confirm('Delete this section?')) return;
  const ms = mods();
  const mod = ms.find(m => m.id === modId);
  if (!mod) return;
  mod.sections = mod.sections.filter(s => s.id !== secId);
  setMods(ms);
  renderContent();
}

function openAddTopic(modId, secId) {
  const mod = mods().find(m => m.id === modId);
  if (!mod) return;
  openMdl('Add Topic', `<label class="mlbl">Topic Name</label><input class="minp" id="tN" placeholder="e.g. Async Generators"><label class="mlbl">Description</label><input class="minp" id="tD" placeholder="What will you learn?"><label class="mlbl">Section</label><select class="msel" id="tS">${mod.sections.map(s => `<option value="${s.id}"${s.id === secId ? ' selected' : ''}>${s.title}</option>`).join('')}</select><label class="mlbl">Level</label><select class="msel" id="tL"><option value="must">Must know</option><option value="imp">Important</option><option value="good">Good to have</option></select><label class="mlbl">Subtopics (one per line)</label><textarea class="minp" id="tSB" style="height:100px;resize:vertical" placeholder="Each line = one subtopic checklist item&#10;e.g. async function syntax&#10;await keyword&#10;try/catch error handling"></textarea><div class="mbtn-row"><button class="mbtn sec" onclick="closeMdl()">Cancel</button><button class="mbtn pri" onclick="doAddTopic('${modId}')">Add Topic</button></div>`);
}

function doAddTopic(modId) {
  const n = document.getElementById('tN').value.trim();
  if (!n) return;
  const ms = mods();
  const mod = ms.find(m => m.id === modId);
  if (!mod) return;
  const secId = document.getElementById('tS')?.value;
  const sec = mod.sections.find(s => s.id === secId) || mod.sections[0];
  if (!sec) return;
  const subsRaw = document.getElementById('tSB').value.trim();
  const subs = subsRaw ? subsRaw.split('\n').map(s => s.trim()).filter(Boolean) : [];
  sec.topics.push({
    id: 'tp_' + Date.now(),
    name: n,
    desc: document.getElementById('tD').value || '',
    level: document.getElementById('tL').value,
    subs
  });
  setMods(ms);
  closeMdl();
  renderContent();
}

function openTopicEdit(modId, secId, tpId) {
  const tp = mods().find(m => m.id === modId)?.sections.find(s => s.id === secId)?.topics.find(t => t.id === tpId);
  if (!tp) return;
  openMdl('Edit Topic', `<label class="mlbl">Name</label><input class="minp" id="tN" value="${tp.name.replace(/"/g, '&quot;')}"><label class="mlbl">Description</label><input class="minp" id="tD" value="${(tp.desc || '').replace(/"/g, '&quot;')}"><label class="mlbl">Level</label><select class="msel" id="tL"><option value="must"${tp.level === 'must' ? ' selected' : ''}>Must know</option><option value="imp"${tp.level === 'imp' ? ' selected' : ''}>Important</option><option value="good"${tp.level === 'good' ? ' selected' : ''}>Good to have</option></select><div class="mbtn-row"><button class="mbtn dan" onclick="doDelTopic('${modId}','${secId}','${tpId}')">Delete</button><button class="mbtn sec" onclick="closeMdl()">Cancel</button><button class="mbtn pri" onclick="doEditTopic('${modId}','${secId}','${tpId}')">Save</button></div>`);
}

function doEditTopic(modId, secId, tpId) {
  const ms = mods();
  const tp = ms.find(m => m.id === modId)?.sections.find(s => s.id === secId)?.topics.find(t => t.id === tpId);
  if (!tp) return;
  tp.name = document.getElementById('tN').value.trim() || tp.name;
  tp.desc = document.getElementById('tD').value || tp.desc;
  tp.level = document.getElementById('tL').value;
  setMods(ms);
  closeMdl();
  renderContent();
}

function doDelTopic(modId, secId, tpId) {
  if (!confirm('Delete this topic?')) return;
  const ms = mods();
  const sec = ms.find(m => m.id === modId)?.sections.find(s => s.id === secId);
  if (!sec) return;
  sec.topics = sec.topics.filter(t => t.id !== tpId);
  setMods(ms);
  closeMdl();
  renderContent();
}

function openFlashMdl(tpId) {
  const t = allTopics().find(x => x.id === tpId);
  if (!t) return;
  openMdl('Test yourself — ' + t.name, `<div style="font-size:11px;color:rgba(0,0,0,.45);margin-bottom:6px;font-family:var(--m)">${t.module}</div><div style="font-size:13px;color:rgba(0,0,0,.65);line-height:1.6;background:var(--bg4);padding:12px;border-radius:8px;border:var(--border);margin-bottom:10px">${t.desc || ''}</div>${t.subs && t.subs.length ? `<div style="font-size:11px;color:rgba(0,0,0,.45);margin-bottom:6px;font-weight:600;text-transform:uppercase">Subtopics to know:</div><div style="font-size:12px;color:rgba(0,0,0,.65);line-height:1.8;margin-bottom:12px">${t.subs.map(s => '• ' + s).join('<br>')}</div>` : ''}
  <div style="font-size:11px;color:rgba(0,0,0,.45);margin-bottom:8px">Rate your confidence:</div>
  <div style="display:flex;gap:8px"><button class="fr fr-e" style="flex:1;padding:8px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;border:none;font-family:var(--f)" onclick="setDiff('${t.id}','easy');closeMdl()">Easy ✓</button><button class="fr fr-a" style="flex:1;padding:8px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;border:none;font-family:var(--f)" onclick="setDiff('${t.id}','again');closeMdl()">Again ~</button><button class="fr fr-h" style="flex:1;padding:8px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;border:none;font-family:var(--f)" onclick="setDiff('${t.id}','hard');closeMdl()">Hard ✗</button></div>`);
}

// ───────────────────────────────────────────────────
// Self-executable DOM listener on document load
// ───────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', init);
