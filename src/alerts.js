// Calendar service: the single poller of Google events. Feeds the alerts ('reminder' when a
// Google notification is due, 'start' when an event begins) and pushes snapshots to the panel.
const google = require('./google');

// Open panel polls fast so events created elsewhere show up quickly; closed, only alerts need it.
const FETCH_OPEN_MS = 15 * 1000;
const FETCH_CLOSED_MS = 60 * 1000;
// Bursts of refresh requests (open, close, open) reuse a fetch this recent.
const MIN_GAP_MS = 5 * 1000;
const TICK_MS = 5 * 1000;
const LOOKAHEAD_MS = 24 * 60 * 60 * 1000;
// An alert missed by more than this (sleep, app closed) is dropped, not fired late.
const GRACE_MS = 60 * 1000;

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/**
 * `onOngoing(ev)`: on every tick, the timed event in progress that ends first, if any.
 * `onUpdate(snapshot)`: after every fetch, `{ from, to, events, error, code }` (ISO bounds).
 */
function startAlerts({ onAlert, onOngoing, onUpdate }) {
  let snapshot = { from: null, to: null, events: [], error: null, code: null };
  let fetchedAt = 0;
  let inflight = null;
  let open = false;
  let fetchTimer = null;
  const fired = new Set();

  function schedule() {
    clearTimeout(fetchTimer);
    fetchTimer = setTimeout(() => refresh({ minGap: 0 }), open ? FETCH_OPEN_MS : FETCH_CLOSED_MS);
  }

  async function fetchEvents() {
    if (!google.status().connected) {
      snapshot = { from: null, to: null, events: [], error: null, code: 'NOT_CONNECTED' };
      return;
    }
    const now = Date.now();
    // Whole of today (for the panel) plus the alert lookahead.
    const from = new Date(Math.min(startOfToday(), now - 60 * 60 * 1000)).toISOString();
    const to = new Date(now + LOOKAHEAD_MS).toISOString();
    try {
      const events = await google.listEvents(from, to);
      snapshot = { from, to, events, error: null, code: null };
    } catch (err) {
      // Keep the last good events so alerts still fire through a network blip.
      snapshot = { ...snapshot, error: err.message, code: err.code ?? null };
      console.error('[alerts]', err.message);
    }
  }

  /** Fetches now unless one ran within `minGap` ms; concurrent calls share one fetch. */
  function refresh({ minGap = MIN_GAP_MS } = {}) {
    if (inflight) return inflight;
    if (Date.now() - fetchedAt < minGap) return Promise.resolve(snapshot);
    inflight = fetchEvents().then(() => {
      inflight = null;
      fetchedAt = Date.now();
      schedule();
      tick();
      onUpdate?.(snapshot);
      return snapshot;
    });
    return inflight;
  }

  function tick() {
    const now = Date.now();
    const { events } = snapshot;
    for (const ev of events) {
      if (ev.allDay) continue;
      const start = Date.parse(ev.start);
      const due = [...(ev.reminders ?? []).map((m) => ({ kind: 'reminder', at: start - m * 60 * 1000 })), { kind: 'start', at: start }];
      for (const { kind, at } of due) {
        const key = `${ev.id}|${kind}|${at}`;
        if (now < at || fired.has(key)) continue;
        fired.add(key);
        if (now - at <= GRACE_MS) onAlert(kind, ev);
      }
    }
    const ongoing = events
      .filter((ev) => !ev.allDay && Date.parse(ev.start) <= now && now < Date.parse(ev.end))
      .sort((a, b) => Date.parse(a.end) - Date.parse(b.end))[0];
    if (ongoing) onOngoing?.(ongoing);
  }

  refresh({ minGap: 0 });
  const tickTimer = setInterval(tick, TICK_MS);
  return {
    refresh,
    /** Panel open: poll fast and fetch now. */
    setOpen(next) {
      if (open === next) return;
      open = next;
      if (open) refresh();
      else schedule();
    },
    stop() {
      clearTimeout(fetchTimer);
      clearInterval(tickTimer);
    },
  };
}

module.exports = { startAlerts };
