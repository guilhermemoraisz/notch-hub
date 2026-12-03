/* global notch */
'use strict';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ---------- Icons (Feather-style paths) ----------

const ICONS = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  pin: '<line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/>',
  power: '<path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/>',
  volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  'volume-low': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  mute: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  next: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>',
  prev: '<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  reset: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
  'chev-left': '<polyline points="15 18 9 12 15 6"/>',
  'chev-right': '<polyline points="9 18 15 12 9 6"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/>',
  search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  mouse: '<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
  keyboard: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>',
  headset: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  bluetooth: '<path d="m7 7 10 10-5 5V2l5 5L7 17"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  'map-pin': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  video: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
};

const svg = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] ?? ''}</svg>`;

function hydrateIcons(root = document) {
  for (const node of $$('i[data-icon]', root)) node.innerHTML = svg(node.dataset.icon);
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function iconButton(icon, title, className = 'icon-btn sm') {
  const btn = el('button', className);
  btn.type = 'button';
  btn.title = title;
  btn.innerHTML = svg(icon);
  return btn;
}

// ---------- State ----------

const state = {
  config: null,
  pinned: false,
  expanded: false,
  page: 'home',
};

// ---------- Notch open/close ----------

const notchEl = $('#notch');

notchEl.addEventListener('mouseenter', () => {
  // Main uses this to make only the visible alert shape catch the mouse.
  notch.alertHover(true);
  if (alertState) {
    notchEl.classList.add('hover');
    notchEl.classList.remove('pulse');
    return;
  }
  if (!state.expanded) notch.hover();
});
notchEl.addEventListener('mouseleave', () => {
  notch.alertHover(false);
  notchEl.classList.remove('hover');
});
$('#pill').addEventListener('click', () => notch.hover());

notch.onState((s) => {
  state.expanded = s === 'expanded';
  // 'hidden' = closing to invisible (outside the desktop): fade out, no pill.
  notchEl.classList.toggle('vanish', s === 'hidden');
  notchEl.classList.toggle('collapsed', s === 'collapsed');
  // Wait for the open animation so the re-render does not drop frames.
  if (state.expanded) setTimeout(refreshCalendarIfStale, 320);
  else collapseExpandedEvent();
});

// ---------- Calendar alerts ----------
// The notch grows into a wide pill (notification) or a card (event start). Hover reveals actions;
// main decides when it is dismissed or replaced. Shapes must fit SIZE.alert / SIZE.countdown in main.js.

const ALERT_SHAPE = ['alerting', 'alert-pill', 'alert-card', 'hover', 'shown', 'timed', 'pulse', 'arriving', 'sliding', 'departing', 'swapping'];
let alertState = null;
let alertTimers = [];
const later = (ms, fn) => alertTimers.push(setTimeout(fn, ms));

const minutesUntil = (iso) => Math.ceil((Date.parse(iso) - Date.now()) / 60_000);
const minutesSince = (iso) => Math.floor((Date.now() - Date.parse(iso)) / 60_000);
const eventRange = (ev) => `${fmtTime(new Date(ev.start))} – ${fmtTime(new Date(ev.end))}`;

/** Labels that age while the alert waits for the user (refreshed with the clock). */
function alertLabels(ev) {
  const since = minutesSince(ev.start);
  if (since >= 0) {
    const ago = since < 1 ? 'agora' : `há ${since} min`;
    return { chip: since < 1 ? 'começou' : `começou ${ago}`, lead: since < 1 ? 'Começou agora' : `Começou ${ago}`, count: ago };
  }
  const m = minutesUntil(ev.start);
  return { chip: `em ${m} min`, lead: `Em ${m} min`, count: `${m} min` };
}

function renderAlertLabels() {
  if (!alertState) return;
  const labels = alertLabels(alertState.event);
  for (const node of $$('[data-label]', $('#alert'))) node.textContent = labels[node.dataset.label];
}

function labelNode(tag, className, key) {
  const node = el(tag, className);
  node.dataset.label = key;
  return node;
}

function openFromAlert(url) {
  notch.openSite(withAccount(url));
  notch.alertDismiss();
}

function alertActions(ev) {
  const row = el('div', 'alert-acts');
  const add = (label, primary, run) => {
    const btn = el('button', primary ? 'pri' : '', label);
    btn.type = 'button';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      run();
    });
    row.append(btn);
  };
  if (ev.kind === 'start' && ev.meet) add('Entrar no Meet', true, () => openFromAlert(ev.meet));
  if (ev.link) add('Abrir evento', !(ev.kind === 'start' && ev.meet), () => openFromAlert(ev.link));
  if (ev.kind === 'reminder') add('Adiar 5 min', false, () => notch.alertSnooze(ev.id));
  return row;
}

function buildAlert({ kind, event: ev }) {
  let head;
  if (kind === 'start') {
    head = el('div', 'alert-card-body');
    const main = el('div', 'alert-main');
    const lead = el('small');
    lead.append(labelNode('span', '', 'lead'), ` · ${eventRange(ev)}`);
    main.append(lead, el('b', '', ev.title));
    if (ev.meet) main.append(el('small', '', 'Google Meet'));
    head.append(el('span', 'alert-bar'), main, labelNode('span', 'alert-count', 'count'));
  } else {
    head = el('div', 'alert-row-body');
    head.append(el('span', 'alert-dot'), el('b', '', ev.title), el('span', 'muted alert-time', fmtTime(new Date(ev.start))), labelNode('span', 'alert-chip', 'chip'));
  }
  $('#alert').replaceChildren(head, alertActions(ev));
  renderAlertLabels();
}

function restartClass(name) {
  notchEl.classList.remove(name);
  void notchEl.offsetWidth; // restart the animation
  notchEl.classList.add(name);
}

function restartTimerBar(ms) {
  notchEl.classList.remove('timed');
  if (!ms) return;
  notchEl.style.setProperty('--alert-timer', `${ms}ms`);
  restartClass('timed');
}

function showAlertUi(a) {
  const replacing = Boolean(alertState);
  alertState = a;
  const apply = () => {
    notchEl.style.setProperty('--alert-ev', a.event.color);
    buildAlert(a);
    notchEl.classList.remove('arriving', 'sliding', 'departing', 'alert-exit', 'alert-pill', 'alert-card', 'swapping');
    notchEl.classList.add('alerting', a.kind === 'start' ? 'alert-card' : 'alert-pill');
    restartTimerBar(a.timerMs);
    if (a.pulse) restartClass('pulse');
    if (!replacing) later(520, () => notchEl.classList.add('shown'));
  };
  if (replacing) {
    // A newer alert takes the place of the current one: fade the content, swap, fade back in.
    notchEl.classList.add('swapping');
    return later(120, apply);
  }
  if (!a.arrive) return apply();
  // Hidden before: start above the screen, slide down as a pill, then grow.
  notchEl.classList.add('arriving');
  later(60, () => {
    notchEl.classList.replace('arriving', 'sliding');
    later(240, apply);
  });
}

function hideAlertUi({ countdown = null, hide = false } = {}) {
  if (!alertState) return setCountdown(countdown);
  alertState = null;
  if (hide) {
    // Back to hidden: slide up as is, then reset out of sight (main conceals the window first).
    notchEl.classList.add('departing');
    later(340, () => {
      notchEl.classList.add('instant');
      notchEl.classList.remove(...ALERT_SHAPE);
      setCountdown(countdown);
      void notchEl.offsetWidth;
      notchEl.classList.remove('instant');
    });
    return;
  }
  // Same frame: the alert shape morphs straight into the countdown pill (or the plain pill).
  setCountdown(countdown);
  notchEl.classList.add('alert-exit');
  notchEl.classList.remove(...ALERT_SHAPE);
  later(600, () => notchEl.classList.remove('alert-exit'));
}

notch.onAlert((a, info) => {
  alertTimers.forEach(clearTimeout);
  alertTimers = [];
  if (a) showAlertUi(a);
  else hideAlertUi(info);
});
notch.onCountdown((c) => setCountdown(c));
notchEl.addEventListener('animationend', (e) => {
  if (e.animationName === 'alert-pulse') notchEl.classList.remove('pulse');
});
$('#alert').addEventListener('click', () => alertState && notch.alertOpen());

// After an alert, the pill shows how long until the event (or when it ends).
let countdownState = null;

function setCountdown(c) {
  countdownState = c;
  notchEl.classList.toggle('countdown', Boolean(c));
  if (!c) return;
  $('#pill-countdown .alert-dot').style.setProperty('--alert-ev', c.color);
  $('#pill-cd-title').textContent = c.title;
  renderCountdown();
}

function renderCountdown() {
  const c = countdownState;
  if (!c) return;
  const m = minutesUntil(c.start);
  $('#pill-cd-when').textContent = c.kind === 'start' ? `termina ${fmtTime(new Date(c.end))}` : m <= 0 ? 'agora' : `em ${m} min`;
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Esc closes the shortcut dialog first, then the notch.
    if (!$('#sc-modal').hidden) {
      closeShortcutModal();
      return;
    }
    document.activeElement?.blur();
    notch.collapse();
  }
});

$('#btn-pin').addEventListener('click', async () => {
  state.pinned = await notch.setPinned(!state.pinned);
  $('#btn-pin').classList.toggle('active', state.pinned);
  $('#btn-pin').title = state.pinned ? 'Desafixar' : 'Fixar aberto';
});

$('#btn-quit').addEventListener('click', () => notch.quit());

// ---------- Navigation ----------

function showPage(page) {
  state.page = page;
  for (const b of $$('.nav-item')) b.classList.toggle('active', b.dataset.page === page);
  for (const p of $$('.page')) p.classList.toggle('active', p.id === `page-${page}`);
  if (page === 'pc') refreshPc();
  if (page === 'settings') refreshGoogleStatus();
}

for (const b of $$('.nav-item')) b.addEventListener('click', () => showPage(b.dataset.page));

// ---------- Clock ----------

function tickClock() {
  const now = new Date();
  $('#pill-time').textContent = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'short' });
  $('#brand-date').textContent = date.charAt(0).toUpperCase() + date.slice(1);
  renderCountdown();
  renderAlertLabels();
}

// ---------- Calendar ----------

const HOUR_PX = 44;
const MIN_EVENT_MIN = 22; // short events still get room for their title
const EXPAND_ANIM_MS = 260;
let hoverExpandTimer = null;
let expandedClean = null;

const eventHoverMs = () => Math.round((state.config?.eventHoverSeconds ?? 1) * 1000);

function collapseExpandedEvent(immediate = false) {
  clearTimeout(hoverExpandTimer);
  hoverExpandTimer = null;
  const clean = expandedClean;
  expandedClean = null;
  clean?.(immediate);
}

/** Shifts grid hour lines, events and now-line below `baseTop` to make room for `delta` px. */
function shiftGridBelow(baseTop, baseHeight, delta) {
  const grid = $('#cal-grid');
  grid.style.height = `${24 * HOUR_PX + delta}px`;
  const cutY = baseTop + baseHeight;
  const shiftLine = (node, y) => {
    if (delta <= 0 || y <= baseTop + 1) {
      node.style.transform = '';
    } else if (y < cutY - 1) {
      // Hour/now lines inside a multi-hour event scale proportionally with it.
      node.style.transform = `translateY(${delta * ((y - baseTop) / baseHeight)}px)`;
    } else {
      node.style.transform = `translateY(${delta}px)`;
    }
  };
  for (const row of $$('.cal-hour', grid)) shiftLine(row, parseFloat(row.style.top));
  for (const ev of $$('.cal-event', grid)) {
    if (!ev.classList.contains('expanded')) {
      const y = parseFloat(ev.style.top);
      ev.style.transform = delta > 0 && y >= cutY - 1 ? `translateY(${delta}px)` : '';
    }
  }
  const now = $('#cal-now');
  if (now && !now.hidden) shiftLine(now, parseFloat(now.style.top));
}

function fmtMinutes(m) {
  if (m === 0) return 'na hora';
  if (m < 60) return `${m} min`;
  if (m % 1440 === 0) return m === 1440 ? '1 dia' : `${m / 1440} dias`;
  if (m % 60 === 0) return `${m / 60}h`;
  return `${Math.floor(m / 60)}h ${m % 60}min`;
}

function fmtReminders(reminders) {
  const list = reminders ?? [];
  if (!list.length) return 'Sem alertas';
  if (list.length === 1) {
    return list[0] === 0 ? '1 alerta · na hora' : `1 alerta · ${fmtMinutes(list[0])} antes`;
  }
  return `${list.length} alertas · ${list.map(fmtMinutes).join(', ')}`;
}

function metaRow(icon, text, extra) {
  const row = el('div', 'cal-ev-meta-row');
  const ic = el('span', 'cal-ev-ic');
  ic.innerHTML = svg(icon);
  row.append(ic, el('span', 'cal-ev-meta-text', text));
  if (extra) row.append(extra);
  return row;
}

function buildEventDetails(ev) {
  const box = el('div', 'cal-ev-details');
  const meta = el('div', 'cal-ev-meta');
  meta.append(metaRow('bell', fmtReminders(ev.reminders)));
  if (ev.location) meta.append(metaRow('map-pin', ev.location));
  if (ev.meet) {
    const join = el('button', 'cal-ev-meet', 'Entrar');
    join.type = 'button';
    join.addEventListener('click', (e) => {
      e.stopPropagation();
      collapseExpandedEvent();
      openEvent(ev.meet);
    });
    meta.append(metaRow('video', 'Google Meet', join));
  }
  box.append(meta);
  if (ev.description) box.append(el('div', 'cal-ev-desc', ev.description));
  else box.append(el('div', 'cal-ev-desc empty', 'Sem descrição'));
  return box;
}
const cal = {
  day: startOfDay(new Date()),
  events: [],
  loadedDay: null,
  scrolledDay: null,
  email: null,
  // Each load takes a number; only the latest one may render, so a newer request is never dropped.
  seq: 0,
};

function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function addDays(d, n) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

const sameDay = (a, b) => a.getTime() === b.getTime();
const fmtTime = (d) => d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

function buildGrid() {
  const grid = $('#cal-grid');
  grid.style.height = `${24 * HOUR_PX}px`;
  for (let h = 0; h < 24; h++) {
    const row = el('div', 'cal-hour');
    row.style.top = `${h * HOUR_PX}px`;
    row.append(el('span', '', h === 0 ? '' : `${String(h).padStart(2, '0')}:00`));
    grid.append(row);
  }
  const now = el('div', 'cal-now');
  now.id = 'cal-now';
  grid.append(now);
}

/** Side-by-side columns for overlapping events (like Google's day view). */
function layoutEvents(events) {
  const sorted = [...events].sort((a, b) => a.s - b.s || b.e - a.e);
  const out = [];
  let group = [];
  let groupEnd = -1;
  const flush = () => {
    const columns = [];
    for (const ev of group) {
      let col = columns.findIndex((end) => end <= ev.s);
      if (col === -1) col = columns.push(0) - 1;
      columns[col] = ev.e;
      ev.col = col;
    }
    for (const ev of group) ev.cols = columns.length;
    out.push(...group);
    group = [];
    groupEnd = -1;
  };
  for (const ev of sorted) {
    if (group.length && ev.s >= groupEnd) flush();
    group.push(ev);
    groupEnd = Math.max(groupEnd, ev.e);
  }
  if (group.length) flush();
  return out;
}

/** Google picks the browser's default account; authuser forces the connected one. */
function withAccount(url) {
  const u = new URL(url);
  if (cal.email) u.searchParams.set('authuser', cal.email);
  return u.href;
}

function openEvent(link) {
  if (!link) return;
  notch.collapse();
  notch.openSite(withAccount(link));
}

function renderEvents() {
  collapseExpandedEvent(true);
  const grid = $('#cal-grid');
  grid.style.height = `${24 * HOUR_PX}px`;
  for (const node of $$('.cal-event', grid)) node.remove();

  const dayStart = cal.day.getTime();
  const dayEnd = addDays(cal.day, 1).getTime();
  const allDay = [];
  const timed = [];

  for (const ev of cal.events) {
    if (ev.allDay) {
      allDay.push(ev);
      continue;
    }
    const start = new Date(ev.start).getTime();
    const end = new Date(ev.end).getTime();
    const s = Math.max(0, (start - dayStart) / 60_000);
    const e = Math.min(1440, (end - dayStart) / 60_000);
    if (end <= dayStart || start >= dayEnd) continue;
    timed.push({ ...ev, s, e: Math.max(e, s + MIN_EVENT_MIN) });
  }

  for (const ev of layoutEvents(timed)) {
    const block = el('div', 'cal-event');
    block.setAttribute('role', 'button');
    block.tabIndex = 0;
    const baseTop = (ev.s / 60) * HOUR_PX;
    const baseHeightNum = ((ev.e - ev.s) / 60) * HOUR_PX - 2;
    const baseHeight = `${baseHeightNum}px`;
    const baseLeft = `calc(56px + (100% - 62px) * ${ev.col / ev.cols})`;
    const baseWidth = `calc((100% - 62px) / ${ev.cols} - 3px)`;
    block.style.top = `${baseTop}px`;
    block.style.height = baseHeight;
    block.style.left = baseLeft;
    block.style.width = baseWidth;
    block.style.setProperty('--ev', ev.color);
    const start = new Date(ev.start);
    const end = new Date(ev.end);
    block.append(el('b', '', ev.title), el('span', 'cal-ev-time', `${fmtTime(start)} – ${fmtTime(end)}`));
    if (ev.e - ev.s < 45) block.classList.add('short');

    let details = null;
    let cleanupTimer = null;
    const expand = () => {
      collapseExpandedEvent(true);
      clearTimeout(cleanupTimer);
      block.classList.remove('hovering');
      details = buildEventDetails(ev);
      block.append(details);

      // Measure target height with expanded layout before animating from baseHeight.
      block.classList.add('expanded', 'measuring');
      if (ev.cols > 1) {
        block.style.left = '56px';
        block.style.width = 'calc(100% - 65px)';
      }
      block.style.height = 'auto';
      const targetHeight = Math.max(baseHeightNum, block.offsetHeight);
      block.style.height = baseHeight;
      block.classList.remove('measuring');
      void block.offsetHeight;

      const delta = Math.max(0, targetHeight - baseHeightNum);
      block.style.height = `${targetHeight}px`;
      shiftGridBelow(baseTop, baseHeightNum, delta);

      expandedClean = (immediate) => {
        clearTimeout(cleanupTimer);
        block.classList.remove('expanded', 'hovering');
        block.style.height = baseHeight;
        block.style.left = baseLeft;
        block.style.width = baseWidth;
        shiftGridBelow(0, 0, 0);
        const node = details;
        details = null;
        if (immediate) node?.remove();
        else cleanupTimer = setTimeout(() => node?.remove(), EXPAND_ANIM_MS);
      };
    };

    block.addEventListener('mouseenter', () => {
      if (block.classList.contains('expanded')) return;
      clearTimeout(hoverExpandTimer);
      block.classList.add('hovering');
      hoverExpandTimer = setTimeout(expand, eventHoverMs());
    });
    block.addEventListener('mouseleave', () => {
      clearTimeout(hoverExpandTimer);
      hoverExpandTimer = null;
      block.classList.remove('hovering');
      if (block.classList.contains('expanded')) collapseExpandedEvent();
    });
    block.addEventListener('click', () => {
      if (window.getSelection()?.toString()) return;
      collapseExpandedEvent(true);
      openEvent(ev.link);
    });
    block.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        collapseExpandedEvent(true);
        openEvent(ev.link);
      }
    });
    grid.append(block);
  }

  const strip = $('#cal-allday');
  strip.hidden = allDay.length === 0;
  strip.replaceChildren(
    ...allDay.map((ev) => {
      const chip = el('button', 'cal-chip', ev.title);
      chip.type = 'button';
      chip.style.setProperty('--ev', ev.color);

      let pop = null;
      let closeTimer = null;
      const scheduleClose = () => {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => collapseExpandedEvent(), 120);
      };
      const expandChip = () => {
        collapseExpandedEvent();
        chip.classList.remove('hovering');
        const card = $('.cal-card');
        const cardRect = card.getBoundingClientRect();
        const chipRect = chip.getBoundingClientRect();
        pop = el('div', 'cal-popover');
        pop.setAttribute('role', 'button');
        pop.tabIndex = 0;
        pop.style.setProperty('--ev', ev.color);
        pop.append(el('b', '', ev.title), el('span', 'cal-ev-time', 'Dia inteiro'), buildEventDetails(ev));
        pop.style.top = `${chipRect.bottom - cardRect.top + 4}px`;
        pop.style.left = `${Math.max(12, Math.min(chipRect.left - cardRect.left, cardRect.width - 332))}px`;
        pop.addEventListener('mouseenter', () => clearTimeout(closeTimer));
        pop.addEventListener('mouseleave', scheduleClose);
        pop.addEventListener('click', () => {
          if (window.getSelection()?.toString()) return;
          collapseExpandedEvent();
          openEvent(ev.link);
        });
        card.append(pop);
        expandedClean = () => {
          clearTimeout(closeTimer);
          chip.classList.remove('hovering');
          pop?.remove();
          pop = null;
        };
      };

      chip.addEventListener('mouseenter', () => {
        clearTimeout(closeTimer);
        if (pop) return;
        clearTimeout(hoverExpandTimer);
        chip.classList.add('hovering');
        hoverExpandTimer = setTimeout(expandChip, eventHoverMs());
      });
      chip.addEventListener('mouseleave', () => {
        clearTimeout(hoverExpandTimer);
        hoverExpandTimer = null;
        chip.classList.remove('hovering');
        if (pop) scheduleClose();
      });
      chip.addEventListener('click', () => {
        collapseExpandedEvent();
        openEvent(ev.link);
      });
      return chip;
    }),
  );
}

function renderNowLine() {
  const line = $('#cal-now');
  const today = startOfDay(new Date());
  line.hidden = !sameDay(cal.day, today);
  const now = new Date();
  line.style.top = `${((now.getHours() * 60 + now.getMinutes()) / 60) * HOUR_PX}px`;
}

/** Scrolls once per day shown: to now (today), first event, or 8h. */
function autoScroll() {
  if (cal.scrolledDay && sameDay(cal.scrolledDay, cal.day)) return;
  cal.scrolledDay = cal.day;
  const body = $('#cal-body');
  const today = startOfDay(new Date());
  let minutes = 8 * 60;
  if (sameDay(cal.day, today)) {
    const now = new Date();
    minutes = now.getHours() * 60 + now.getMinutes() - 90;
  } else {
    const first = cal.events.filter((e) => !e.allDay).map((e) => new Date(e.start)).sort((a, b) => a - b)[0];
    if (first && first >= cal.day) minutes = first.getHours() * 60 + first.getMinutes() - 30;
  }
  body.scrollTop = Math.max(0, (minutes / 60) * HOUR_PX);
}

function renderCalHeader() {
  const label = cal.day.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
  $('#cal-date').textContent = label.charAt(0).toUpperCase() + label.slice(1);
  $('#cal-today').disabled = sameDay(cal.day, startOfDay(new Date()));
}

function showOverlay(content) {
  const overlay = $('#cal-overlay');
  if (!content) {
    overlay.hidden = true;
    return;
  }
  overlay.replaceChildren(...content);
  overlay.hidden = false;
}

function overlayMessage(title, text, button) {
  const icon = el('div', 'cal-overlay-icon');
  icon.innerHTML = svg('calendar');
  const nodes = [icon, el('b', '', title)];
  if (text) nodes.push(el('p', '', text));
  if (button) nodes.push(button);
  return nodes;
}

function connectButton(label = 'Conectar Google Agenda') {
  const btn = el('button', 'pill-btn accent', label);
  btn.type = 'button';
  btn.addEventListener('click', connectGoogle);
  return btn;
}

const localDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Events of `day` from the main poller's snapshot, or null if the snapshot does not cover it. */
function eventsFromSnapshot(snap, day) {
  if (!snap?.from || Date.parse(snap.from) > day.getTime() || Date.parse(snap.to) < addDays(day, 1).getTime()) return null;
  const start = day.getTime();
  const end = addDays(day, 1).getTime();
  const date = localDate(day);
  // All-day dates are plain 'YYYY-MM-DD' (end exclusive); Date.parse would read them as UTC.
  return snap.events.filter((ev) =>
    ev.allDay ? ev.start <= date && date < ev.end : Date.parse(ev.start) < end && Date.parse(ev.end) > start,
  );
}

function applyEvents(day, events, { scroll }) {
  showOverlay(null);
  const changed = JSON.stringify(events) !== JSON.stringify(cal.events) || !cal.loadedDay || !sameDay(cal.loadedDay, day);
  cal.events = events;
  cal.loadedDay = day;
  if (changed) renderEvents();
  if (scroll) autoScroll();
}

// The main poller pushes every fetch: the open panel follows Google without its own timer.
notch.calendar.onUpdated((snap) => {
  if (snap.error || snap.code) return; // explicit loads report errors; pushes keep the last good view
  const events = eventsFromSnapshot(snap, cal.day);
  if (events) applyEvents(cal.day, events, { scroll: false });
});

async function loadCalendar({ force = false } = {}) {
  const seq = ++cal.seq;
  const status = await notch.google.status();
  if (seq !== cal.seq) return;
  $('#cal-refresh').classList.remove('spin'); // an older load may have left it on
  cal.email = status.email;
  if (!status.configured) {
    showOverlay(
      overlayMessage(
        'Agenda não configurada',
        status.error ??
          'Crie um OAuth client "App para computador" no Google Cloud e salve o JSON como google-client.json na pasta do app.',
      ),
    );
    return;
  }
  if (status.loggingIn) {
    showWaitingOverlay();
    return;
  }
  if (!status.connected) {
    showOverlay(overlayMessage('Conecte sua agenda', 'Faça login com o Google para ver seus eventos aqui.', connectButton()));
    return;
  }

  const day = cal.day;
  $('#cal-refresh').classList.add('spin');
  try {
    let res = null;
    if (sameDay(day, startOfDay(new Date()))) {
      const snap = await notch.calendar.today(force);
      const events = snap && !snap.error && !snap.code ? eventsFromSnapshot(snap, day) : null;
      if (events) res = { events };
      else if (snap?.error || snap?.code) res = { error: snap.error, code: snap.code };
    }
    res ??= await notch.google.events(day.toISOString(), addDays(day, 1).toISOString());
    if (seq !== cal.seq) return; // a newer load (other day, refresh) owns the view
    if (res.error || res.code) {
      showOverlay(
        res.code === 'NOT_CONNECTED'
          ? overlayMessage('Sessão expirada', 'Conecte de novo para continuar vendo a agenda.', connectButton('Reconectar'))
          : overlayMessage('Não consegui carregar a agenda', res.error),
      );
      return;
    }
    applyEvents(day, res.events, { scroll: true });
  } finally {
    if (seq === cal.seq) $('#cal-refresh').classList.remove('spin');
  }
}

function refreshCalendarIfStale() {
  // Day rolled over while the app was open: follow "today".
  const today = startOfDay(new Date());
  if (cal.loadedDay && sameDay(cal.loadedDay, addDays(today, -1)) && sameDay(cal.day, cal.loadedDay)) setDay(today);
  else loadCalendar();
}

function setDay(day) {
  cal.day = startOfDay(day);
  cal.events = [];
  renderCalHeader();
  renderEvents();
  renderNowLine();
  loadCalendar({ force: true });
}

$('#cal-today').addEventListener('click', () => setDay(new Date()));
$('#cal-prev').addEventListener('click', () => setDay(addDays(cal.day, -1)));
$('#cal-next').addEventListener('click', () => setDay(addDays(cal.day, 1)));
$('#cal-refresh').addEventListener('click', () => loadCalendar({ force: true }));
$('#cal-open').addEventListener('click', () => {
  const d = cal.day;
  notch.collapse();
  notch.openSite(withAccount(`https://calendar.google.com/calendar/r/day/${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`));
});

