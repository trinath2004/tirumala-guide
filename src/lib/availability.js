import { useEffect, useState } from "react";

// Room availability is NOT live data from TTD. The owner updates public/availability.json (or hosts the
// same JSON elsewhere and sets VITE_AVAILABILITY_URL). The page shows the numbers with their "as of" time.
const URL = import.meta.env.VITE_AVAILABILITY_URL || `${import.meta.env.BASE_URL}availability.json`;

export function useAvailability() {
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

/** Turns the JSON entry for one group into display values. */
export function describeGroup(entry) {
  const total = num(entry?.total);
  const available = num(entry?.available);
  if (available === null) return { known: false };
  const occupied = total !== null ? Math.max(0, total - available) : null;
  const pctFull = total ? Math.round((occupied / total) * 100) : null;
  let status = "available";
  if (available === 0) status = "full";
  else if (total && available / total < 0.1) status = "few";
  return { known: true, total, available, occupied, pctFull, status };
}

/** Hours since the data was updated, or null when unknown. */
export function ageHours(updated, nowMs) {
  const t = updated ? Date.parse(updated) : NaN;
  return Number.isFinite(t) ? Math.max(0, (nowMs - t) / 3_600_000) : null;
}
