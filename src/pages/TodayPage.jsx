import { useState } from "react";
import { Link } from "react-router-dom";
import BarChart from "../components/BarChart";
import { CheckNote, Notice, OfficialLink, PageHeader } from "../components/ui";
import { DARSHAN_TYPES } from "../data/darshan";
import { AVAILABILITY_GROUPS } from "../data/stay";
import { useLang } from "../i18n/useLang";
import { ageHours, describeGroup, useAvailability } from "../lib/availability";
import { compareLatest, fmtNum, recordedDays, sumRooms, useDaily } from "../lib/daily";
import { usePageTitle } from "../lib/usePageTitle";

const niceDate = (d) => (d ? new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "");
const waitText = (v) => (v === null || v === undefined ? null : typeof v === "number" ? (v === 0 ? "No wait" : `${v} hours`) : String(v));

// Darshan types that have a queue whose waiting time TTD reports. Others stay "not updated".
const WAIT_ROWS = ["sarva", "ssd", "sed", "divya", "srivani", "vip"];

function Change({ cmp }) {
  if (!cmp.known || !cmp.prev) return null;
  const arrow = { up: "▲", down: "▼", same: "＝", none: "" }[cmp.trend];
  const word = { up: "more", down: "fewer" }[cmp.trend];
  return (
    <ul className="tg-bullets">
      <li>
        <strong className={`tg-trend ${cmp.trend}`}>{arrow} {cmp.trend === "same" ? "Same as" : `${fmtNum(Math.abs(cmp.diff))} ${word} than`}</strong> {niceDate(cmp.prev.date)} ({fmtNum(cmp.prev.pilgrims)}){cmp.pct !== null && cmp.trend !== "same" ? `, ${cmp.pct > 0 ? "+" : ""}${cmp.pct}%` : ""}
      </li>
      {cmp.avg !== null && <li>Average of the {cmp.avgDays} day{cmp.avgDays > 1 ? "s" : ""} before: <strong>{fmtNum(cmp.avg)}</strong> ({cmp.vsAvg >= 0 ? "+" : ""}{fmtNum(cmp.vsAvg)})</li>}
    </ul>
  );
}

function RoomsToday({ avail }) {
  const groups = avail.data?.groups ?? {};
  const sum = sumRooms(groups, AVAILABILITY_GROUPS.map((g) => g.id));
  const [nowMs] = useState(() => Date.now());
  const age = ageHours(avail.data?.updated, nowMs);
  return (
    <section className="tg-card" aria-label="Rooms today">
      <h2 className="tg-h2">🛏️ Rooms today: filled and vacant</h2>
      {avail.status === "loading" ? <p className="muted" role="status">Loading…</p> : !sum ? (
        <Notice tone="warn">Today's room counts have not been added yet, so no numbers are shown. TTD does not publish a live feed this guide can read. Check the real availability on the official portal or at the CRO counter. <OfficialLink /></Notice>
      ) : (
        <>
          {(age === null || age > 24) && <Notice tone="warn">These room numbers {age === null ? "have no updated time" : `are about ${Math.round(age)} hours old`} and may be out of date.</Notice>}
          <div className="tg-stats" aria-label="Rooms summary">
            <div className="tg-stat"><strong>{fmtNum(sum.total)}</strong><span>Total rooms counted</span></div>
            <div className="tg-stat"><strong>{fmtNum(sum.occupied)}</strong><span>Filled</span></div>
            <div className="tg-stat"><strong>{fmtNum(sum.available)}</strong><span>Vacant</span></div>
          </div>
          {sum.counted < sum.of && <p className="muted small">Totals cover {sum.counted} of {sum.of} room groups. The others have not been updated.</p>}
        </>
      )}
      <ul className="tg-avail">
        {AVAILABILITY_GROUPS.map((g) => {
          const d = describeGroup(groups[g.id]);
          return (
            <li key={g.id}>
              <strong>{g.name}</strong>
              {d.known ? <p className="tg-avail-nums">{d.total !== null && <span>Total <strong>{d.total}</strong></span>}{d.occupied !== null && <span>Filled <strong>{d.occupied}</strong></span>}<span>Vacant <strong>{d.available}</strong></span></p> : <p className="tg-avail-nums muted">Not updated</p>}
            </li>
          );
        })}
      </ul>
      <p className="muted small">Mutts (including <Link to="/stay?hl=m-vyasaraja">Sri Vyasaraja Mutt</Link>) run their own rooms and do not publish room counts. See the <Link to="/stay#mutts">Stay page</Link> to contact them.</p>
    </section>
  );
}

