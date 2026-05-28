// ═══════════════════════════════════════════════════
// STATE MANAGEMENT & LOCAL STORAGE HELPERS
// ═══════════════════════════════════════════════════

const SK = 'mern_v5';
let D = {};

// Active navigation and filters
let VIEW = 'syllabus';
let curMod = null;
let curFilt = 'all';
let expanded = {};

// Timer state
let timerLeft = 25 * 60;
let timerRunning = false;
let timerMode = 'focus';
let timerInterval = null;
let timerLinkedTopic = null;

// Flashcards state
let flashIdx = 0;
let flashRev = false;
let flashMF = 'all';

// Mock Interview state
let mockState = {
  active: false,
  questions: [],
  currentIdx: 0,
  answers: [],
  timePerQ: 120, // seconds
  timeLeft: 120,
  showModel: false,
  difficulty: 'all',
  sessionDone: false,
  timerInterval: null,
  totalQ: 5,
};

// Company research tracker state
let compExpanded = {};

// Roadmap scheduler state
let rmExpandedDays = {};

// Interview QA state
let iqMod = 'all';
let iqOpen = {};

// ───────────────────────────────────────────────────
// Core storage and dataset retrievers
// ───────────────────────────────────────────────────

function ld() {
  try {
    const s = localStorage.getItem(SK);
    if (s) D = JSON.parse(s);
    if (!D || typeof D !== 'object' || Array.isArray(D)) D = {};
    
    // Load default modules list from DEF
    const defaultMods = DEF;
    
    if (D.mods) {
      // Perform an intelligent, non-destructive merge of D.mods and DEF
      const syncedMods = [];
      
      // 1. Process all standard modules defined in DEF
      defaultMods.forEach(defM => {
        // Find existing module in D.mods
        const oldM = D.mods.find(m => m.id === defM.id);
        if (!oldM) {
          // If a new standard module was added, include it directly
          syncedMods.push(JSON.parse(JSON.stringify(defM)));
          return;
        }
        
        // Merge sections inside the module
        const syncedSections = [];
        
        // A. Add/Merge standard sections from DEF
        defM.sections.forEach(defSec => {
          const oldSec = oldM.sections.find(s => s.id === defSec.id);
          if (!oldSec) {
            // New standard section added, include it
            syncedSections.push(JSON.parse(JSON.stringify(defSec)));
            return;
          }
          
          // Merge topics inside section
          const syncedTopics = [];
          
          // A1. Add/Merge standard topics from DEF
          defSec.topics.forEach(defTop => {
            const oldTop = oldSec.topics.find(t => t.id === defTop.id);
            if (!oldTop) {
              // New standard topic added, include it
              syncedTopics.push(JSON.parse(JSON.stringify(defTop)));
              return;
            }
            
            // Merge properties of the topic (update description, checklist to latest, preserve user note/status since they are key-linked)
            syncedTopics.push({
              ...oldTop,
              name: defTop.name,
              desc: defTop.desc,
              level: defTop.level,
              subs: defTop.subs // Update checklist items to latest standard Striver/MERN definitions
            });
          });
          
          // A2. Preserve any user-created custom topics inside this section (IDs starting with "tp_")
          oldSec.topics.forEach(oldTop => {
            if (oldTop.id.startsWith('tp_') && !syncedTopics.some(t => t.id === oldTop.id)) {
              syncedTopics.push(oldTop);
            }
          });
          
          syncedSections.push({
            ...oldSec,
            title: defSec.title,
            topics: syncedTopics
          });
        });
        
        // B. Preserve any user-created custom sections (IDs starting with "sec_")
        oldM.sections.forEach(oldSec => {
          if (oldSec.id.startsWith('sec_') && !syncedSections.some(s => s.id === oldSec.id)) {
            syncedSections.push(oldSec);
          }
        });
        
        syncedMods.push({
          ...oldM,
          name: defM.name,
          icon: defM.icon,
          color: defM.color,
          desc: defM.desc,
          sections: syncedSections
        });
      });
      
      // 2. Preserve any user-created custom modules (IDs starting with "mod_")
      D.mods.forEach(oldM => {
        if (oldM.id.startsWith('mod_') && !syncedMods.some(m => m.id === oldM.id)) {
          syncedMods.push(oldM);
        }
      });
      
      D.mods = syncedMods;
    } else {
      // First load: initialize with defaults
      D.mods = JSON.parse(JSON.stringify(defaultMods));
    }
    
    // Maintain D.moduleOrder sequence integrity
    const allModIds = D.mods.map(m => m.id);
    if (!D.moduleOrder) {
      D.moduleOrder = allModIds;
    } else {
      // 1. Filter out ordered module IDs that no longer exist
      let filteredOrder = D.moduleOrder.filter(id => allModIds.includes(id));
      // 2. Append new modules that are not in the order yet
      allModIds.forEach(id => {
        if (!filteredOrder.includes(id)) {
          filteredOrder.push(id);
        }
      });
      D.moduleOrder = filteredOrder;
    }
    
    sv();
  } catch (e) {
    D = {};
  }
}

