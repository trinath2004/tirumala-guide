import { Link } from "react-router-dom";
import { CheckNote, MapsLink, OnMapLink, PageHeader } from "../components/ui";
import { DISTANCES, FOOTPATHS, LOCAL_TRANSPORT, REACH_MODES, TRAVEL_TIPS } from "../data/travel";
import { useLang } from "../i18n/useLang";
import { usePageTitle } from "../lib/usePageTitle";

export default function TravelPage() {
  const { t } = useLang();
  usePageTitle(t("travel"));
  return (
    <div className="page tg-page">
      <PageHeader kicker="Plan your visit" title={`🚌 ${t("travel")}`} lead="Tirumala is on a hill about 22 km above Tirupati. Here is how to reach Tirupati, and then the hill, by every route." />
      <CheckNote />
      <div className="tg-actions">
        <Link className="btn btn-sm" to="/map">🗺️ {t("map")}</Link>
        <MapsLink query="Tirupati Railway Station">Tirupati station</MapsLink>
        <MapsLink query="Tirupati Airport">Tirupati airport</MapsLink>
        <MapsLink query="Alipiri Tirupati">Alipiri</MapsLink>
      </div>

      <div className="tg-grid wide">
        {REACH_MODES.map((m) => (
          <article key={m.id} className="tg-card">
            <h2 className="tg-h2"><span aria-hidden="true">{m.icon}</span> {m.name}</h2>
            <p>{m.text}</p>
            <ul className="tg-bullets">{m.steps.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
        ))}
      </div>

      <section aria-label="Footpaths">
        <h2 className="tg-h2">🥾 The two footpaths</h2>
        <div className="tg-grid wide">
          {FOOTPATHS.map((f) => (
            <article key={f.id} className="tg-card">
              <h3 className="tg-h3">{f.name}</h3>
              <dl className="tg-dl">
                <dt>Steps</dt><dd>{f.steps}</dd>
                <dt>Distance</dt><dd>{f.distance}</dd>
                <dt>Walking time</dt><dd>{f.time}</dd>
                <dt>Opening hours</dt><dd>{f.hours}</dd>
                <dt>Starting point</dt><dd>{f.start}</dd>
              </dl>
              <ul className="tg-bullets">{f.notes.map((n) => <li key={n}>{n}</li>)}</ul>
              <div className="tg-actions"><MapsLink query={f.id === "alipiri" ? "Alipiri Mettu footpath Tirupati" : "Srivari Mettu Srinivasa Mangapuram"} />{f.id === "srivari-mettu" && <OnMapLink id="mangapuram" />}</div>
            </article>
          ))}
        </div>
      </section>

      <div className="tg-cols">
        <section className="tg-card" aria-label="Distances">
          <h2 className="tg-h2">📏 Approximate distances</h2>
          <table className="tg-table"><caption className="sr-only">Distances</caption>
            <tbody>{DISTANCES.map((d) => <tr key={d.from}><th scope="row">{d.from} to {d.to}</th><td>{d.km}</td></tr>)}</tbody>
          </table>
        </section>
        <section className="tg-card" aria-label="On the hill">
          <h2 className="tg-h2">🚐 Getting around on the hill</h2>
          <ul className="tg-bullets">{LOCAL_TRANSPORT.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      </div>

      <section className="tg-card" aria-label="Tips">
        <h2 className="tg-h2">💡 Tips</h2>
        <ul className="tg-bullets">{TRAVEL_TIPS.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
    </div>
  );
}
