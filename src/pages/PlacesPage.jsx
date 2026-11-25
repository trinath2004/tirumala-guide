import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Chip, MapsLink, Notice, OnMapLink, PageHeader, SaveButton, hlClass } from "../components/ui";
import { CATEGORIES, PLACES, PLACES_NOTE, ZONES } from "../data/places";
import { useLang } from "../i18n/useLang";
import { usePageTitle } from "../lib/usePageTitle";

const ICON = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.icon]));

export default function PlacesPage() {
  const { t } = useLang();
  usePageTitle(t("places"));
  const [params] = useSearchParams();
  const hl = params.get("hl") || "";
  const [zone, setZone] = useState("all");
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return PLACES.filter((p) => (zone === "all" || p.zone === zone) && (cat === "all" || p.cat === cat) && (!needle || `${p.name} ${p.text}`.toLowerCase().includes(needle)));
  }, [zone, cat, q]);

  return (
    <div className="page tg-page">
      <PageHeader kicker="Explore" title={`🏞️ ${t("places")}`} lead="Temples, waterfalls, museums and viewpoints on the hill, in Tirupati and around, with timings, entry fees and maps." />
      <Notice tone="warn">{PLACES_NOTE}</Notice>

      <input className="tg-input" type="search" placeholder="Filter places…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Filter places" />
      <div className="chips" role="group" aria-label="Area">
        <Chip active={zone === "all"} onClick={() => setZone("all")}>All areas</Chip>
        {ZONES.map((z) => <Chip key={z.id} active={zone === z.id} onClick={() => setZone(z.id)}>{z.name}</Chip>)}
      </div>
      <div className="chips" role="group" aria-label="Type">
        <Chip active={cat === "all"} onClick={() => setCat("all")}>All types</Chip>
        {CATEGORIES.map((c) => <Chip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>{c.icon} {c.name}</Chip>)}
      </div>
      <p className="muted small" role="status">{list.length} places</p>

      {ZONES.map((z) => {
        const rows = list.filter((p) => p.zone === z.id);
        if (!rows.length) return null;
        return (
          <section key={z.id} aria-label={z.name}>
            <h2 className="tg-h2">{z.name}</h2>
            <div className="tg-grid wide">
              {rows.map((p) => (
                <article key={p.id} id={p.id} className={`tg-card ${hlClass(hl, p.id)}`}>
                  <h3 className="tg-h3"><span aria-hidden="true">{ICON[p.cat]}</span> {p.name}</h3>
                  <p>{p.text}</p>
                  <dl className="tg-dl">
                    <dt>{t("timings")}</dt><dd>{p.timings}</dd>
                    <dt>{t("entry")}</dt><dd>{p.entry}</dd>
                    <dt>{t("duration")}</dt><dd>{p.time}</dd>
                    <dt>{t("distance")}</dt><dd>{p.km === 0 ? "At the temple" : `About ${p.km} km`}</dd>
                  </dl>
                  <p className="muted small">💡 {p.tips}</p>
                  <div className="tg-actions">
                    <MapsLink query={p.query} />
                    {p.ll && <OnMapLink id={p.id} />}
                    <SaveButton id={p.id} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
      {list.length === 0 && <div className="empty-state"><span aria-hidden="true">🔎</span><p className="muted">{t("searchEmpty")}</p></div>}
    </div>
  );
}
