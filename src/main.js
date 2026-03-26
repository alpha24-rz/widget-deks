
'use strict';
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ═══════════════════════════════════════════════════════
   TAURI DETECTION & API
═══════════════════════════════════════════════════════ */
const TAURI = !!window.__TAURI__;

let _tauriWindow = null;
async function getTauriWindow() {
  if (_tauriWindow) return _tauriWindow;
  if (!TAURI) return null;
  try {
    if (window.__TAURI__?.window?.getCurrent) {
      _tauriWindow = window.__TAURI__.window.getCurrent();
      return _tauriWindow;
    }
    const mod = await import('@tauri-apps/api/window');
    _tauriWindow = mod.getCurrentWindow ? mod.getCurrentWindow() : mod.appWindow;
    return _tauriWindow;
  } catch (e) {
    try { _tauriWindow = window.__TAURI__?.window?.appWindow || null; } catch (e2) { }
    return _tauriWindow;
  }
}

async function setWindowSize(w, h) {
  const win = await getTauriWindow();
  if (!win) {
    // FIX: Di browser, hanya ubah tinggi saja — lebar SELALU 376px
    const el = document.getElementById('widget');
    el.style.height = h + 'px';
    // Pastikan lebar tidak pernah berubah
    el.style.width = WIDGET_W + 'px';
    return;
  }
  try {
    if (window.__TAURI__?.dpi?.LogicalSize) {
      await win.setSize(new window.__TAURI__.dpi.LogicalSize(w, h));
    } else {
      try {
        const { LogicalSize } = await import('@tauri-apps/api/dpi');
        await win.setSize(new LogicalSize(w, h));
      } catch (e) {
        await win.setSize({ type: 'Logical', width: w, height: h });
      }
    }
  } catch (err) {
    console.warn('setWindowSize error:', err);
    const el = document.getElementById('widget');
    el.style.height = h + 'px';
    el.style.width = WIDGET_W + 'px';
  }
}

/* ═══════════════════════════════════════════════════════
   THEMES
═══════════════════════════════════════════════════════ */
const THEMES = [
  { id: 'default', label: 'DevCore', swatch: '#00ff88' }, { id: 'cyberpunk', label: 'Cyberpunk', swatch: '#ff00ff' },
  { id: 'aqua', label: 'Aqua', swatch: '#00d4ff' }, { id: 'retro', label: 'Retro', swatch: '#ff9900' },
  { id: 'classic', label: 'Classic', swatch: '#33ff33' }, { id: 'dark', label: 'Dark', swatch: '#ffffff' },
  { id: 'light', label: 'Light', swatch: '#0066cc' }, { id: 'rose', label: 'Rose', swatch: '#ff4d8f' },
  { id: 'solarized', label: 'Solarized', swatch: '#2aa198' },
];
let currentTheme = localStorage.getItem('dc-theme') || 'default';

function buildThemePicker() {
  const grid = document.getElementById('tp-grid'); grid.innerHTML = '';
  THEMES.forEach(t => {
    const btn = document.createElement('button');
    btn.className = 'tp-item' + (t.id === currentTheme ? ' active' : '');
    btn.innerHTML = `<span class="tp-swatch" style="background:${t.swatch}"></span>${t.label}`;
    btn.onclick = e => { e.stopPropagation(); applyTheme(t.id); };
    grid.appendChild(btn);
  });
}
function applyTheme(id) {
  currentTheme = id; localStorage.setItem('dc-theme', id);
  document.documentElement.setAttribute('data-theme', id === 'default' ? '' : id);
  buildThemePicker(); closeThemePicker();
  showToast(`✓ Theme: ${THEMES.find(t => t.id === id).label}`);
}
function toggleThemePicker(e) { e.stopPropagation(); document.getElementById('theme-picker').classList.toggle('open'); }
function closeThemePicker() { document.getElementById('theme-picker').classList.remove('open'); }
document.addEventListener('click', () => closeThemePicker());

/* ═══════════════════════════════════════════════════════
   SIZE MODE
   mini    = 376 × 148  (clock only)
   compact = 376 × 580  (full widget)
   LEBAR SELALU 376px — TIDAK PERNAH BERUBAH
═══════════════════════════════════════════════════════ */
const WIDGET_W = 376;
const SIZE_MINI = 148;
const SIZE_FULL = 580;