// Cancel covers Google error pages, which never redirect back to the app.
function showWaitingOverlay() {
  const cancel = el('button', 'pill-btn', 'Cancelar');
  cancel.type = 'button';
  cancel.addEventListener('click', () => notch.google.cancel());
  showOverlay(overlayMessage('Aguardando login…', 'Conclua o login no navegador que abriu.', cancel));
}

async function connectGoogle() {
  // The notch is not pinned here: login happens in the browser and the user
  // must be free to leave; reopening the notch keeps showing this state.
  showWaitingOverlay();
  try {
    await notch.google.login();
  } catch (err) {
    showOverlay(overlayMessage('Login não concluído', err.message.replace(/^Error invoking remote method '[^']+': (Error: )?/, ''), connectButton('Tentar de novo')));
    return;
  } finally {
    refreshGoogleStatus();
  }
  loadCalendar({ force: true });
}

// ---------- Media ----------

const APP_NAMES = [
  ['spotify', 'Spotify'], ['chrome', 'Chrome'], ['msedge', 'Edge'], ['firefox', 'Firefox'],
  ['opera', 'Opera'], ['brave', 'Brave'], ['vlc', 'VLC'], ['discord', 'Discord'], ['zune', 'Media Player'],
];

function appName(aumid) {
  const id = String(aumid ?? '').toLowerCase();
  const known = APP_NAMES.find(([k]) => id.includes(k));
  return known ? known[1] : String(aumid).split('!').pop().replace(/\.exe$/i, '');
}

function mediaButton(icon, title, cmd, key, enabled, className = 'icon-btn sm') {
  const btn = iconButton(icon, title, className);
  btn.disabled = !enabled;
  btn.addEventListener('click', async (e) => {
    e.stopPropagation(); // the card itself has its own click (focus player)
    btn.disabled = true;
    try {
      await notch.mediaControl(cmd, key);
    } finally {
      btn.disabled = !enabled;
    }
  });
  return btn;
}

// ---------- Bluetooth batteries ----------

const LOW_BATTERY = 20;

function renderDevices(devices) {
  const box = $('#devices');
  box.replaceChildren(
    ...devices.map((d) => {
      const chip = el('span', d.battery <= LOW_BATTERY ? 'device low' : 'device');
      chip.title = `${d.name} · ${d.battery}%`;
      chip.innerHTML = svg(d.kind === 'other' ? 'bluetooth' : d.kind);
      chip.append(`${d.battery}%`);
      return chip;
    }),
  );
  box.hidden = devices.length === 0;
}

notch.battery.onDevices(renderDevices);

function renderMediaSessions(sessions) {
  $('#pill-dot').classList.toggle('ok', sessions.some((s) => s.status === 'Playing'));

  const list = $('#media-list');
  if (!sessions.length) {
    list.replaceChildren(el('div', 'empty', 'Nada tocando'));
    return;
  }
  // Playing sessions first.
  const sorted = [...sessions].sort((a, b) => (b.status === 'Playing') - (a.status === 'Playing'));
  list.replaceChildren(
    ...sorted.map((s) => {
      const playing = s.status === 'Playing';
      const item = el('div', `media-item${playing ? '' : ' paused'}`);
      item.title = `Abrir no ${appName(s.app)}`;
      item.addEventListener('click', () => {
        notch.collapse();
        notch.mediaControl('focus', s.key);
      });

      const cover = el('div', 'cover');
      if (s.thumb) cover.style.backgroundImage = `url("${s.thumb}")`;
      else cover.innerHTML = svg('music');

      const info = el('div', 'media-info');
      info.append(
        el('div', 'media-title', s.title || 'Sem título'),
        el('div', 'media-sub', s.artist || ''),
        el('div', 'media-app', appName(s.app)),
      );
      const top = el('div', 'media-top');
      top.append(cover, info);

      const ctrls = el('div', 'media-ctrls');
      ctrls.append(
        mediaButton('prev', 'Anterior', 'prev', s.key, s.canPrev),
        mediaButton(playing ? 'pause' : 'play', playing ? 'Pausar' : 'Tocar', 'toggle', s.key, s.canToggle, 'icon-btn play'),
        mediaButton('next', 'Próxima', 'next', s.key, s.canNext),
      );

      item.append(top, ctrls);
      return item;
    }),
  );
}

notch.onMediaSessions(renderMediaSessions);

for (const btn of $$('[data-media]')) {
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    try {
      await notch.media(btn.dataset.media, Number(btn.dataset.times ?? 1));
    } finally {
      btn.disabled = false;
    }
  });
}

