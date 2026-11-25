import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "../components/ui";
import BarChart from "../components/BarChart";
import { SuggestForm } from "./SuggestPage";
import { SITE } from "../data/overview";
import { PLACES } from "../data/places";
import { useLang } from "../i18n/useLang";
import { ANALYTICS_ONLINE, localStats, remoteStats } from "../lib/analytics";
import { usePageTitle } from "../lib/usePageTitle";

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL;

function Shell({ kicker, title, children }) {
  usePageTitle(title);
  return (
    <div className="page tg-page narrow tg-prose">
      <PageHeader kicker={kicker} title={title} />
      {children}
    </div>
  );
}

export function AboutPage() {
  const { t } = useLang();
  return (
    <Shell kicker={t("about")} title="About this guide">
      <p className="lead">{SITE.name} is a free, unofficial information guide for pilgrims and visitors to Tirumala and Tirupati. It gathers darshan types, timings, published prices, rooms, food, places to visit and maps in one place.</p>
      <div className="tg-stats" aria-label="Coverage">
        <div className="tg-stat"><strong>{PLACES.length}</strong><span>Places listed</span></div>
        <div className="tg-stat"><strong>10</strong><span>Darshan types</span></div>
        <div className="tg-stat"><strong>12</strong><span>Sevas</span></div>
      </div>
      <h2 className="tg-h2">What this guide is not</h2>
      <ul>
        <li>It is not the official website of Tirumala Tirupati Devasthanams (TTD), and it is not run by TTD.</li>
        <li>It does not sell or book anything. There are no payments, tickets or accounts here.</li>
        <li>It cannot show live room availability from TTD. The room panel shows only counts that its owner enters, with a time stamp.</li>
      </ul>
      <h2 className="tg-h2">How accurate is it?</h2>
      <p>Facts come from widely documented public sources and the official TTD publications available at the time of writing ({SITE.reviewed}). Prices, timings and rules change often, so each page tells you to confirm on the official portal. Map pins are approximate. Found a mistake? <Link to="/suggest">Tell us</Link>.</p>
      <p><Link to="/credits">Credits</Link> · <Link to="/privacy">Privacy</Link> · <Link to="/contact">Contact</Link> · <Link to="/stats">Visitor numbers</Link></p>
    </Shell>
  );
}

export function CreditsPage() {
  const { t } = useLang();
  const rows = [
    ["Map tiles and data", "© OpenStreetMap contributors", "https://www.openstreetmap.org/copyright"],
    ["Map library", "Leaflet (BSD-2-Clause)", "https://leafletjs.com"],
    ["Directions and place links", "Google Maps (opened in a new tab; no Google code runs on this site)", "https://www.google.com/maps"],
    ["Official information", "Tirumala Tirupati Devasthanams (TTD)", "https://ttdevasthanams.ap.gov.in"],
    ["Geological monuments", "UNESCO World Heritage tentative list entry for the Tirumala natural arch and unconformity", "https://whc.unesco.org/en/tentativelists/6894/"],
    ["Feedback storage", "Supabase", "https://supabase.com"],
    ["Built with", "React, Vite and React Router", "https://react.dev"],
  ];
  return (
    <Shell kicker={t("about")} title={t("credits")}>
      <p className="lead">This guide stands on the work of many people and projects.</p>
      <ul className="tg-list plain">{rows.map(([what, who, href]) => <li key={what}><div><strong>{what}</strong><p><a href={href} target="_blank" rel="noopener noreferrer">{who}</a></p></div></li>)}</ul>
      <h2 className="tg-h2">The information</h2>
      <p>Descriptions are written in our own words from public knowledge. Legends are told as traditional belief. No photographs are used, and no temple trademarks or official logos are claimed. Telugu wording is a first draft awaiting a native-speaker review.</p>
    </Shell>
  );
}