let currentSize = localStorage.getItem('dc-size') || 'compact';

function applySize(id, e) {
  if (e) e.stopPropagation();
  currentSize = id;
  localStorage.setItem('dc-size', id);
  syncSizeBtns();

  const widget = document.getElementById('widget');
  const tabsBar = document.getElementById('tabs-bar');
  const stbar = document.getElementById('statusbar');
  const panels = document.querySelectorAll('.panel');

  // FIX: Selalu enforce lebar 376px saat mode berubah
  widget.style.width = WIDGET_W + 'px';

  if (id === 'mini') {
    tabsBar.style.display = 'none';
    stbar.style.display = 'none';
    panels.forEach(p => { p.style.display = 'none'; });
    setWindowSize(WIDGET_W, SIZE_MINI);
  } else {
    tabsBar.style.display = '';
    stbar.style.display = '';
    panels.forEach(p => {
      p.style.display = p.classList.contains('active') ? '' : 'none';
    });
    setWindowSize(WIDGET_W, SIZE_FULL);
  }
}

function syncSizeBtns() {
  document.getElementById('btn-mini').classList.toggle('active', currentSize === 'mini');
  document.getElementById('btn-compact').classList.toggle('active', currentSize === 'compact');
}

/* ═══════════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════════ */
const sessStart = Date.now();
const PRESETS = { work: 25 * 60, short: 5 * 60, long: 15 * 60 };
let pMode = 'work', pTime = PRESETS.work, pTotal = PRESETS.work, pRunning = false, pTimer = null, pSess = 0;
let alarms = JSON.parse(localStorage.getItem('dc-alarms') || '[]');
let ringing = null, alCtx = null, alInt = null;
const saveAl = () => localStorage.setItem('dc-alarms', JSON.stringify(alarms));
let tasks = JSON.parse(localStorage.getItem('dc-tasks') || '[]');
const saveTasks = () => localStorage.setItem('dc-tasks', JSON.stringify(tasks));
let calD = new Date();
let calSelectedDay = null;
let calEvents = JSON.parse(localStorage.getItem('dc-cal-events') || '[]');
const saveCalEvents = () => localStorage.setItem('dc-cal-events', JSON.stringify(calEvents));
let notes = JSON.parse(localStorage.getItem('dc-notes-v2') || '[]');
let editId = null, saveTimer = null;
const saveNotesSt = () => localStorage.setItem('dc-notes-v2', JSON.stringify(notes));
let toastT = null;

/* ═══════════════════════════════════════════════════════
   CLOCK
═══════════════════════════════════════════════════════ */
function tick() {
  const n = new Date();
  document.getElementById('clock').innerHTML =
    `${pad(n.getHours())}<span class="csep">:</span>${pad(n.getMinutes())}<span class="csep">:</span>${pad(n.getSeconds())}`;
  const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  document.getElementById('date-disp').textContent =
    `${DAYS[n.getDay()]} ${pad(n.getDate())} ${MONTHS[n.getMonth()]} ${n.getFullYear()}`;
  const el = Math.floor((Date.now() - sessStart) / 1000);
  document.getElementById('sess-dur').textContent = `${pad(Math.floor(el / 60))}:${pad(el % 60)}`;
  checkAlarms(n);
}
setInterval(tick, 1000); tick();

/* ═══════════════════════════════════════════════════════
   TABS
═══════════════════════════════════════════════════════ */
function switchTab(name, btn) {
  document.querySelectorAll('.panel').forEach(p => { p.classList.remove('active'); p.style.display = 'none'; });
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  const target = document.getElementById('panel-' + name);
  target.classList.add('active'); btn.classList.add('active');
  if (currentSize !== 'mini') target.style.display = '';
  if (name === 'calendar') renderCal();
  if (name === 'notes') renderNotes();
}