// ---------- Shortcuts ----------

const sc = { list: [], installed: null, editing: null, mode: 'installed' };

const cleanError = (err) => String(err?.message ?? err).replace(/^Error invoking remote method '[^']+': (Error: )?/, '');

function shortcutIcon(item, className = 'sc-icon') {
  if (item.icon) {
    const img = el('img', className);
    img.src = item.icon;
    img.alt = '';
    return img;
  }
  return el('span', `${className} letter`, item.name.charAt(0));
}

function renderShortcuts() {
  const tiles = sc.list.map((item) => {
    const tile = el('div', 'card app-tile');
    tile.title = item.target;
    tile.addEventListener('click', () => {
      notch.collapse();
      notch.shortcuts.open(item.id);
    });

    const actionsBox = el('div', 'tile-actions');
    const edit = iconButton('edit', 'Editar');
    edit.addEventListener('click', (e) => {
      e.stopPropagation();
      openShortcutModal(item);
    });
    const del = iconButton('trash', 'Remover');
    del.addEventListener('click', async (e) => {
      e.stopPropagation();
      await notch.shortcuts.remove(item.id);
      await loadShortcuts();
    });
    actionsBox.append(edit, del);

    tile.append(shortcutIcon(item), el('span', 'tile-name', item.name), actionsBox);
    return tile;
  });

  const add = el('button', 'card app-tile add-tile');
  add.type = 'button';
  add.innerHTML = svg('plus');
  add.append(el('span', 'tile-name', 'Adicionar'));
  add.addEventListener('click', () => openShortcutModal());

  $('#apps-grid').replaceChildren(...tiles, add);
}

