import { useEffect, useState } from "react";

// Daily crowd figures come from TTD's own daily bulletin (news.tirumala.org), copied into public/daily.json by a
// scheduled job (see .github/workflows/update-daily.yml). They are NOT a live feed: TTD announces a day's total
// the next morning. The page shows each figure with its date.
const URL = import.meta.env.VITE_DAILY_URL || `${import.meta.env.BASE_URL}daily.json`;

export function useDaily() {
  const [state, setState] = useState({ status: "loading", data: null });
  useEffect(() => {
    const ctl = new AbortController();
    const url = `${URL}${URL.includes("?") ? "&" : "?"}t=${Date.now()}`;
    fetch(url, { signal: ctl.signal, cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data) => setState({ status: "ok", data }))
      .catch((e) => e.name !== "AbortError" && setState({ status: "error", data: null }));
    return () => ctl.abort();
  }, []);
  return state;
}

const num = (v) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : null);
export const fmtNum = (n) => (n === null || n === undefined ? "Not updated" : n.toLocaleString("en-IN"));

/** Recorded days with a pilgrim count, oldest first. */
export function recordedDays(history) {
  return (Array.isArray(history) ? history : [])
    .filter((h) => h && h.date && num(h.pilgrims) !== null)
    .sort((a, b) => (a.date < b.date ? -1 : 1));
}

/**
 * Compares the latest full day with the day before it and with the average of up to 7 days before that.
 * Returns { known:false } when there is no recorded day, and never guesses.
 */
export function compareLatest(history) {
  const days = recordedDays(history);
  if (!days.length) return { known: false };
  const latest = days[days.length - 1];
  const prev = days.length > 1 ? days[days.length - 2] : null;
  const recent = days.slice(-8, -1);
  const avg = recent.length ? Math.round(recent.reduce((s, h) => s + h.pilgrims, 0) / recent.length) : null;
  const diff = prev ? latest.pilgrims - prev.pilgrims : null;
  const pct = prev && prev.pilgrims ? Math.round((diff / prev.pilgrims) * 100) : null;
  const trend = diff === null ? "none" : diff > 0 ? "up" : diff < 0 ? "down" : "same";
  return { known: true, latest, prev, diff, pct, trend, avg, avgDays: recent.length, vsAvg: avg === null ? null : latest.pilgrims - avg };
}

/** Sums rooms across the groups that have BOTH numbers. Never guesses the rest. */
export function sumRooms(groups, ids) {
  let total = 0; let available = 0; let counted = 0;
  for (const id of ids) {
    const g = groups?.[id];
    const t = num(g?.total); const a = num(g?.available);
    if (t !== null && a !== null) { total += t; available += Math.min(a, t); counted += 1; }
  }
  return counted ? { total, available, occupied: total - available, counted, of: ids.length } : null;
}