/* ═══════════════════════════════════════════════════════
   POMODORO
═══════════════════════════════════════════════════════ */
function setMode(m, btn) {
  if (pRunning) return; pMode = m;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active');
  const LBLS = { work: 'FOCUS', short: 'SHORT BREAK', long: 'LONG BREAK', custom: 'CUSTOM' };
  document.getElementById('pomo-lbl').textContent = LBLS[m];
  const row = document.getElementById('ctr-row');
  if (m === 'custom') { row.style.display = 'flex'; return; }
  row.style.display = 'none'; pTime = PRESETS[m]; pTotal = PRESETS[m]; updDisp(); updRing();
}
function applyCustom() {
  const h = Math.max(0, parseInt(document.getElementById('ctr-h').value) || 0);
  const m = Math.min(59, Math.max(0, parseInt(document.getElementById('ctr-m').value) || 0));
  const s = Math.min(59, Math.max(0, parseInt(document.getElementById('ctr-s').value) || 0));
  const t = h * 3600 + m * 60 + s; if (t <= 0) { showToast('⚠ Enter a valid time'); return; }
  pTime = t; pTotal = t;
  document.getElementById('ctr-h').value = pad(h);
  document.getElementById('ctr-m').value = pad(m);
  document.getElementById('ctr-s').value = pad(s);
  updDisp(); updRing(); showToast(`✓ Timer — ${h > 0 ? pad(h) + ':' : ''}${pad(m)}:${pad(s)}`);
}
function updDisp() {
  const h = Math.floor(pTime / 3600), m = pad(Math.floor((pTime % 3600) / 60)), s = pad(pTime % 60);
  const display = h > 0 ? `${pad(h)}:${m}:${s}` : `${m}:${s}`;
  const el = document.getElementById('pomo-disp'); el.textContent = display; el.style.fontSize = h > 0 ? '16px' : '22px';
  document.getElementById('st-pomo').textContent = `POMO: ${pRunning ? '▶' : '■'} ${display}`;
}
function updRing() {
  const pr = pTotal > 0 ? pTime / pTotal : 1, fg = document.getElementById('ring-fg');
  fg.style.strokeDashoffset = 326 * (1 - pr);
  fg.style.stroke = pr > .5 ? 'var(--accent)' : pr > .25 ? 'var(--warn)' : 'var(--danger)';
}
function togglePomo() {
  if (pRunning) {
    clearInterval(pTimer); pRunning = false; document.getElementById('pomo-btn').textContent = 'START';
  } else {
    pRunning = true; document.getElementById('pomo-btn').textContent = 'PAUSE';
    pTimer = setInterval(() => {
      pTime--; updDisp(); updRing();
      if (pTime <= 0) {
        clearInterval(pTimer); pRunning = false; document.getElementById('pomo-btn').textContent = 'START';
        if (pMode === 'work' || pMode === 'custom') { pSess = Math.min(pSess + 1, 4); updDots(); }
        beep(); showToast(pMode === 'work' ? '✓ Focus done! Take a break.' : pMode === 'custom' ? '✓ Timer done!' : '◉ Break over.');
        pTime = pTotal; updDisp(); updRing();
      }
    }, 1000);
  }
}
function resetPomo() { clearInterval(pTimer); pRunning = false; pTime = pTotal; document.getElementById('pomo-btn').textContent = 'START'; updDisp(); updRing(); }
function updDots() { document.querySelectorAll('.pdot').forEach((d, i) => d.classList.toggle('done', i < pSess)); if (pSess >= 4) { pSess = 0; setTimeout(updDots, 600); showToast('★ 4 sessions done!'); } }
updDisp(); updRing();