async function loadShortcuts() {
  sc.list = await notch.shortcuts.list();
  renderShortcuts();
}

// Fired when icons borrowed from installed apps become available.
notch.shortcuts.onChanged(loadShortcuts);

function setTab(tab) {
  sc.mode = tab;
  for (const t of $$('#sc-tabs .tab')) t.classList.toggle('active', t.dataset.tab === tab);
  for (const p of $$('#sc-modal .tab-panel')) {
    const panel = p.dataset.panel;
    p.hidden = !(panel === tab || (panel === 'form' && (tab === 'site' || tab === 'edit')));
  }
  $('#sc-error').hidden = true;
  if (tab === 'installed') {
    loadInstalled();
    setTimeout(() => $('#sc-search').focus(), 30);
  }
  if (tab === 'site') {
    $('#sc-name').value = '';
    $('#sc-target').value = '';
    $('#sc-target').placeholder = 'https://github.com';
    $('#sc-save').textContent = 'Adicionar';
    setTimeout(() => $('#sc-name').focus(), 30);
  }
}

function openShortcutModal(item = null) {
  sc.editing = item;
  $('#sc-modal').hidden = false;
  $('#sc-tabs').hidden = Boolean(item);
  if (item) {
    $('#sc-modal-title').textContent = 'Editar atalho';
    setTab('edit');
    $('#sc-name').value = item.name;
    $('#sc-target').value = item.target;
    $('#sc-save').textContent = 'Salvar';
    setTimeout(() => $('#sc-name').focus(), 30);
  } else {
    $('#sc-modal-title').textContent = 'Novo atalho';
    $('#sc-search').value = '';
    setTab('installed');
  }
}

