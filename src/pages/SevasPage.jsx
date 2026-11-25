import { Link } from "react-router-dom";
import { CheckNote, Notice, PageHeader } from "../components/ui";
import { SEVA_NOTE, SEVA_RULES, SEVAS_DAILY, SEVAS_WEEKLY, TIRUCHANOOR_SEVAS } from "../data/sevas";
import { useLang } from "../i18n/useLang";
import { usePageTitle } from "../lib/usePageTitle";

function SevaTable({ rows, caption }) {
  return (
    <div className="tg-table-wrap">
      <table className="tg-table">
        <caption className="sr-only">{caption}</caption>
        <thead><tr><th scope="col">Seva</th><th scope="col">Day</th><th scope="col">Report by</th><th scope="col">Starts</th><th scope="col">Published price</th><th scope="col">People</th></tr></thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.name}>
              <th scope="row">{s.name}<span className="tg-sub">{s.note}</span></th>
              <td>{s.day}</td><td>{s.report}</td><td>{s.start}</td><td>{s.price}</td><td>{s.persons}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SevasPage() {
  const { t } = useLang();
  usePageTitle(t("sevas"));
  return (
    <div className="page tg-page">
      <PageHeader kicker="Plan your visit" title={`🪔 ${t("sevas")}`} lead="Arjitha Sevas are paid rituals that pilgrims can watch or take part in. Here are their usual timings and published prices." />
      <Notice tone="warn">{SEVA_NOTE}</Notice>
      <CheckNote />

      <section aria-label="Daily sevas">
        <h2 className="tg-h2">Daily sevas</h2>
        <SevaTable rows={SEVAS_DAILY} caption="Daily sevas" />
      </section>
      <section aria-label="Weekly sevas">
        <h2 className="tg-h2">Weekly sevas</h2>
        <SevaTable rows={SEVAS_WEEKLY} caption="Weekly sevas" />
      </section>

      <div className="tg-cols">
        <section className="tg-card" aria-label="Seva rules">
          <h2 className="tg-h2">Good to know</h2>
          <ul className="tg-bullets">{SEVA_RULES.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="muted small">The wider daily timetable is on the <Link to="/darshan">Darshan page</Link>.</p>
        </section>
        <section className="tg-card" aria-label="Tiruchanoor sevas">
          <h2 className="tg-h2">Sri Padmavathi Ammavari Temple, Tiruchanoor</h2>
          <p className="muted small">{TIRUCHANOOR_SEVAS.note}</p>
          <ul className="tg-list plain">
            {TIRUCHANOOR_SEVAS.items.map((s) => <li key={s.name}><span aria-hidden="true">🪷</span><div><strong>{s.name}</strong> <span className="tag">{s.price}</span><p className="muted small">{s.day}. {s.time}</p></div></li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}