/* ═══════════════════════════════════════════════════════
   ALARMS
═══════════════════════════════════════════════════════ */
(() => { const n = new Date(); n.setMinutes(0, 0, 0); n.setHours(n.getHours() + 1); document.getElementById('al-time').value = `${pad(n.getHours())}:${pad(n.getMinutes())}`; })();
function addAlarm() { const t = document.getElementById('al-time').value, l = document.getElementById('al-lbl').value.trim() || 'Alarm'; if (!t) { showToast('⚠ Set a time'); return; } alarms.push({ id: Date.now(), time: t, label: l, on: true, fired: false }); document.getElementById('al-lbl').value = ''; saveAl(); renderAlarms(); showToast(`⏰ Alarm set for ${t}`); }
function toggleAl(id) { const a = alarms.find(a => a.id === id); if (a) { a.on = !a.on; a.fired = false; saveAl(); renderAlarms(); } }
function delAl(id) { alarms = alarms.filter(a => a.id !== id); saveAl(); renderAlarms(); }
function renderAlarms() {
  const el = document.getElementById('alarm-list'); el.innerHTML = '';
  if (!alarms.length) { el.innerHTML = '<div style="font-size:10px;color:var(--muted);text-align:center;padding:8px 0">no alarms set</div>'; return; }
  [...alarms].sort((a, b) => a.time.localeCompare(b.time)).forEach(a => {
    const d = document.createElement('div'); d.className = 'alarm-item' + (ringing === a.id ? ' ringing' : '');
    d.innerHTML = `<button class="al-toggle ${a.on ? 'on' : 'off'}" onclick="toggleAl(${a.id})"></button><span class="al-tlbl">${a.time}</span><span class="al-txt">${esc(a.label)}</span>` + (ringing === a.id ? `<button class="al-dismiss-sm" onclick="dismissAlarm()">OK</button>` : '') + `<button class="al-del" onclick="delAl(${a.id})">×</button>`;
    el.appendChild(d);
  });
}
function checkAlarms(now) { const hm = `${pad(now.getHours())}:${pad(now.getMinutes())}`; alarms.forEach(a => { if (a.on && !a.fired && a.time === hm && now.getSeconds() === 0) { a.fired = true; saveAl(); triggerAlarm(a); } if (a.fired && a.time !== hm) a.fired = false; }); }
function triggerAlarm(a) { ringing = a.id; renderAlarms(); document.getElementById('amodal-time').textContent = a.time; document.getElementById('amodal-lbl').textContent = a.label; document.getElementById('amodal-bg').classList.add('on'); startAlSound(); }
function dismissAlarm() { document.getElementById('amodal-bg').classList.remove('on'); stopAlSound(); ringing = null; renderAlarms(); }
function startAlSound() { stopAlSound(); alCtx = new (window.AudioContext || window.webkitAudioContext)(); let c = 0; const b = () => { if (c >= 24 || !alCtx) return; const o = alCtx.createOscillator(), g = alCtx.createGain(); o.connect(g); g.connect(alCtx.destination); o.frequency.value = c % 2 === 0 ? 880 : 660; o.type = 'sine'; g.gain.setValueAtTime(0.3, alCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, alCtx.currentTime + 0.4); o.start(alCtx.currentTime); o.stop(alCtx.currentTime + 0.4); c++; }; b(); alInt = setInterval(b, 500); }
function stopAlSound() { clearInterval(alInt); alInt = null; if (alCtx) { try { alCtx.close(); } catch (e) { } alCtx = null; } }
function beep() { try { const ctx = new (window.AudioContext || window.webkitAudioContext)();[0, .15, .3].forEach(t => { const o = ctx.createOscillator(), g = ctx.createGain(); o.connect(g); g.connect(ctx.destination); o.frequency.value = 660; o.type = 'sine'; g.gain.setValueAtTime(0.2, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.12); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.12); }); setTimeout(() => ctx.close(), 1000); } catch (e) { } }
renderAlarms();

/* ═══════════════════════════════════════════════════════
   TASKS
═══════════════════════════════════════════════════════ */
function addTask() { const inp = document.getElementById('task-inp'), pri = document.getElementById('task-pri').value, txt = inp.value.trim(); if (!txt) return; tasks.unshift({ id: Date.now(), text: txt, priority: pri, done: false }); inp.value = ''; saveTasks(); renderTasks(); }
document.getElementById('task-inp').addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });
function toggleTask(id) { const t = tasks.find(t => t.id === id); if (t) { t.done = !t.done; saveTasks(); renderTasks(); } }
function delTask(id) { tasks = tasks.filter(t => t.id !== id); saveTasks(); renderTasks(); }
function renderTasks() {
  const ul = document.getElementById('task-list'); ul.innerHTML = '';
  const ORD = { high: 0, med: 1, low: 2 }, BADGE = { high: ['!!', 'bh'], med: ['!', 'bm'], low: ['·', 'bl'] }, CLS = { high: 'ph', med: 'pm', low: 'pl' };
  [...tasks].sort((a, b) => { if (a.done !== b.done) return a.done ? 1 : -1; return ORD[a.priority] - ORD[b.priority]; }).forEach(t => {
    const li = document.createElement('li'); li.className = `task-item ${CLS[t.priority]}${t.done ? ' done' : ''}`;
    const [lbl, cls] = BADGE[t.priority];
    li.innerHTML = `<div class="task-chk" onclick="toggleTask(${t.id})">${t.done ? '✓' : ''}</div><span class="task-txt">${esc(t.text)}</span><span class="task-badge ${cls}">${lbl}</span><button class="task-del" onclick="delTask(${t.id})">×</button>`;
    ul.appendChild(li);
  });
  const tot = tasks.length, dn = tasks.filter(t => t.done).length;
  document.getElementById('t-total').textContent = `${tot} task${tot !== 1 ? 's' : ''}`;
  document.getElementById('t-done').textContent = `${dn} done`;
  document.getElementById('st-tasks').textContent = `${dn}/${tot} tasks`;
}
renderTasks();

