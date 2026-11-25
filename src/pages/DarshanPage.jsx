import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Chip, CheckNote, MapsLink, Notice, OfficialLink, PageHeader, hlClass } from "../components/ui";
import { DAILY_SCHEDULE, DARSHAN_TIPS, DARSHAN_TYPES, DRESS_CODE, RELEASE_NOTE, RELEASE_PATTERN, RULES, TEMPLE_HOURS } from "../data/darshan";
import { useLang } from "../i18n/useLang";
import { usePageTitle } from "../lib/usePageTitle";

export default function DarshanPage() {
  const { t } = useLang();
  usePageTitle(t("darshan"));
  const [params] = useSearchParams();
  const hl = params.get("hl") || "";
  const [filter, setFilter] = useState("all");
  const list = DARSHAN_TYPES.filter((d) => filter === "all" || (filter === "free" ? d.tag === "Free" : d.tag !== "Free"));

  return (
    <div className="page tg-page">
      <PageHeader kicker="Plan your visit" title={`🙏 ${t("darshan")}`} lead="Every way to have darshan of Lord Venkateswara: who it is for, what it costs, and how to get it." />
      <CheckNote />
      <Notice>{TEMPLE_HOURS}</Notice>

      <div className="chips" role="group" aria-label="Filter">
        <Chip active={filter === "all"} onClick={() => setFilter("all")}>All types</Chip>
        <Chip active={filter === "free"} onClick={() => setFilter("free")}>{t("free")}</Chip>
        <Chip active={filter === "paid"} onClick={() => setFilter("paid")}>{t("paid")} and donation</Chip>
      </div>

      <div className="tg-grid wide">
        {list.map((d) => (
          <article key={d.id} className={`tg-card ${hlClass(hl, d.id)}`} id={`d-${d.id}`}>
            <div className="tg-card-top">
              <h2 className="tg-h2">{d.name}</h2>
              <span className={d.tag === "Free" ? "tag tg-free" : "tag tg-paid"}>{d.tag}</span>
            </div>
            <p className="tg-price">{d.cost}</p>
            <p><strong>Who:</strong> {d.who}</p>
            <p><strong>How to get it:</strong> {d.how}</p>
            <p><strong>Typical wait:</strong> {d.wait}</p>
            <ul className="tg-bullets">{d.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          </article>
        ))}
      </div>

      <div className="tg-cols">
        <section className="tg-card" aria-label="Daily schedule">
          <h2 className="tg-h2">🕰️ Daily rhythm of the temple</h2>
          <table className="tg-table">
            <caption className="sr-only">Daily schedule</caption>
            <tbody>{DAILY_SCHEDULE.map((r) => <tr key={r.item}><th scope="row">{r.time}</th><td>{r.item}</td></tr>)}</tbody>
          </table>
          <p className="muted small">Times shift on festival days and some Fridays.</p>
        </section>
        <section className="tg-card" aria-label="When tickets are released">
          <h2 className="tg-h2">🗓️ When tickets are released</h2>
          <ul className="tg-list plain">{RELEASE_PATTERN.map((r) => <li key={r.what}><span aria-hidden="true">⏰</span><div><strong>{r.when}</strong><p className="muted small">{r.what}</p></div></li>)}</ul>
          <p className="muted small">{RELEASE_NOTE}</p>
          <OfficialLink />
        </section>
      </div>

      <div className="tg-cols">
        <section className="tg-card" aria-label="Dress code">
          <h2 className="tg-h2">👗 Dress code</h2>
          <ul className="tg-bullets">{DRESS_CODE.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        <section className="tg-card" aria-label="Rules">
          <h2 className="tg-h2">📋 Rules to remember</h2>
          <ul className="tg-bullets">{RULES.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      </div>

      <section className="tg-card" aria-label="Tips">
        <h2 className="tg-h2">💡 Tips</h2>
        <ul className="tg-bullets">{DARSHAN_TIPS.map((x) => <li key={x}>{x}</li>)}</ul>
        <MapsLink query="Vaikuntam Queue Complex Tirumala">Vaikuntam Queue Complex</MapsLink>
      </section>
    </div>
  );
}
