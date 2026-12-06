import { useState, useSyncExternalStore } from "react";
import { getInstallEvent, isStandalone, promptInstall, subscribeInstall } from "../lib/install";
import { updateSettings, useProgress } from "../lib/progress";
import { DataPortability } from "../components/DataPortability";
import { reminderMessage, showNotification } from "../components/Reminder";
import { useTitle } from "../components/ui";

export function SettingsPage() {
  const progress = useProgress();
  const { theme, reminderEnabled, reminderTime } = progress.settings;
  const [note, setNote] = useState<string | null>(null);
  const installEvent = useSyncExternalStore(subscribeInstall, getInstallEvent, () => null);
  const standalone = isStandalone();
  const permission = typeof Notification === "undefined" ? "unsupported" : Notification.permission;

  useTitle("Settings");

  async function enable() {
    if (typeof Notification === "undefined") {
      setNote("This browser doesn't offer notifications.");
      return;
    }
    const result = await Notification.requestPermission();
    if (result !== "granted") {
      updateSettings({ reminderEnabled: false });
      setNote("Notifications are blocked. Allow them in the browser site settings, then try again.");
      return;
    }
    updateSettings({ reminderEnabled: true });
    setNote("Reminder on. It fires while this site is open, including as an installed app.");
  }

  return (
    <div className="narrow">
      <header className="page-head">
        <p className="kicker">This device</p>
        <h1 className="page-title">Settings</h1>
        <p className="page-lead">Nothing here needs an account. Progress lives in this browser until you export it.</p>
      </header>

      <section className="block">
        <h2>Appearance</h2>
        <div className="row" role="group" aria-label="Theme">
          <button type="button" className={theme === "dark" ? "btn primary" : "btn"} onClick={() => updateSettings({ theme: "dark" })}>
            Dark
          </button>
          <button type="button" className={theme === "light" ? "btn primary" : "btn"} onClick={() => updateSettings({ theme: "light" })}>
            Light
          </button>
        </div>
      </section>

      <section className="block">
        <h2>Daily reminder</h2>
        <p className="help">
          Pick a Chicago time. The reminder uses the browser Notification API while the site is open or installed. Your assistant also reminds you in chat.
        </p>
        <label className="field time-field">
          <span>Time</span>
          <input
            type="time"
            value={reminderTime}
            onChange={(event) => updateSettings({ reminderTime: event.target.value || "08:00" })}
          />
        </label>
        <div className="row">
          {reminderEnabled ? (
            <button type="button" className="btn" onClick={() => updateSettings({ reminderEnabled: false })}>
              Turn reminder off
            </button>
          ) : (
            <button type="button" className="btn primary" onClick={() => void enable()}>
              Turn reminder on
            </button>
          )}
          <button
            type="button"
            className="btn"
            disabled={permission !== "granted"}
            onClick={() => {
              const message = reminderMessage();
              void showNotification(message.title, message.body);
            }}
          >
            Send a test
          </button>
        </div>
        <p className="help">
          Permission: {permission}. {reminderEnabled ? `Set for ${reminderTime}.` : "Reminder is off."}
        </p>
        {note && <p className="help">{note}</p>}
      </section>

      <section className="block">
        <h2>Install</h2>
        {standalone ? (
          <p>This copy is already installed.</p>
        ) : installEvent ? (
          <button type="button" className="btn primary" onClick={() => void promptInstall()}>
            Install Faddo Prep
          </button>
        ) : (
          <p className="help">
            In Chrome or Edge, use the install icon in the address bar. On iPhone, use Share, then Add to Home Screen. Installed, the app opens full screen and can show the daily reminder while it is open.
          </p>
        )}
      </section>

      <section className="block">
        <h2>Progress file</h2>
        <DataPortability />
      </section>
    </div>
  );
}
