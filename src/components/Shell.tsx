import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { formatMedium } from "../lib/dates";
import { Reminder } from "./Reminder";
import { useChicagoToday } from "./ui";

const NAV = [
  { to: "/", label: "Today", end: true },
  { to: "/calendar", label: "Calendar", end: false },
  { to: "/progress", label: "Progress", end: false },
  { to: "/concepts", label: "Concepts", end: false },
  { to: "/stories", label: "Stories", end: false },
  { to: "/mocks", label: "Mocks", end: false },
  { to: "/open-source", label: "Open source", end: false },
  { to: "/guide", label: "Guide", end: false },
  { to: "/settings", label: "Settings", end: false },
];

const GROUPS: { label: string; items: typeof NAV }[] = [
  { label: "Study", items: NAV.slice(0, 4) },
  { label: "Interview", items: NAV.slice(4, 7) },
  { label: "Reference", items: NAV.slice(7) },
];

function isTodayPath(path: string) {
  return path === "/" || path.startsWith("/day/");
}

export function Shell() {
  const location = useLocation();
  const today = useChicagoToday();
  const [more, setMore] = useState(false);

  useEffect(() => {
    setMore(false);
  }, [location.pathname]);

  const todayOn = isTodayPath(location.pathname);
  const calendarOn = location.pathname.startsWith("/calendar");
  const progressOn = location.pathname.startsWith("/progress");
  const moreOn = !todayOn && !calendarOn && !progressOn;

  return (
    <div className="shell">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            F
          </span>
          <span className="brand-text">
            <span className="brand-name">Faddo</span>
            <span className="brand-sub">Interview prep</span>
          </span>
        </div>
        {GROUPS.map((group) => (
          <div key={group.label} className="nav-group">
            <p className="nav-label">{group.label}</p>
            {group.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => {
                  const on = item.to === "/" ? isTodayPath(location.pathname) : isActive;
                  return on ? "nav-link active" : "nav-link";
                }}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
        <p className="side-foot">Dec 7, 2026 – Mar 28, 2027</p>
      </aside>
      <div className="main">
        <header className="topbar">
          <span className="brand-mark" aria-hidden="true">
            F
          </span>
          <strong>Faddo</strong>
          <span className="top-date">{formatMedium(today)}</span>
        </header>
        <div id="content" className="content">
          <Outlet />
          <footer className="colophon">Fardeen Shaikh · America/Chicago · 16 weeks, one day at a time</footer>
        </div>
      </div>
      <nav className="tabbar" aria-label="Primary">
        <NavLink to="/" className={todayOn ? "tab active" : "tab"}>
          Today
        </NavLink>
        <NavLink to="/calendar" className={calendarOn ? "tab active" : "tab"}>
          Weeks
        </NavLink>
        <NavLink to="/progress" className={progressOn ? "tab active" : "tab"}>
          Progress
        </NavLink>
        <button type="button" className={moreOn || more ? "tab active" : "tab"} onClick={() => setMore((open) => !open)} aria-expanded={more}>
          More
        </button>
      </nav>
      {more && (
        <>
          <button type="button" className="sheet-backdrop" aria-label="Close menu" onClick={() => setMore(false)} />
          <div className="sheet" role="dialog" aria-label="More">
            {NAV.slice(3).map((item) => (
              <NavLink key={item.to} to={item.to} className="sheet-link" onClick={() => setMore(false)}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </>
      )}
      <Reminder />
    </div>
  );
}
