import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import LeafletMap, { KIND_COLOUR } from "../components/LeafletMap";
import { useLang } from "../i18n/useLang";
import { MAP_GROUPS, allPins } from "../lib/pins";
import { usePageTitle } from "../lib/usePageTitle";

const LEGEND = [["temple", "Temples"], ["stay", "Stay"], ["food", "Food"], ["nature", "Nature"], ["museum", "Museums and forts"], ["transport", "Transport"]];

export default function MapPage() {
  const { t } = useLang();
  usePageTitle(t("map"));
  const toast = useToast();
  const [params] = useSearchParams();
  const focus = params.get("focus") || "";

  const all = useMemo(() => allPins(), []);
  const focusPin = all.find((p) => p.id === focus) ?? null;
  const [groups, setGroups] = useState(() => Object.fromEntries(MAP_GROUPS.map((g) => [g.id, true])));
  const [user, setUser] = useState(null);
  const [flyTo, setFlyTo] = useState(focusPin ? { ll: focusPin.ll, zoom: 16 } : null);

  const pins = useMemo(() => all.filter((p) => groups[p.group] || p.id === focus), [all, groups, focus]);
  const fitKey = `${MAP_GROUPS.map((g) => (groups[g.id] ? 1 : 0)).join("")}|${focus}`;

  const locate = () => {
    if (!navigator.geolocation) return toast.error("This browser cannot share your location.");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const ll = [pos.coords.latitude, pos.coords.longitude];
        setUser(ll);
        setFlyTo({ ll, zoom: 13 });
      },
      () => toast.error("Location is blocked or unavailable."),
      { timeout: 10000, maximumAge: 300000 }
    );
  };

  return (
    <div className="tg-map-wrap">
      <LeafletMap pins={pins} user={user} fitKey={fitKey} flyTo={flyTo} openId={focus} label={t("map")} className="tg-map-full" />
      <section className="tg-map-panel" aria-label="Map filters">
        <h1 className="tg-map-title">🗺️ {t("map")}</h1>
        <div className="chips" role="group" aria-label="Layers">
          {MAP_GROUPS.map((g) => (
            <button key={g.id} type="button" className={groups[g.id] ? "chip active" : "chip"} aria-pressed={groups[g.id]} onClick={() => setGroups((x) => ({ ...x, [g.id]: !x[g.id] }))}>{g.icon} {g.label}</button>
          ))}
        </div>
        <ul className="tg-legend" aria-label="Colour key">
          {LEGEND.map(([k, label]) => <li key={k}><span style={{ borderColor: KIND_COLOUR[k] }} /> {label}</li>)}
        </ul>
        <button type="button" className="btn-ghost btn-sm" onClick={locate}>📍 Find me</button>
        <p className="muted small">{t("approx")}</p>
      </section>
    </div>
  );
}