export function PrivacyPage() {
  const { t } = useLang();
  return (
    <Shell kicker={t("about")} title={t("privacy")}>
      <p className="lead">Short version: no accounts, no ads, nothing sold, and no personal details are needed to use this guide.</p>
      <h2 className="tg-h2">Kept only on your device</h2>
      <p>Your visit list, language, theme and saved choices stay in your browser and never leave your device.</p>
      <h2 className="tg-h2">Visitor statistics</h2>
      <p>To count visits, the site records which page was opened, the day, your language and a random identifier stored on your device. It holds no name, e-mail or location. If your browser's “Do Not Track” setting is on, nothing is sent.</p>
      <h2 className="tg-h2">Things you choose to send</h2>
      <p>Corrections and messages are stored for the site team to review. Giving an e-mail or phone number is optional.</p>
      <h2 className="tg-h2">Location, voice and maps</h2>
      <ul>
        <li><strong>Location</strong> is requested only when you press “Find me” on the map. It stays on your device.</li>
        <li><strong>Voice search</strong> uses your browser's speech service, which may send the audio to the browser maker. This site does not record it.</li>
        <li><strong>Maps</strong> load tiles from OpenStreetMap, which can see your IP address and the map area, as with any website. Links to Google Maps open in a new tab under Google's policy.</li>
      </ul>
      <p>This is a plain-language summary. The site owner should review it before the site is used formally. Questions: <Link to="/contact">contact page</Link>.</p>
    </Shell>
  );
}

export function ContactPage() {
  const { t } = useLang();
  return (
    <Shell kicker={t("about")} title={t("contact")}>
      <p className="lead">Questions, ideas, or something to correct? Send a note below.</p>
      {CONTACT_EMAIL && <p>You can also write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>}
      <SuggestForm contactMode />
      <p className="muted small">For help with darshan or rooms, call TTD's official helpline listed on the <Link to="/essentials">Essentials page</Link>. This site cannot help with tickets.</p>
    </Shell>
  );
}

export function StatsPage() {
  const { t } = useLang();
  const [days, setDays] = useState(30);
  const [remote, setRemote] = useState({ key: "", data: null, error: false });
  const local = localStats();

  useEffect(() => {
    if (!ANALYTICS_ONLINE) return;
    let live = true;
    remoteStats(days)
      .then((data) => live && setRemote({ key: String(days), data, error: false }))
      .catch(() => live && setRemote({ key: String(days), data: null, error: true }));
    return () => { live = false; };
  }, [days]);

  const loading = ANALYTICS_ONLINE && remote.key !== String(days);
  const data = remote.key === String(days) ? remote.data : null;
  return (
    <Shell kicker={t("about")} title={t("stats")}>
      <p className="lead">Page views and unique visitors. Only totals are shown, never individuals.</p>
      {ANALYTICS_ONLINE ? (
        <>
          <div className="chips" role="group" aria-label="Period">
            {[7, 30, 90].map((n) => <button key={n} type="button" className={days === n ? "chip active" : "chip"} aria-pressed={days === n} onClick={() => setDays(n)}>Last {n} days</button>)}
          </div>
          {loading && <p className="muted" role="status">{t("loading")}</p>}
          {remote.error && !loading && <p className="muted">The visitor database is not reachable. Run supabase-features.sql in your Supabase project to turn it on.</p>}
          {data && (
            <>
              <div className="tg-stats">
                <div className="tg-stat"><strong>{data.totals?.views ?? 0}</strong><span>Page views</span></div>
                <div className="tg-stat"><strong>{data.totals?.visitors ?? 0}</strong><span>Unique visitors</span></div>
              </div>
              <h2 className="tg-h2">Most visited pages</h2>
              <BarChart rows={(data.pages ?? []).map((p) => ({ label: p.path, value: p.views }))} label="Most visited pages" />
            </>
          )}
        </>
      ) : <p className="muted">The online visitor database is not connected, so only visits from this device are shown below.</p>}
      <h2 className="tg-h2">This device only</h2>
      <p>{local.totalViews} page views recorded here.</p>
      {local.pages.length > 0 && <BarChart rows={local.pages.map((p) => ({ label: p.path, value: p.views }))} label="Pages opened on this device" />}
    </Shell>
  );
}

export function NotFoundPage() {
  return (
    <div className="page tg-page narrow">
      <div className="empty-state"><span aria-hidden="true">🛕</span><h1>Page not found</h1><p className="muted">That page does not exist. <Link to="/">Go to the home page</Link>.</p></div>
    </div>
  );
}