/* ═══════════════════════════════════════════════════════
   CALENDAR + EVENTS
═══════════════════════════════════════════════════════ */
function dateKey(y, m, d) { return `${y}-${pad(m + 1)}-${pad(d)}`; }

function renderCal() {
  const y = calD.getFullYear(), mo = calD.getMonth();
  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  document.getElementById('cal-title').textContent = `${MONTHS[mo]} ${y}`;
  const g = document.getElementById('cal-grid'); g.innerHTML = '';
  ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'].forEach(d => { const e = document.createElement('div'); e.className = 'cal-dn'; e.textContent = d; g.appendChild(e); });
  const fd = new Date(y, mo, 1).getDay(), dim = new Date(y, mo + 1, 0).getDate(), pd = new Date(y, mo, 0).getDate();
  const today = new Date();
  const td = new Set(tasks.map(t => { const d = new Date(t.id); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }));
  const evKeys = new Set(calEvents.map(e => e.date));
  for (let i = 0; i < fd; i++) { const e = document.createElement('div'); e.className = 'cal-day other'; e.textContent = pd - fd + i + 1; g.appendChild(e); }
  for (let d = 1; d <= dim; d++) {
    const e = document.createElement('div'); e.className = 'cal-day';
    const key = dateKey(y, mo, d); e.textContent = d;
    if (d === today.getDate() && mo === today.getMonth() && y === today.getFullYear()) e.classList.add('today');
    if (td.has(key)) e.classList.add('has-task');
    if (evKeys.has(key)) { e.classList.add('has-event'); const dot = document.createElement('span'); dot.className = 'ev-dot'; e.appendChild(dot); }
    if (calSelectedDay === d) e.classList.add('selected');
    e.onclick = () => selectCalDay(d); g.appendChild(e);
  }
  renderCalMonthSummary();
  if (calSelectedDay) renderCalEvents();
}
function changeMonth(dir) { calD.setMonth(calD.getMonth() + dir); calSelectedDay = null; document.getElementById('cal-ev-date-lbl').textContent = '— select a date'; document.getElementById('cal-ev-list').innerHTML = '<div class="cal-ev-empty">← select a date on calendar</div>'; renderCal(); }
function selectCalDay(d) { calSelectedDay = d; renderCal(); renderCalEvents(); }
function getSelectedDateKey() { if (!calSelectedDay) return null; return dateKey(calD.getFullYear(), calD.getMonth(), calSelectedDay); }
function renderCalEvents() {
  if (!calSelectedDay) { document.getElementById('cal-ev-list').innerHTML = '<div class="cal-ev-empty">← select a date on calendar</div>'; return; }
  const key = getSelectedDateKey();
  const DAYS_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTHS_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dt = new Date(calD.getFullYear(), calD.getMonth(), calSelectedDay);
  document.getElementById('cal-ev-date-lbl').textContent = `${DAYS_FULL[dt.getDay()]}, ${calSelectedDay} ${MONTHS_FULL[calD.getMonth()]} ${calD.getFullYear()}`;
  const evs = calEvents.filter(e => e.date === key).sort((a, b) => a.time.localeCompare(b.time));
  const el = document.getElementById('cal-ev-list'); el.innerHTML = '';
  if (!evs.length) { el.innerHTML = '<div class="cal-ev-empty">no events — add one above ↑</div>'; return; }
  evs.forEach(ev => { const d = document.createElement('div'); d.className = 'cal-ev-item'; d.innerHTML = `<span class="cal-ev-item-time">${ev.time || '——'}</span><span class="cal-ev-item-txt">${esc(ev.text)}</span><button class="cal-ev-del" onclick="delCalEvent(${ev.id})">×</button>`; el.appendChild(d); });
}
function addCalEvent() {
  if (!calSelectedDay) { showToast('⚠ Select a date first'); return; }
  const txt = document.getElementById('cal-ev-inp').value.trim();
  if (!txt) { showToast('⚠ Event name required'); return; }
  const time = document.getElementById('cal-ev-time').value || '';
  const key = getSelectedDateKey();
  calEvents.push({ id: Date.now(), date: key, time, text: txt });
  document.getElementById('cal-ev-inp').value = '';
  saveCalEvents(); renderCalEvents(); renderCal(); showToast(`◈ Event added: ${txt}`);
}
function delCalEvent(id) { calEvents = calEvents.filter(e => e.id !== id); saveCalEvents(); renderCalEvents(); renderCal(); showToast('Event removed'); }
document.getElementById('cal-ev-inp').addEventListener('keydown', e => { if (e.key === 'Enter') addCalEvent(); });
function renderCalMonthSummary() {
  const y = calD.getFullYear(), mo = calD.getMonth();
  const prefix = `${y}-${pad(mo + 1)}-`;
  const evs = calEvents.filter(e => e.date.startsWith(prefix)).sort((a, b) => a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date));
  const el = document.getElementById('cal-sum-list'); el.innerHTML = '';
  if (!evs.length) { el.innerHTML = '<div class="cal-ev-none">no events this month</div>'; return; }
  evs.forEach(ev => { const day = parseInt(ev.date.split('-')[2]); const d = document.createElement('div'); d.className = 'cal-sum-item'; d.innerHTML = `<span class="cal-sum-date">${pad(day)}</span><span class="cal-sum-time">${ev.time || '——'}</span><span class="cal-sum-txt">${esc(ev.text)}</span>`; d.onclick = () => { calSelectedDay = day; renderCal(); renderCalEvents(); }; el.appendChild(d); });
}

