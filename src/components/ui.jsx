import { Link } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import { useLang } from "../i18n/useLang";
import { useStored } from "../lib/useStored";
import { mapsSearchUrl } from "../utils/maps";

const NONE = [];

export function PageHeader({ kicker, title, lead }) {
  return (
    <header className="tg-head">
      {kicker && <p className="kicker">{kicker}</p>}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}

export function Notice({ tone = "info", children }) {
  return <p className={`tg-notice ${tone}`} role="note">{children}</p>;
}

export function MapsLink({ query, children }) {
  const { t } = useLang();
  return <a className="tg-maps-link" href={mapsSearchUrl(query)} target="_blank" rel="noopener noreferrer">📍 {children ?? t("openInMaps")}</a>;
}

export function OnMapLink({ id }) {
  const { t } = useLang();
  return <Link className="tg-maps-link" to={`/map?focus=${id}`}>🗺️ {t("showOnMap")}</Link>;
}

/** Saves a place id to "My visit list" on this device. */
export function SaveButton({ id }) {
  const { t } = useLang();
  const toast = useToast();
  const [list, setList] = useStored("visit-list", NONE);
  const on = list.includes(id);
  return (
    <button type="button" className={on ? "btn btn-sm" : "btn-ghost btn-sm"} aria-pressed={on} onClick={() => { setList(on ? list.filter((x) => x !== id) : [...list, id]); if (!on) toast.success(t("saved")); }}>
      {on ? `✓ ${t("saved")}` : `➕ ${t("save")}`}
    </button>
  );
}

export function Chip({ active, onClick, children }) {
  return <button type="button" className={active ? "chip active" : "chip"} aria-pressed={active} onClick={onClick}>{children}</button>;
}

export function OfficialLink({ children = "Official TTD portal" }) {
  return <a className="tg-official" href="https://ttdevasthanams.ap.gov.in" target="_blank" rel="noopener noreferrer">{children} ↗</a>;
}

export function CheckNote() {
  const { t } = useLang();
  return <Notice tone="warn">{t("check")} <OfficialLink /></Notice>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const hlClass = (hl, id) => (hl === id ? "tg-hl" : "");