function closeShortcutModal() {
  $('#sc-modal').hidden = true;
  sc.editing = null;
}

async function addShortcut(input) {
  await notch.shortcuts.add(input);
  closeShortcutModal();
  await loadShortcuts();
}

function renderInstalled() {
  const box = $('#sc-installed');
  if (!sc.installed) {
    box.replaceChildren(el('div', 'empty', 'Carregando apps…'));
    return;
  }
  const q = $('#sc-search').value.trim().toLowerCase();
  const items = sc.installed.filter((a) => a.name.toLowerCase().includes(q)).slice(0, 150);
  if (!items.length) {
    box.replaceChildren(el('div', 'empty', 'Nenhum app encontrado'));
    return;
  }
  iconObserver.disconnect();
  box.replaceChildren(
    ...items.map((a) => {
      const row = el('button', 'installed-row');
      row.type = 'button';
      row.append(shortcutIcon(a, 'row-icon'), el('span', '', a.name), el('span', 'row-add', '+'));
      row.addEventListener('click', () => addShortcut({ name: a.name, target: a.target }));
      if (!a.icon) {
        row.iconTarget = a;
        iconObserver.observe(row);
      }
      return row;
    }),
  );
}

// Icons of installed apps load only when their row scrolls into view.
const iconObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const row = entry.target;
      iconObserver.unobserve(row);
      const app = row.iconTarget;
      notch.shortcuts.icon(app.target).then((icon) => {
        if (!icon) return;
        app.icon = icon; // remembered for later searches
        row.firstChild.replaceWith(shortcutIcon(app, 'row-icon'));
      });
    }
  },
  { root: $('#sc-installed') },
);

