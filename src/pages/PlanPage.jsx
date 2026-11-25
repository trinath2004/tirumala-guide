import { useMemo } from "react";
import { Link } from "react-router-dom";
import { MapsLink, Notice, OnMapLink, PageHeader } from "../components/ui";
import ShareBar from "../components/ShareBar";
import { PLANS } from "../data/essentials";
import { PLACES } from "../data/places";
import { useLang } from "../i18n/useLang";
import { useStored } from "../lib/useStored";
import { usePageTitle } from "../lib/usePageTitle";
import { mapsRouteUrl } from "../utils/maps";

const NONE = [];
const BY_ID = Object.fromEntries(PLACES.map((p) => [p.id, p]));

export default function PlanPage() {
  const { t } = useLang();
  usePageTitle(t("plan"));
  const [saved, setSaved] = useStored("visit-list", NONE);
  const items = useMemo(() => saved.map((id) => BY_ID[id]).filter(Boolean), [saved]);

  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= saved.length) return;
    const next = [...saved];
    [next[i], next[j]] = [next[j], next[i]];
    setSaved(next);
  };
  const route = mapsRouteUrl(items.map((p) => p.query));
  const text = ["My Tirumala visit list", ...items.map((p, i) => `${i + 1}. ${p.name}`)].join("\n");

  return (
    <div className="page tg-page">
      <PageHeader kicker="Plan your visit" title={`🗓️ ${t("plan")}`} lead="Save places from the Places page into your own list, reorder them, and open the route in Google Maps. Your list stays on this device." />

      <section className="tg-card" aria-label="My visit list">
        <h2 className="tg-h2">⭐ My visit list ({items.length})</h2>
        {items.length === 0 ? (
          <p className="muted">Nothing saved yet. Open <Link to="/places">Places to Visit</Link> and tap “Save to my list”.</p>
        ) : (
          <>
            <ol className="tg-stops">
              {items.map((p, i) => (
                <li key={p.id} className="tg-stop">
                  <div className="tg-stop-body"><strong>{i + 1}. {p.name}</strong><p className="muted small">{p.timings}</p><div className="tg-actions"><MapsLink query={p.query} />{p.ll && <OnMapLink id={p.id} />}</div></div>
                  <div className="tg-stop-tools tg-noprint">
                    <button type="button" className="icon-btn" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move up: ${p.name}`}>↑</button>
                    <button type="button" className="icon-btn" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label={`Move down: ${p.name}`}>↓</button>
                    <button type="button" className="icon-btn" onClick={() => setSaved(saved.filter((x) => x !== p.id))} aria-label={`Remove: ${p.name}`}>×</button>
                  </div>
                </li>
              ))}
            </ol>
            <div className="tg-actions tg-noprint">
              {route && items.length > 1 && <a className="btn btn-sm" href={route} target="_blank" rel="noopener noreferrer">🚗 Route in Google Maps</a>}
              <button type="button" className="btn-ghost btn-sm" onClick={() => window.print()}>🖨️ {t("print")}</button>
              <ShareBar text={text} />
            </div>
          </>
        )}
      </section>

      <section aria-label="Sample plans">
        <h2 className="tg-h2">Sample plans</h2>
        <Notice>These are suggestions only. Darshan waits and crowds change daily, so keep your plan flexible.</Notice>
        <div className="tg-grid wide">
          {PLANS.map((p) => (
            <article key={p.id} className="tg-card">
              <h3 className="tg-h3"><span aria-hidden="true">{p.icon}</span> {p.title}</h3>
              <p className="muted small">{p.who}</p>
              <ol className="tg-steps">
                {p.steps.map((s) => (
                  <li key={s.time + s.text}><strong>{s.time}.</strong> {s.text} {s.place && BY_ID[s.place] && <Link to={`/places?hl=${s.place}`} className="small">Details</Link>}</li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
