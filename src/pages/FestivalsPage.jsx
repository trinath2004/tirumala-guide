import { useState } from "react";
import { Chip, Notice, PageHeader } from "../components/ui";
import { BRAHMOTSAVAM_DAYS, CROWD_NOTE, FESTIVALS, MONTHS, WEEKLY_DAYS } from "../data/festivals";
import { useLang } from "../i18n/useLang";
import { usePageTitle } from "../lib/usePageTitle";

export default function FestivalsPage() {
  const { t } = useLang();
  usePageTitle(t("festivals"));
  const [now] = useState(() => new Date().getMonth() + 1);
  const [month, setMonth] = useState(0);
  const list = FESTIVALS.filter((f) => month === 0 || f.months.includes(month));

  return (
    <div className="page tg-page">
      <PageHeader kicker="Plan your visit" title={`🎉 ${t("festivals")}`} lead="Festivals and special days by month. Most follow the lunar calendar, so we show months and not exact dates. TTD announces the dates each year." />
      <Notice tone="warn">{CROWD_NOTE}</Notice>

      <div className="chips" role="group" aria-label="Month">
        <Chip active={month === 0} onClick={() => setMonth(0)}>All year</Chip>
        {MONTHS.map((m, i) => <Chip key={m} active={month === i + 1} onClick={() => setMonth(i + 1)}>{m.slice(0, 3)}{i + 1 === now ? " •" : ""}</Chip>)}
      </div>
      <p className="muted small">• marks the current month.</p>

      <div className="tg-grid wide">
        {list.map((f) => (
          <article key={f.id} className="tg-card">
            <h2 className="tg-h2"><span aria-hidden="true">{f.emoji}</span> {f.name}</h2>
            <p className="tag">{f.months.length === 12 ? "Every month" : f.months.map((m) => MONTHS[m - 1]).join(" / ")}</p>
            <p>{f.text}</p>
            <p className="muted small">{f.moves ? "📅 Dates change every year. " : ""}{f.tips}</p>
          </article>
        ))}
      </div>

      <section className="tg-card" aria-label="Brahmotsavam schedule">
        <h2 className="tg-h2">🎪 Brahmotsavam: day by day</h2>
        <div className="tg-table-wrap">
          <table className="tg-table">
            <caption className="sr-only">Brahmotsavam vahana schedule</caption>
            <thead><tr><th scope="col">Day</th><th scope="col">Morning</th><th scope="col">Evening</th></tr></thead>
            <tbody>{BRAHMOTSAVAM_DAYS.map((d) => <tr key={d.day}><th scope="row">{d.day}</th><td>{d.morning}</td><td>{d.evening}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="muted small">The usual order of the vahana processions. Exact items can change from year to year.</p>
      </section>

      <section className="tg-card" aria-label="Week at the temple">
        <h2 className="tg-h2">🗓️ A week at the temple</h2>
        <ul className="tg-list plain">{WEEKLY_DAYS.map((d) => <li key={d.day}><span aria-hidden="true">•</span><div><strong>{d.day}</strong><p className="muted small">{d.text}</p></div></li>)}</ul>
      </section>
    </div>
  );
}