export default function TodayPage() {
  const { t } = useLang();
  usePageTitle(t("today"));
  const daily = useDaily();
  const avail = useAvailability();
  const [nowMs] = useState(() => Date.now());
  const now = daily.data?.now ?? {};
  const history = daily.data?.history ?? [];
  const cmp = compareLatest(history);
  const latest = cmp.latest;
  const age = ageHours(daily.data?.updated, nowMs);
  const stale = age === null || age > 36;
  const rows = recordedDays(history).slice(-14);

  return (
    <div className="page tg-page">
      <PageHeader kicker="From TTD's daily bulletin" title={`📈 ${t("today")}`} lead="How many pilgrims visited, how long the free queue is taking, and how many rooms are filled or vacant." />
      <CheckNote />
      <Notice tone="info">These numbers are copied automatically from TTD's own daily bulletin. TTD announces each day's total the next morning, so the newest pilgrim count is for the last full day, not for today. Waiting times change hour by hour.</Notice>
      {daily.status === "ok" && stale && <Notice tone="warn">{age === null ? "The updated time is missing." : `The last update was about ${Math.round(age)} hours ago.`} The numbers may be out of date.</Notice>}

      <section className="tg-card" aria-label="Pilgrims, latest full day">
        <h2 className="tg-h2">👥 Pilgrims{latest ? ` on ${niceDate(latest.date)}` : ""} (latest full day)</h2>
        {daily.status === "loading" ? <p className="muted" role="status">Loading…</p> : !cmp.known ? (
          <Notice tone="warn">No pilgrim count has been recorded yet. <OfficialLink /></Notice>
        ) : (
          <>
            <p className="tg-big">{fmtNum(latest.pilgrims)}</p>
            <p className="muted small">Devotees who had darshan, as announced by TTD{daily.data?.updated ? `. Updated ${new Date(daily.data.updated).toLocaleString()}` : ""}.</p>
            <Change cmp={cmp} />
            <div className="tg-stats">
              {latest.tonsures != null && <div className="tg-stat"><strong>{fmtNum(latest.tonsures)}</strong><span>Tonsures</span></div>}
              {latest.hundiCrore != null && <div className="tg-stat"><strong>Rs {latest.hundiCrore} crore</strong><span>Hundi</span></div>}
              {latest.laddusLakh != null && <div className="tg-stat"><strong>{latest.laddusLakh} lakh</strong><span>Laddus sold</span></div>}
              {latest.annaprasadamLakh != null && <div className="tg-stat"><strong>{latest.annaprasadamLakh} lakh</strong><span>Free meals</span></div>}
            </div>
          </>
        )}
        {rows.length > 1 && (
          <>
            <h3 className="tg-h3">Recent days (pilgrims)</h3>
            <BarChart label="Pilgrims per day" rows={rows.map((r) => ({ key: r.date, label: niceDate(r.date), value: r.pilgrims }))} />
            <p className="muted small">Only days TTD announced are shown. Missing days are not estimated.</p>
          </>
        )}
      </section>

      <section className="tg-card" aria-label="Waiting time by darshan type">
        <h2 className="tg-h2">⏱️ How long darshan is taking{now.date ? ` (morning of ${niceDate(now.date)})` : ""}</h2>
        {now.compartmentsFull != null && <p><strong>{now.compartmentsFull}</strong> compartments are filled with waiting pilgrims.</p>}
        <div className="tg-table-wrap">
          <table className="tg-table">
            <thead><tr><th scope="col">Darshan</th><th scope="col">Wait today</th><th scope="col">Usual wait</th></tr></thead>
            <tbody>
              {WAIT_ROWS.map((id) => {
                const d = DARSHAN_TYPES.find((x) => x.id === id);
                if (!d) return null;
                const w = waitText(now.waits?.[id]);
                return <tr key={id}><th scope="row"><Link to={`/darshan?hl=${id}`}>{d.name}</Link></th><td>{w ? <strong>{w}</strong> : <span className="muted">Not published</span>}</td><td className="muted small">{d.wait}</td></tr>;
              })}
            </tbody>
          </table>
        </div>
        <p className="muted small">TTD's bulletin gives the wait for free Sarva Darshan without a token. For the other types it does not publish a daily figure, so they show "Not published". "Usual wait" is a general guide from the Darshan page.</p>
      </section>

      <RoomsToday avail={avail} />
      <p className="muted small">Source: <a href={daily.data?.sourceUrl || "https://news.tirumala.org/category/darshan/"} target="_blank" rel="noopener noreferrer">{daily.data?.source || "TTD News"}</a>. Unofficial guide, not run by TTD.</p>
    </div>
  );
}
