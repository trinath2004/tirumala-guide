import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "../components/ui";
import { useLang } from "../i18n/useLang";
import { CATEGORIES, KINDS, submitSuggestion } from "../lib/suggestApi";
import { ONLINE } from "../lib/supabase";
import { usePageTitle } from "../lib/usePageTitle";

const EMPTY = { kind: "correction", category: CATEGORIES[0], name: "", details: "", contact: "", website: "" };

/** Shared form for "Report a correction / suggest" and the contact page. */
export function SuggestForm({ contactMode = false }) {
  const { t } = useLang();
  const [f, setF] = useState({ ...EMPTY, kind: contactMode ? "message" : "correction" });
  const [status, setStatus] = useState({ phase: "idle", mode: "", error: "" });
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (f.website) return; // hidden trap field: real visitors never fill it
    setStatus({ phase: "sending", mode: "", error: "" });
    try {
      const res = await submitSuggestion({ ...f, state: "Andhra Pradesh", district: "Tirupati" });
      setStatus({ phase: "done", mode: res.mode, error: "" });
      setF({ ...EMPTY, kind: contactMode ? "message" : "correction" });
    } catch (err) {
      setStatus({ phase: "error", mode: "", error: err.message || "Could not send. Please try again." });
    }
  };

  if (status.phase === "done") {
    return (
      <div className="tg-card" role="status">
        <p><strong>✅ Thank you. Your note was sent.</strong></p>
        {status.mode === "local" && <p className="muted small">The online inbox is not connected yet, so your note was saved on this device only.</p>}
        <button type="button" className="btn-ghost btn-sm" onClick={() => setStatus({ phase: "idle", mode: "", error: "" })}>Send another</button>
      </div>
    );
  }

  return (
    <form className="tg-card tg-form" onSubmit={submit}>
      {!contactMode && (
        <div className="tg-form-row">
          <label className="tg-field"><span>What would you like to do?</span>
            <select value={f.kind} onChange={set("kind")}>{KINDS.map((k) => <option key={k.id} value={k.id}>{k.label}</option>)}</select>
          </label>
          <label className="tg-field"><span>About</span>
            <select value={f.category} onChange={set("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
        </div>
      )}
      <label className="tg-field"><span>{contactMode ? "Subject" : "Name of the place, seva or item"}</span>
        <input className="tg-input" value={f.name} onChange={set("name")} maxLength={120} />
      </label>
      <label className="tg-field"><span>{contactMode ? "Your message" : "Details (what is wrong, and what is right?)"}</span>
        <textarea className="tg-input" rows={5} value={f.details} onChange={set("details")} maxLength={1000} required />
      </label>
      <label className="tg-field"><span>E-mail or phone (optional, only if you want a reply)</span>
        <input className="tg-input" value={f.contact} onChange={set("contact")} maxLength={120} autoComplete="off" />
      </label>
      <label className="tg-trap" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label>
      {status.phase === "error" && <p role="alert" className="tg-error">{status.error}</p>}
      <div className="tg-actions"><button type="submit" className="btn" disabled={status.phase === "sending"}>{status.phase === "sending" ? t("loading") : "Send"}</button></div>
      <p className="muted small">{ONLINE ? "Your note goes to the site team for review. Nothing changes until it is checked." : "Demo mode: the online inbox is not connected, so notes stay on this device."}</p>
    </form>
  );
}

export default function SuggestPage() {
  const { t } = useLang();
  usePageTitle(t("suggest"));
  return (
    <div className="page tg-page narrow">
      <PageHeader kicker="Help" title={`✍️ ${t("suggest")}`} lead="Timings, prices and rules change often. If you notice something out of date, or a place is missing, please tell us." />
      <SuggestForm />
      <p className="muted small">For official changes, always check the <Link to="/essentials">official TTD links</Link>.</p>
    </div>
  );
}
