import { Link } from "react-router-dom";
import { MapsLink, Notice, OnMapLink, PageHeader } from "../components/ui";
import { FOOD_FREE, FOOD_PRASADAM, FOOD_STALLS, FOOD_TIPS, FOOD_TIRUPATI } from "../data/food";
import { useLang } from "../i18n/useLang";
import { usePageTitle } from "../lib/usePageTitle";

function Cards({ items, withMap }) {
  return (
    <div className="tg-grid wide">
      {items.map((f) => (
        <article key={f.id} className="tg-card">
          <h3 className="tg-h3"><span aria-hidden="true">{f.icon}</span> {f.name}</h3>
          {f.cost && <p className="tg-price">{f.cost}</p>}
          <p>{f.text}</p>
          {f.hours && <p className="muted small"><strong>Timings:</strong> {f.hours}</p>}
          {f.note && <p className="muted small">{f.note}</p>}
          {f.query && <div className="tg-actions"><MapsLink query={f.query} />{withMap && f.ll && <OnMapLink id={f.id} />}</div>}
        </article>
      ))}
    </div>
  );
}

export default function FoodPage() {
  const { t } = useLang();
  usePageTitle(t("food"));
  return (
    <div className="page tg-page">
      <PageHeader kicker="Stay and eat" title={`🍛 ${t("food")}`} lead="Free meals for every pilgrim, temple prasadam, stalls and canteens on the hill, and restaurants in Tirupati." />
      <Notice>Tirumala is strictly vegetarian. Meat, eggs, alcohol and tobacco are not allowed on the hill.</Notice>

      <section aria-label="Free food"><h2 className="tg-h2">🙏 Free food (Annaprasadam)</h2><Cards items={FOOD_FREE} withMap /></section>
      <section aria-label="Prasadam"><h2 className="tg-h2">🟡 Prasadam</h2><Cards items={FOOD_PRASADAM} /></section>
      <section aria-label="Stalls and canteens on the hill"><h2 className="tg-h2">🥞 Stalls and canteens on the hill</h2><Cards items={FOOD_STALLS} withMap /></section>
      <section aria-label="Tirupati"><h2 className="tg-h2">🍽️ Eating in Tirupati</h2><Cards items={FOOD_TIRUPATI} /></section>

      <section className="tg-card" aria-label="Tips">
        <h2 className="tg-h2">💡 Tips</h2>
        <ul className="tg-bullets">{FOOD_TIPS.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="muted small">Hotels and rooms: see the <Link to="/stay">Stay page</Link>.</p>
      </section>
    </div>
  );
}
