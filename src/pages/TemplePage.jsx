import { Link } from "react-router-dom";
import { MapsLink, OnMapLink, PageHeader } from "../components/ui";
import { ARCHITECTURE, DEITY_FORMS, HISTORY_NOTE, LEGEND, TIMELINE } from "../data/history";
import { QUICK_FACTS } from "../data/overview";
import { useLang } from "../i18n/useLang";
import { usePageTitle } from "../lib/usePageTitle";

export default function TemplePage() {
  const { t } = useLang();
  usePageTitle(t("temple"));
  return (
    <div className="page tg-page">
      <PageHeader kicker="Explore" title={`🛕 ${t("temple")}`} lead="Sri Venkateswara Swamy Temple stands on the Venkatadri hill, one of the seven peaks of the Seshachalam range. It is among the most visited places of worship in the world." />
      <div className="tg-actions">
        <MapsLink query="Sri Venkateswara Swamy Temple Tirumala" />
        <OnMapLink id="temple" />
        <Link className="btn-ghost btn-sm" to="/darshan">🙏 {t("darshan")}</Link>
      </div>

      <dl className="tg-facts">
        {QUICK_FACTS.slice(0, 6).map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
      </dl>

      <section aria-label="Legends">
        <h2 className="tg-h2">Legends and belief</h2>
        <div className="tg-grid">
          {LEGEND.map((l) => <article key={l.title} className="tg-card"><h3 className="tg-h3">{l.title}</h3><p>{l.text}</p></article>)}
        </div>
      </section>

      <section aria-label="History timeline">
        <h2 className="tg-h2">History at a glance</h2>
        <ol className="tg-timeline">
          {TIMELINE.map((x) => <li key={x.when}><strong>{x.when}</strong><p>{x.text}</p></li>)}
        </ol>
      </section>

      <section aria-label="Architecture and rituals">
        <h2 className="tg-h2">The temple and its parts</h2>
        <div className="tg-grid">
          {ARCHITECTURE.map((a) => <article key={a.title} className="tg-card"><h3 className="tg-h3">{a.title}</h3><p>{a.text}</p></article>)}
        </div>
      </section>

      <section aria-label="Forms of the Lord">
        <h2 className="tg-h2">The five forms of the Lord (Bera)</h2>
        <ul className="tg-list">
          {DEITY_FORMS.map((d) => <li key={d.name}><span aria-hidden="true">🪔</span><div><strong>{d.name}</strong><p className="muted small">{d.text}</p></div></li>)}
        </ul>
      </section>
      <p className="muted small">{HISTORY_NOTE}</p>
    </div>
  );
}