/* ═══════════════════════════════════════════════════════
   NOTES
═══════════════════════════════════════════════════════ */
function renderNotes() {
  const q = (document.getElementById('notes-srch').value || '').toLowerCase();
  const con = document.getElementById('notes-con'); con.innerHTML = '';
  let f = [...notes];
  if (q) f = f.filter(n => n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q) || (n.tag || '').toLowerCase().includes(q));
  f.sort((a, b) => { if (a.pinned !== b.pinned) return a.pinned ? -1 : 1; return b.updatedAt - a.updatedAt; });
  if (!f.length) { con.innerHTML = `<div class="notes-empty"><div class="notes-empty-icon">📝</div>${q ? 'no results' : 'no notes yet<br><span style="font-size:9px">click + NEW to start</span>'}</div>`; return; }
  f.forEach(n => {
    const card = document.createElement('div'); card.className = 'note-card' + (n.pinned ? ' pinned' : '');
    const prev = n.body.replace(/\n/g, ' ').trim().slice(0, 80) || '(empty)';
    card.innerHTML = `<div class="note-card-hdr"><span class="note-card-title">${esc(n.title || 'Untitled')}</span><button class="note-pin-btn ${n.pinned ? 'on' : ''}" onclick="event.stopPropagation();togglePin(${n.id})">${n.pinned ? '📌' : '📍'}</button><button class="note-del-btn" onclick="event.stopPropagation();delNote(${n.id})">×</button></div><div class="note-preview">${esc(prev)}</div><div class="note-meta"><span>${timeAgo(n.updatedAt)}</span>${n.tag ? `<span class="note-tag-badge">${esc(n.tag)}</span>` : ''}<span>${n.body.length} chars</span></div>`;
    card.addEventListener('click', () => openEditor(n.id)); con.appendChild(card);
  });
}
function openEditor(id) {
  document.getElementById('notes-lv').classList.add('hide');
  document.getElementById('note-editor').classList.add('on');
  if (id === null) { const nn = { id: Date.now(), title: '', body: '', tag: '', pinned: false, createdAt: Date.now(), updatedAt: Date.now() }; notes.unshift(nn); saveNotesSt(); editId = nn.id; } else { editId = id; }
  const n = notes.find(n => n.id === editId);
  document.getElementById('nt-title').value = n.title;
  document.getElementById('nt-body').value = n.body;
  document.getElementById('nt-tag').value = n.tag || '';
  updChars(); document.getElementById('nt-body').focus();
}
function closeEditor() { saveNote(true); editId = null; document.getElementById('notes-lv').classList.remove('hide'); document.getElementById('note-editor').classList.remove('on'); renderNotes(); }
function saveNote(silent = false) { if (!editId) return; const n = notes.find(n => n.id === editId); if (!n) return; n.title = document.getElementById('nt-title').value.trim() || 'Untitled'; n.body = document.getElementById('nt-body').value; n.tag = document.getElementById('nt-tag').value.trim(); n.updatedAt = Date.now(); saveNotesSt(); if (!silent) { const btn = document.getElementById('nt-save-btn'); btn.textContent = 'SAVED ✓'; btn.classList.add('saved'); setTimeout(() => { btn.textContent = 'SAVE'; btn.classList.remove('saved'); }, 2000); showToast('// Note saved'); } }
function togglePin(id) { const n = notes.find(n => n.id === id); if (n) { n.pinned = !n.pinned; saveNotesSt(); renderNotes(); } }
function delNote(id) { notes = notes.filter(n => n.id !== id); saveNotesSt(); renderNotes(); }
function updChars() { document.getElementById('nt-chars').textContent = `${(document.getElementById('nt-body').value || '').length} chars`; }
document.getElementById('nt-body').addEventListener('input', () => { updChars(); clearTimeout(saveTimer); saveTimer = setTimeout(() => saveNote(true), 1500); });
document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); if (editId) saveNote(); } });
function timeAgo(ts) { const d = Date.now() - ts, m = Math.floor(d / 60000), h = Math.floor(d / 3600000), dy = Math.floor(d / 86400000); if (dy > 0) return `${dy}d ago`; if (h > 0) return `${h}h ago`; if (m > 0) return `${m}m ago`; return 'just now'; }
(function () { const old = localStorage.getItem('devcore-notes'); if (old && old.trim() && !notes.length) { notes.push({ id: Date.now(), title: 'Imported Note', body: old, tag: '', pinned: false, createdAt: Date.now(), updatedAt: Date.now() }); saveNotesSt(); } })();