function sv() {
  try {
    localStorage.setItem(SK, JSON.stringify(D));
  } catch (e) {
    // Fail-silent on sandbox restrictions
  }
}

// Return current active modules sorted by user sequence order
function mods() {
  const base = D.mods || DEF;
  if (!D.moduleOrder || D.moduleOrder.length === 0) return base;
  // Sort by custom order
  const orderMap = {};
  D.moduleOrder.forEach((id, i) => orderMap[id] = i);
  return [...base].sort((a, b) => {
    const ai = orderMap[a.id] !== undefined ? orderMap[a.id] : 999;
    const bi = orderMap[b.id] !== undefined ? orderMap[b.id] : 999;
    return ai - bi;
  });
}

function getModuleOrder() {
  if (D.moduleOrder && D.moduleOrder.length > 0) return D.moduleOrder;
  return (D.mods || DEF).map(m => m.id);
}

function saveModuleOrder(order) {
  D.moduleOrder = order;
  sv();
}

function moveModuleUp(id) {
  const order = getModuleOrder();
  const idx = order.indexOf(id);
  if (idx <= 0) return;
  [order[idx - 1], order[idx]] = [order[idx], order[idx - 1]];
  saveModuleOrder(order);
  renderAll();
}

function moveModuleDown(id) {
  const order = getModuleOrder();
  const idx = order.indexOf(id);
  if (idx < 0 || idx >= order.length - 1) return;
  [order[idx + 1], order[idx]] = [order[idx], order[idx + 1]];
  saveModuleOrder(order);
  renderAll();
}

function rmMoveUp(id) {
  moveModuleUp(id);
}

function rmMoveDown(id) {
  moveModuleDown(id);
}

function resetModuleOrder() {
  D.moduleOrder = [];
  sv();
  renderAll();
  showToast('Module order reset to default!');
}

function setMods(m) {
  D.mods = m;
  sv();
}

// Helper to load individual topic properties
function ts(id) {
  return D['t_' + id] || { status: 'todo', note: '', res: '', subs: {}, dueRev: null, code: '' };
}

function setStatus(id, st) {
  const t = ts(id);
  t.status = st;
  if (st === 'done' && !t.dueRev) t.dueRev = Date.now() + 86400000 * 3;
  D['t_' + id] = t;
  sv();
  touchDay();
}

function setNote(id, v) {
  const t = ts(id);
  t.note = v;
  D['t_' + id] = t;
  sv();
}

function setRes(id, v) {
  const t = ts(id);
  t.res = v;
  D['t_' + id] = t;
  sv();
}

function setCode(id, v) {
  const t = ts(id);
  t.code = v;
  D['t_' + id] = t;
  sv();
}

function toggleSub(tid, i) {
  const t = ts(tid);
  if (!t.subs) t.subs = {};
  t.subs[i] = !t.subs[i];
  D['t_' + tid] = t;
  sv();
  touchDay();
  checkTopicSubtopicsCompletion(tid);
}

function addSubT(tid, text) {
  const ms = mods();
  for (const m of ms) {
    for (const s of m.sections) {
      for (const tp of s.topics) {
        if (tp.id === tid) {
          tp.subs = tp.subs || [];
          tp.subs.push(text);
          setMods(ms);
          checkTopicSubtopicsCompletion(tid);
          return;
        }
      }
    }
  }
}

