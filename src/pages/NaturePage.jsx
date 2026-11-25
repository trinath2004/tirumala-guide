import { MapsLink, Notice, OnMapLink, PageHeader } from "../components/ui";
import { NATURE_RULES, PLACES, SANCTUARIES } from "../data/places";
import { useLang } from "../i18n/useLang";
import { usePageTitle } from "../lib/usePageTitle";

export default function NaturePage() {
  const { t } = useLang();
  usePageTitle(t("nature"));
  const waterfalls = PLACES.filter((p) => p.cat === "waterfall" || p.cat === "nature" || p.cat === "wildlife");
  return (
    <div className="page tg-page">
      <PageHeader kicker="Explore" title={`🦌 ${t("nature")}`} lead="The Tirumala hills are part of the Seshachalam forests, a protected area with rare trees, wildlife and waterfalls." />
      <Notice tone="warn">Forest areas have their own rules and entry fees, and some are open only on certain days. Confirm with the Forest Department or TTD before you go.</Notice>

      <section aria-label="Sanctuaries">
        <h2 className="tg-h2">Sanctuaries and protected areas</h2>
        <div className="tg-grid wide">
          {SANCTUARIES.map((s) => (
            <article key={s.id} className="tg-card">
              <h3 className="tg-h3">🌳 {s.name}</h3>
              <p>{s.text}</p>
              <p className="muted small">{s.note}</p>
              <div className="tg-actions"><MapsLink query={s.query} />{s.ll && <OnMapLink id={s.id} />}</div>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Forest and water spots">
        <h2 className="tg-h2">Nature, waterfalls and wildlife spots</h2>
        <ul className="tg-list">
          {waterfalls.map((p) => (
            <li key={p.id}><span aria-hidden="true">{p.cat === "waterfall" ? "💧" : p.cat === "wildlife" ? "🦌" : "🌳"}</span>
              <div><strong>{p.name}</strong><p className="muted small">{p.timings}. Entry: {p.entry}</p><div className="tg-actions"><MapsLink query={p.query} />{p.ll && <OnMapLink id={p.id} />}</div></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="tg-card" aria-label="Forest rules">
        <h2 className="tg-h2">🌿 Please follow these</h2>
        <ul className="tg-bullets">{NATURE_RULES.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
    </div>
  );
}
