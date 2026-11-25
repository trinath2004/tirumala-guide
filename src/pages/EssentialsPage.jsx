import { CheckNote, Notice, OfficialLink, PageHeader } from "../components/ui";
import { CAUTIONS, FAQ, PACKING } from "../data/essentials";
import { HELPLINES, OFFICIAL_LINKS } from "../data/overview";
import { useLang } from "../i18n/useLang";
import { usePageTitle } from "../lib/usePageTitle";

export default function EssentialsPage() {
  const { t } = useLang();
  usePageTitle(t("essentials"));
  return (
    <div className="page tg-page">
      <PageHeader kicker="Help" title={`ℹ️ ${t("essentials")}`} lead="Helplines, what to pack, how to avoid scams, and answers to common questions." />
      <CheckNote />

      <div className="tg-cols">
        <section className="tg-card" aria-label={t("helplines")}>
          <h2 className="tg-h2">☎️ {t("helplines")}</h2>
          <ul className="tg-list plain">
            {HELPLINES.map((h) => <li key={h.value}><span aria-hidden="true">📞</span><div><strong><a href={`tel:${h.value.replace(/\s/g, "")}`}>{h.value}</a></strong><p className="muted small">{h.name}. {h.note}</p></div></li>)}
          </ul>
        </section>
        <section className="tg-card" aria-label="Official links">
          <h2 className="tg-h2">🔗 Official links</h2>
          <ul className="tg-list plain">
            {OFFICIAL_LINKS.map((l) => <li key={l.url}><span aria-hidden="true">🌐</span><div><a href={l.url} target="_blank" rel="noopener noreferrer"><strong>{l.name}</strong> ↗</a><p className="muted small">{l.note}</p></div></li>)}
          </ul>
        </section>
      </div>

      <Notice tone="warn">Fake websites and touts target pilgrims. Use only the official TTD portal, and never pay agents. <OfficialLink /></Notice>
      <div className="tg-cols">
        <section className="tg-card" aria-label="Packing list"><h2 className="tg-h2">🎒 What to pack</h2><ul className="tg-bullets">{PACKING.map((x) => <li key={x}>{x}</li>)}</ul></section>
        <section className="tg-card" aria-label="Cautions"><h2 className="tg-h2">⚠️ Stay safe</h2><ul className="tg-bullets">{CAUTIONS.map((x) => <li key={x}>{x}</li>)}</ul></section>
      </div>

      <section aria-label="FAQ">
        <h2 className="tg-h2">Frequently asked questions</h2>
        <div className="tg-faq">
          {FAQ.map((f) => <details key={f.q} className="tg-card"><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </section>
    </div>
  );
}