async function loadInstalled() {
  renderInstalled();
  if (sc.installed) return;
  sc.installed = await notch.shortcuts.installed();
  renderInstalled();
}

$('#sc-search').addEventListener('input', renderInstalled);
for (const t of $$('#sc-tabs .tab')) t.addEventListener('click', () => setTab(t.dataset.tab));
$('#sc-close').addEventListener('click', closeShortcutModal);
$('#sc-modal').addEventListener('click', (e) => {
  if (e.target.id === 'sc-modal') closeShortcutModal();
});

$('#sc-pick').addEventListener('click', async () => {
  const picked = await notch.shortcuts.pickFile();
  if (!picked) return;
  // Let the user confirm or rename before saving.
  setTab('site');
  $('#sc-name').value = picked.name;
  $('#sc-target').value = picked.target;
});

$('#sc-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const input = { name: $('#sc-name').value, target: $('#sc-target').value };
  try {
    if (sc.editing) {
      await notch.shortcuts.update(sc.editing.id, input);
      closeShortcutModal();
      await loadShortcuts();
    } else {
      await addShortcut(input);
    }
  } catch (err) {
    $('#sc-error').textContent = cleanError(err);
    $('#sc-error').hidden = false;
  }
});

// ---------- PC ----------

const GB = 1024 ** 3;