function delSubT(tid, idx) {
  const ms = mods();
  for (const m of ms) {
    for (const s of m.sections) {
      for (const tp of s.topics) {
        if (tp.id === tid) {
          tp.subs.splice(idx, 1);
          const t = ts(tid);
          if (t.subs) {
            const ns = {};
            Object.keys(t.subs).forEach(k => {
              const ki = parseInt(k);
              if (ki < idx) ns[k] = t.subs[k];
              else if (ki > idx) ns[ki - 1] = t.subs[k];
            });
            t.subs = ns;
            D['t_' + tid] = t;
          }
          setMods(ms);
          checkTopicSubtopicsCompletion(tid);
          return;
        }
      }
    }
  }
}

function checkTopicSubtopicsCompletion(tid) {
  const t = ts(tid);
  const ms = mods();
  let tp = null;
  for (const m of ms) {
    for (const s of m.sections) {
      for (const currTp of s.topics) {
        if (currTp.id === tid) {
          tp = currTp;
          break;
        }
      }
      if (tp) break;
    }
    if (tp) break;
  }

  if (tp && tp.subs && tp.subs.length > 0) {
    const allDone = tp.subs.every((_, idx) => t.subs && t.subs[idx]);
    if (allDone) {
      if (t.status !== 'done') {
        t.status = 'done';
        if (!t.dueRev) t.dueRev = Date.now() + 86400000 * 3;
        D['t_' + tid] = t;
        sv();
      }
    } else {
      if (t.status === 'done') {
        t.status = 'inprog';
        D['t_' + tid] = t;
        sv();
      }
    }
  }
}


function setDiff(id, d) {
  const t = ts(id);
  t.difficulty = d;
  t.dueRev = Date.now() + (d === 'easy' ? 86400000 * 7 : d === 'hard' ? 86400000 : 86400000 * 3);
  D['t_' + id] = t;
  sv();
}

function modStat(mod) {
  let tot = 0, done = 0, inp = 0, st = 0, sd = 0;
  for (const s of mod.sections) {
    for (const tp of s.topics) {
      tot++;
      const tst = ts(tp.id);
      if (tst.status === 'done') done++;
      else if (tst.status === 'inprog') inp++;
      const subs = tp.subs || [];
      st += subs.length;
      sd += subs.filter((_, i) => tst.subs && tst.subs[i]).length;
    }
  }
  return { tot, done, inp, st, sd };
}

function overall() {
  let tot = 0, done = 0;
  for (const m of mods()) {
    const s = modStat(m);
    tot += s.tot;
    done += s.done;
  }
  return { tot, done };
}

function allTopics() {
  const arr = [];
  for (const m of mods()) {
    for (const s of m.sections) {
      for (const tp of s.topics) {
        arr.push({ ...tp, module: m.name, modId: m.id, modColor: m.color });
      }
    }
  }
  return arr;
}

function touchDay() {
  const today = new Date().toDateString();
  if (!D.al) D.al = {};
  D.al[today] = (D.al[today] || 0) + 1;
  const yest = new Date(Date.now() - 86400000).toDateString();
  if (D.la !== today) {
    D.streak = (D.la === yest ? (D.streak || 1) + 1 : 1);
    D.la = today;
  }
  sv();
}

// ───────────────────────────────────────────────────
// Sequence customization and ordering logic
// ───────────────────────────────────────────────────

function getOrderedTopics() {
  const customOrder = getModuleOrder();
  const result = [];
  // First add modules in custom order
  for (const modId of customOrder) {
    const mod = mods().find(m => m.id === modId);
    if (!mod) continue;
    for (const sec of mod.sections) {
      const must = sec.topics.filter(t => t.level === 'must');
      const imp = sec.topics.filter(t => t.level === 'imp');
      const good = sec.topics.filter(t => t.level === 'good' || !t.level);
      for (const t of [...must, ...imp, ...good]) {
        result.push({ id: t.id, name: t.name, module: mod.name, modId: mod.id, modColor: mod.color, level: t.level || 'good' });
      }
    }
  }
  // Then add any modules NOT in customOrder (custom user modules)
  for (const mod of mods()) {
    if (!customOrder.includes(mod.id)) {
      for (const sec of mod.sections) {
        for (const t of sec.topics) {
          result.push({ id: t.id, name: t.name, module: mod.name, modId: mod.id, modColor: mod.color, level: t.level || 'good' });
        }
      }
    }
  }
  return result;
}
