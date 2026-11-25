import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";
import { Globals, MoreMenu, NavTools } from "../components/Chrome";
import { useLang } from "../i18n/useLang";
import { PRIMARY } from "../lib/menu";
import { useStored } from "../lib/useStored";

const NONE = [];

export default function MainLayout() {
  const { t } = useLang();
  const [saved] = useStored("visit-list", NONE);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="app-shell">
      <nav className="navbar" aria-label="Main">
        <Link to="/" className="nav-brand" onClick={close}>
          <span className="nav-logo" aria-hidden="true">ॐ</span>
          <span>{t("appName")}</span>
        </Link>

        <button className="icon-btn nav-burger" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>☰</button>

        <div className={open ? "nav-links open" : "nav-links"}>
          {PRIMARY.map((l) => <NavLink key={l.to} to={l.to} onClick={close}>{t(l.key)}</NavLink>)}
          <NavLink to="/plan" onClick={close}>{t("plan")}{saved.length > 0 && <span className="count-pill">{saved.length}</span>}</NavLink>
          <MoreMenu onNavigate={close} />
        </div>

        <NavTools />
        <div className="nav-actions"><ThemeToggle /></div>
      </nav>

      <div className="app-main"><Outlet /></div>
      <Globals />
    </div>
  );
}