function formatUptime(sec) {
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  return d ? `${d}d ${h}h` : `${h}h ${m}min`;
}

async function refreshPc() {
  const info = await notch.systemInfo();
  const used = info.memTotal - info.memLivre;
  const ramPct = Math.round((100 * used) / info.memTotal);
  $('#pc-model').textContent = `${info.cpuModel} · ${info.nucleos} threads`;
  $('#pc-cpu').textContent = `${info.cpu}%`;
  $('#pc-cpu-bar').style.width = `${info.cpu}%`;
  $('#pc-ram').textContent = `${(used / GB).toFixed(1)} / ${(info.memTotal / GB).toFixed(0)} GB`;
  $('#pc-ram-bar').style.width = `${ramPct}%`;
  $('#pc-uptime').textContent = formatUptime(info.uptime);
}

// ---------- Settings ----------

const ACCENT_PRESETS = ['#7ed957', '#4cc9f0', '#a78bfa', '#f472b6', '#fb923c', '#facc15', '#f87171', '#e8eaed'];

function applyAccent(color) {
  document.documentElement.style.setProperty('--accent', color);
  for (const s of $$('.swatch[data-color]')) s.classList.toggle('selected', s.dataset.color === color);
  const custom = $('#accent-custom');
  custom.value = color;
  custom.parentElement.classList.toggle('selected', !ACCENT_PRESETS.includes(color));
}

async function saveAccent(color) {
  applyAccent(color);
  await notch.saveSettings({ accentColor: color });
}

function renderSwatches() {
  const custom = $('#swatches .custom');
  for (const color of ACCENT_PRESETS) {
    const s = el('button', 'swatch');
    s.type = 'button';
    s.dataset.color = color;
    s.title = color;
    s.style.background = color;
    s.addEventListener('click', () => saveAccent(color));
    custom.before(s);
  }
  // `input` previews while dragging; `change` saves once the picker closes.
  // The native picker is a separate window: keep the notch open meanwhile.
  const picker = $('#accent-custom');
  const releasePin = () => notch.setPinned(state.pinned);
  picker.addEventListener('click', () => notch.setPinned(true));
  picker.addEventListener('input', (e) => applyAccent(e.target.value));
  picker.addEventListener('change', (e) => {
    saveAccent(e.target.value);
    releasePin();
  });
  picker.addEventListener('blur', releasePin);
}

// ---------- Hotkey recorder ----------

const HOTKEY_HELP = 'Abre e fecha o notch, até sobre jogos em tela cheia';
const MODIFIER_KEYS = new Set(['Control', 'Alt', 'Shift', 'Meta', 'AltGraph']);
const CODE_TO_KEY = {
  Space: 'Space', Enter: 'Enter', Tab: 'Tab', Backspace: 'Backspace', Delete: 'Delete', Insert: 'Insert',
  Home: 'Home', End: 'End', PageUp: 'PageUp', PageDown: 'PageDown',
  ArrowUp: 'Up', ArrowDown: 'Down', ArrowLeft: 'Left', ArrowRight: 'Right',
  Backquote: '`', Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Backslash: '\\',
  Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/',
};

const prettyHotkey = (accel) => accel.replace('Control', 'Ctrl').replace('Super', 'Win').split('+').join(' + ');

/** KeyboardEvent -> Electron accelerator ("Control+Alt+Space"), or null if incomplete. */
function toAccelerator(e) {
  if (MODIFIER_KEYS.has(e.key)) return null;
  let key = CODE_TO_KEY[e.code];
  if (!key && /^Key[A-Z]$/.test(e.code)) key = e.code.slice(3);
  if (!key && /^Digit\d$/.test(e.code)) key = e.code.slice(5);
  if (!key && /^Numpad\d$/.test(e.code)) key = `num${e.code.slice(6)}`;
  if (!key && /^F([1-9]|1\d|2[0-4])$/.test(e.code)) key = e.code;
  // Some input sources (remapping tools, synthetic input) send no e.code.
  if (!key && /^[a-z0-9]$/i.test(e.key)) key = e.key.toUpperCase();
  if (!key && e.key === ' ') key = 'Space';
  if (!key && /^F([1-9]|1\d|2[0-4])$/.test(e.key)) key = e.key;
  if (!key) return null;
  const mods = [e.ctrlKey && 'Control', e.altKey && 'Alt', e.shiftKey && 'Shift', e.metaKey && 'Super'].filter(Boolean);
  // A bare letter would hijack normal typing everywhere; F-keys alone are fine.
  if (!mods.length && !/^F\d+$/.test(key)) return null;
  return [...mods, key].join('+');
}

const hotkeyField = $('#hotkey-field');
let recording = false;

function renderHotkey() {
  hotkeyField.classList.toggle('recording', recording);
  hotkeyField.textContent = recording ? 'Pressione a combinação…' : prettyHotkey(state.config.hotkey);
  $('#hotkey-hint').textContent = prettyHotkey(state.config.hotkey).replace(/ \+ /g, '+');
}

function setHotkeyHelp(text, isError = false) {
  const help = $('#hotkey-help');
  help.textContent = text;
  help.classList.toggle('error-text', isError);
}

async function stopRecording() {
  recording = false;
  window.removeEventListener('keydown', onRecordKey, true);
  await notch.resumeHotkey();
  renderHotkey();
}

// Capture phase: keeps Esc from closing the notch while recording.
async function onRecordKey(e) {
  e.preventDefault();
  e.stopPropagation();
  if (e.key === 'Escape' && !e.ctrlKey && !e.altKey && !e.shiftKey) {
    await stopRecording();
    setHotkeyHelp(HOTKEY_HELP);
    return;
  }
  const accel = toAccelerator(e);
  if (!accel) return; // still holding modifiers only
  window.removeEventListener('keydown', onRecordKey, true);
  recording = false;
  try {
    await notch.saveSettings({ hotkey: accel });
    state.config.hotkey = accel;
    setHotkeyHelp(HOTKEY_HELP);
  } catch (err) {
    await notch.resumeHotkey();
    setHotkeyHelp(cleanError(err), true);
  }
  renderHotkey();
}