/* ═══════════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════════ */
function showToast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3000); }

/* ═══════════════════════════════════════════════════════
   DRAG (browser only) — RESIZE DIHAPUS agar lebar tidak berubah
═══════════════════════════════════════════════════════ */
(function () {
  const handle = document.getElementById('resize-handle');
  // FIX: Sembunyikan resize handle di browser agar user tidak bisa mengubah lebar
  handle.style.display = 'none';

  if (TAURI) return;

  // Posisi widget di browser
  const widget = document.getElementById('widget');
  widget.style.position = 'fixed';
  widget.style.left = '16px';
  widget.style.top = '16px';
  // FIX: Tidak lagi membaca dc-w dari localStorage — lebar selalu 376px
  widget.style.width = WIDGET_W + 'px';

  // Drag titlebar
  const tb = document.getElementById('titlebar');
  let drag = false, sx, sy, il, it;
  tb.addEventListener('mousedown', e => {
    if (e.target.closest('#dots-btn') || e.target.closest('#theme-picker') || e.target.closest('.header-right')) return;
    drag = true;
    const r = widget.getBoundingClientRect();
    sx = e.clientX; sy = e.clientY; il = r.left; it = r.top;
    document.body.style.cursor = 'grabbing';
  });
  document.addEventListener('mousemove', e => {
    if (!drag) return;
    widget.style.left = (il + e.clientX - sx) + 'px';
    widget.style.top = (it + e.clientY - sy) + 'px';
  });
  document.addEventListener('mouseup', () => { drag = false; document.body.style.cursor = ''; });
})();

/* ═══════════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════════ */
(function init() {
  // Apply saved theme
  if (currentTheme && currentTheme !== 'default')
    document.documentElement.setAttribute('data-theme', currentTheme);
  buildThemePicker();

  // Sync AOT button state
  syncAOTBtn && syncAOTBtn();
  setAlwaysOnTop && setAlwaysOnTop(typeof aotEnabled !== 'undefined' ? aotEnabled : false);

  // Restore size — ini juga akan enforce lebar 376px lewat applySize
  syncSizeBtns();
  applySize(currentSize);
})();
