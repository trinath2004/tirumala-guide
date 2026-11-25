import { Link } from "react-router-dom";
import { Notice, OfficialLink } from "../components/ui";
import { HELPLINES, HOME_TILES, QUICK_FACTS, SITE } from "../data/overview";
import { useLang } from "../i18n/useLang";
import { openSearch } from "../lib/menu";
import { usePageTitle } from "../lib/usePageTitle";

const BEFORE = [
  ["🪪", "Carry your ORIGINAL photo ID (Aadhaar for most counters)."],
  ["🗓️", "Special Entry Darshan, sevas and rooms are released online about 3 months ahead."],
  ["👗", "Wear traditional clothes. Phones and cameras are not allowed inside the temple."],
  ["🚫", "Never pay brokers. Report touts to 155257."],
];

export default function HomePage() {
  const { t } = useLang();
  usePageTitle("");
  return (
    <div className="page tg-page">
      <section className="tg-hero" aria-label="Welcome">
        <p className="kicker">Sri Venkateswara · Tirumala · Seven Hills</p>
        <h1>{SITE.name}</h1>
        <p className="lead">{SITE.tagline}. Timings, ticket prices, rooms, food, places to visit and maps, all in one place.</p>
        <div className="tg-hero-actions">
          <Link className="btn" to="/today">📈 {t("today")}</Link>
          <Link className="btn-ghost" to="/darshan">🙏 {t("darshan")}</Link>
          <Link className="btn-ghost" to="/stay">🛏️ {t("stay")}</Link>
          <Link className="btn-ghost" to="/map">🗺️ {t("map")}</Link>
          <button type="button" className="btn-ghost" onClick={openSearch}>🔍 {t("search")}</button>
        </div>
        <p className="muted small">Information guide only. Nothing is sold or booked here. Reviewed {SITE.reviewed}.</p>
      </section>

      <div className="tg-grid tiles" aria-label="Sections">
        {HOME_TILES.map((x) => (
          <Link key={x.to} to={x.to} className="tg-tile">
            <span className="tg-tile-icon" aria-hidden="true">{x.icon}</span>
            <strong>{x.title}</strong>
            <span className="muted small">{x.text}</span>
          </Link>
        ))}
      </div>

      <div className="tg-cols">
        <section className="tg-card" aria-label="Before you go">
          <h2 className="tg-h2">Before you go</h2>
          <ul className="tg-list plain">
            {BEFORE.map(([icon, text]) => <li key={text}><span aria-hidden="true">{icon}</span><div>{text}</div></li>)}
          </ul>
          <OfficialLink />
        </section>
        <section className="tg-card" aria-label={t("helplines")}>
          <h2 className="tg-h2">☎️ {t("helplines")}</h2>
          <ul className="tg-list plain">
            {HELPLINES.map((h) => (
              <li key={h.value}><span aria-hidden="true">📞</span><div><strong><a href={`tel:${h.value.replace(/\s/g, "")}`}>{h.value}</a></strong><p className="muted small">{h.name}. {h.note}</p></div></li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-label="Quick facts">
        <h2 className="tg-h2">Tirumala at a glance</h2>
        <dl className="tg-facts">
          {QUICK_FACTS.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
      </section>

      <Notice>{t("officialOnly")}</Notice>
    </div>
  );
}