hotkeyField.addEventListener('click', async () => {
  if (recording) return;
  recording = true;
  await notch.pauseHotkey();
  setHotkeyHelp('Use Ctrl, Alt, Shift ou Win + uma tecla · Esc cancela');
  window.addEventListener('keydown', onRecordKey, true);
  renderHotkey();
});
hotkeyField.addEventListener('blur', () => recording && stopRecording().then(() => setHotkeyHelp(HOTKEY_HELP)));

function renderStartupToggle(on) {
  $('#toggle-startup').setAttribute('aria-checked', String(on));
}

$('#toggle-startup').addEventListener('click', async () => {
  const btn = $('#toggle-startup');
  const next = btn.getAttribute('aria-checked') !== 'true';
  btn.disabled = true;
  try {
    await notch.saveSettings({ startWithWindows: next });
    renderStartupToggle(next);
  } finally {
    btn.disabled = false;
  }
});

// Calendar alerts settings: toggles, steppers and segmented choices, all keyed by config name.
function renderAlertSettings(alerts) {
  for (const btn of document.querySelectorAll('[data-toggle]')) btn.setAttribute('aria-checked', String(alerts[btn.dataset.toggle]));
  for (const seg of document.querySelectorAll('[data-seg]')) {
    for (const btn of seg.querySelectorAll('button')) btn.setAttribute('aria-pressed', String(btn.dataset.value === alerts[seg.dataset.seg]));
  }
  $('#reminder-seconds').hidden = alerts.reminderDismiss !== 'timer';
  $('#start-seconds').hidden = alerts.startDismiss !== 'timer';
  for (const box of document.querySelectorAll('.stepper[data-key]')) {
    const value = alerts[box.dataset.key];
    box.querySelector('.stepper-value').textContent = value;
    box.querySelector('[data-step="-1"]').disabled = value <= Number(box.dataset.min);
    box.querySelector('[data-step="1"]').disabled = value >= Number(box.dataset.max);
  }
  $('#alert-row-reminder').classList.toggle('off', !alerts.reminderEnabled);
  $('#alert-row-start').classList.toggle('off', !alerts.startEnabled);
}

async function saveAlerts(patch) {
  // Show the change at once, then trust what main saved (it clamps values).
  state.config.alerts = { ...state.config.alerts, ...patch };
  renderAlertSettings(state.config.alerts);
  const saved = await notch.saveSettings({ alerts: patch });
  state.config.alerts = saved.alerts;
  renderAlertSettings(saved.alerts);
}

for (const btn of document.querySelectorAll('[data-toggle]')) {
  btn.addEventListener('click', () => saveAlerts({ [btn.dataset.toggle]: btn.getAttribute('aria-checked') !== 'true' }));
}
for (const seg of document.querySelectorAll('[data-seg]')) {
  seg.addEventListener('click', (e) => {
    const value = e.target.closest('[data-value]')?.dataset.value;
    if (value && value !== state.config.alerts[seg.dataset.seg]) saveAlerts({ [seg.dataset.seg]: value });
  });
}
for (const box of document.querySelectorAll('.stepper[data-key]')) {
  box.addEventListener('click', (e) => {
    const step = Number(e.target.closest('[data-step]')?.dataset.step);
    if (!step) return;
    const { key, min, max } = box.dataset;
    const next = Math.min(Number(max), Math.max(Number(min), state.config.alerts[key] + step));
    if (next !== state.config.alerts[key]) saveAlerts({ [key]: next });
  });
}

function applyEventHover(seconds) {
  const val = Number(seconds ?? 1);
  document.documentElement.style.setProperty('--ev-dwell', `${Math.round(val * 1000)}ms`);
  const box = $('#event-hover-seconds');
  box.querySelector('.stepper-value').textContent = String(val).replace('.', ',');
  box.querySelector('[data-step="-0.5"]').disabled = val <= Number(box.dataset.min);
  box.querySelector('[data-step="0.5"]').disabled = val >= Number(box.dataset.max);
}

$('#event-hover-seconds').addEventListener('click', async (e) => {
  const step = Number(e.target.closest('[data-step]')?.dataset.step);
  if (!step) return;
  const box = $('#event-hover-seconds');
  const current = state.config.eventHoverSeconds ?? 1;
  const next = Math.round(Math.min(Number(box.dataset.max), Math.max(Number(box.dataset.min), current + step)) * 2) / 2;
  if (next === current) return;
  state.config.eventHoverSeconds = next;
  applyEventHover(next);
  const saved = await notch.saveSettings({ eventHoverSeconds: next });
  state.config.eventHoverSeconds = saved.eventHoverSeconds;
  applyEventHover(saved.eventHoverSeconds);
});

async function refreshGoogleStatus() {
  const s = await notch.google.status();
  const text = $('#google-status');
  const btn = $('#google-btn');
  btn.hidden = !s.configured;
  if (!s.configured) text.textContent = s.error ?? 'Falta o arquivo google-client.json na pasta do app';
  else if (s.connected) text.textContent = `Conectado${s.email ? ` como ${s.email}` : ''}`;
  else text.textContent = 'Não conectado';
  btn.textContent = s.connected ? 'Desconectar' : 'Conectar';
  btn.classList.toggle('accent', !s.connected);
  btn.dataset.connected = String(s.connected);
}

$('#google-btn').addEventListener('click', async () => {
  const btn = $('#google-btn');
  btn.disabled = true;
  try {
    if (btn.dataset.connected === 'true') {
      await notch.google.logout();
      cal.events = [];
      cal.loadedDay = null;
      renderEvents();
      loadCalendar({ force: true });
    } else {
      await connectGoogle();
    }
  } finally {
    btn.disabled = false;
    refreshGoogleStatus();
  }
});

// ---------- Boot ----------

async function boot() {
  hydrateIcons();
  buildGrid();

  state.config = await notch.getConfig();
  const { assistantName, userName } = state.config;
  $('#brand-name').textContent = assistantName;
  $('#greeting').textContent = userName ? `Olá, ${userName}!` : 'Olá!';
  renderHotkey();
  loadShortcuts();
  renderSwatches();
  applyAccent(state.config.accentColor);
  renderStartupToggle(state.config.startWithWindows);
  renderAlertSettings(state.config.alerts);
  applyEventHover(state.config.eventHoverSeconds);
  renderMediaSessions(await notch.mediaSessions());
  renderDevices(await notch.battery.devices());

  tickClock();
  setInterval(tickClock, 5000);

  renderCalHeader();
  renderNowLine();
  autoScroll();
  setInterval(renderNowLine, 30_000);
  loadCalendar({ force: true });

  setInterval(() => state.expanded && state.page === 'pc' && refreshPc(), 2000);
}

boot();
