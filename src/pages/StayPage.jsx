import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckNote, MapsLink, Notice, OfficialLink, OnMapLink, PageHeader, hlClass } from "../components/ui";
import { AVAILABILITY_GROUPS, MUTT_NOTE, MUTTS, STAY_AREAS, STAY_POINTS, STAY_REFERENCE, TIRUPATI_HOTELS, HOTEL_NOTE, TTD_ACCOMMODATION, TTD_ROOM_RULES } from "../data/stay";
import { useLang } from "../i18n/useLang";
import { ageHours, describeGroup, useAvailability } from "../lib/availability";
import { compareLatest, fmtNum, useDaily } from "../lib/daily";
import { usePageTitle } from "../lib/usePageTitle";

const STATUS_TEXT = { available: "Rooms available", few: "Few rooms left", full: "Full" };

function AvailabilityPanel({ state }) {
  const { status, data } = state;
  const [nowMs] = useState(() => Date.now());
  if (status === "loading") return <p className="muted" role="status">Loading availability…</p>;
  const groups = data?.groups ?? {};
  const age = ageHours(data?.updated, nowMs);
  const anyKnown = AVAILABILITY_GROUPS.some((g) => describeGroup(groups[g.id]).known);
  const stale = age === null || age > 24;

  return (
    <section className="tg-card" aria-label="Room availability">
      <h2 className="tg-h2">📊 Rooms: total, available and full</h2>
      <p><strong>{STAY_REFERENCE.total}</strong>. {STAY_REFERENCE.cheap}.</p>
      <p className="muted small">{STAY_REFERENCE.source}</p>
      <Notice tone="info">All rooms on the hill are provided by TTD (the government-run temple trust), apart from a few mutts. There are no private hotels on the hill.</Notice>

      {!anyKnown ? (
        <Notice tone="warn">
          Today's counts have not been added to this guide yet, so no figures are shown. This guide cannot read TTD's live room system. Check the real availability on the official portal or at the CRO counter.{" "}
          <OfficialLink />
        </Notice>
      ) : (
        <>
          {stale && <Notice tone="warn">{age === null ? "The last-updated time is missing." : `These numbers are about ${Math.round(age)} hours old.`} They may be out of date. Confirm on the official portal.</Notice>}
          <p className="muted small">{data.updated ? `Updated: ${new Date(data.updated).toLocaleString()}.` : ""} {data.source}</p>
        </>
      )}

      <ul className="tg-avail">
        {AVAILABILITY_GROUPS.map((g) => {
          const d = describeGroup(groups[g.id]);
          return (
            <li key={g.id}>
              <div className="tg-avail-head"><strong>{g.name}</strong>{d.known && <span className={`tag tg-st-${d.status}`}>{STATUS_TEXT[d.status]}</span>}</div>
              <p className="muted small">{g.note}</p>
              {d.known ? (
                <>
                  {d.total !== null && <div className="tg-meter" role="img" aria-label={`${d.occupied} of ${d.total} full`}><span style={{ width: `${d.pctFull}%` }} /></div>}
                  <p className="tg-avail-nums">
                    {d.total !== null && <span>Total <strong>{d.total}</strong></span>}
                    <span>Available <strong>{d.available}</strong></span>
                    {d.occupied !== null && <span>Full <strong>{d.occupied}</strong></span>}
                  </p>
                </>
              ) : <p className="tg-avail-nums muted">Not updated</p>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Room numbers for one mutt, only if the owner entered them in availability.json under the mutt's id. */
function MuttRooms({ entry }) {
  const d = describeGroup(entry);
  if (!d.known) return <p className="muted small">Rooms: not published.</p>;
  return <p className="tg-avail-nums">{d.total !== null && <span>Total <strong>{d.total}</strong></span>}{d.occupied !== null && <span>Filled <strong>{d.occupied}</strong></span>}<span>Vacant <strong>{d.available}</strong></span></p>;
}

export default function StayPage() {
  const { t } = useLang();
  usePageTitle(t("stay"));
  const avail = useAvailability();
  const daily = useDaily();
  const cmp = compareLatest(daily.data?.history);
  const [params] = useSearchParams();
  const hl = params.get("hl") || "";

  return (
    <div className="page tg-page">
      <PageHeader kicker="Stay and eat" title={`🛏️ ${t("stay")}`} lead="TTD rooms, free halls, guest houses, mutts and hotels. This guide shows information and maps only. Rooms are arranged on the official TTD portal or at the CRO." />
      <CheckNote />
      <AvailabilityPanel state={avail} />

      <section aria-label="TTD accommodation types">
        <h2 className="tg-h2">🏛️ TTD (government trust) accommodation</h2>
        <div className="tg-grid wide">
          {TTD_ACCOMMODATION.map((a) => (
            <article key={a.id} className="tg-card">
              <h3 className="tg-h3">{a.type}</h3>
              <p className="tg-price">{a.price}</p>
              <p>{a.text}</p>
              <p className="muted small"><strong>How:</strong> {a.how}</p>
            </article>
          ))}
        </div>
        <div className="tg-card">
          <h3 className="tg-h3">Room rules at a glance</h3>
          <ul className="tg-bullets">{TTD_ROOM_RULES.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>

      <section aria-label="Cottage areas and key points">
        <h2 className="tg-h2">📍 Cottage areas and reception points</h2>
        <div className="tg-grid wide">
          {[...STAY_AREAS, ...STAY_POINTS].map((s) => (
            <article key={s.id} id={s.id} className={`tg-card ${hlClass(hl, s.id)}`}>
              <h3 className="tg-h3">{s.name}</h3>
              <p>{s.text}</p>
              <div className="tg-actions"><MapsLink query={s.query || `${s.name} Tirumala`} /><OnMapLink id={s.id} /></div>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Mutts" id="mutts">
        <h2 className="tg-h2">🛕 Mutts (religious guest houses)</h2>
        <Notice>{MUTT_NOTE}</Notice>
        <Notice tone="info">
          Mutts do not publish how many rooms are free.{" "}
          {cmp.known ? <>Pilgrims at the temple on {cmp.latest.date}: <strong>{fmtNum(cmp.latest.pilgrims)}</strong>{cmp.diff ? ` (${cmp.diff > 0 ? "▲" : "▼"} ${fmtNum(Math.abs(cmp.diff))} vs ${cmp.prev.date})` : ""}.</> : null}{" "}
          <Link to="/today">See today's crowd and waiting times</Link>.
        </Notice>
        <div className="tg-grid wide">
          {MUTTS.map((m) => (
            <article key={m.id} id={m.id} className={`tg-card ${hlClass(hl, m.id)}`}>
              <h3 className="tg-h3">{m.name}</h3>
              <p>{m.text}</p>
              <MuttRooms entry={avail.data?.groups?.[m.id]} />
              <div className="tg-actions"><MapsLink query={m.query} /><OnMapLink id={m.id} /></div>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Hotels in Tirupati">
        <h2 className="tg-h2">🏩 Hotels in Tirupati (foot of the hill)</h2>
        <Notice>{HOTEL_NOTE}</Notice>
        <div className="tg-grid wide">
          {TIRUPATI_HOTELS.map((h) => (
            <article key={h.id} id={h.id} className={`tg-card ${hlClass(hl, h.id)}`}>
              <h3 className="tg-h3">{h.name}</h3>
              <p className="tag">{h.tier}</p>
              <p>{h.text}</p>
              <div className="tg-actions"><MapsLink query={h.query} /></div>
            </article>
          ))}
        </div>
      </section>
      <p className="muted small">Food is on the <Link to="/food">Food page</Link>. Directions are on the <Link to="/travel">Getting there page</Link>.</p>
    </div>
  );
}
