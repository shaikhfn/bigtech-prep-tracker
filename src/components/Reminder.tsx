import { useEffect } from "react";
import { PLAN_END, PLAN_START, dayByIso } from "../data/plan";
import { chicagoToday, formatHours } from "../lib/dates";
import { getState, markNotified, useProgress } from "../lib/progress";
import { reminderDue } from "../lib/notify";

function copyFor(today: string): { title: string; body: string } {
  const day = dayByIso.get(today);
  if (day) {
    return {
      title: "Faddo · today's prep",
      body: `Week ${day.week} · ${day.title}. ${formatHours(day.hours)}, ${day.tasks.length} ${day.tasks.length === 1 ? "task" : "tasks"}.`,
    };
  }
  if (today < PLAN_START) {
    return {
      title: "Faddo · prep starts soon",
      body: "The plan opens Monday, December 7. Take a look at day 1.",
    };
  }
  if (today > PLAN_END) {
    return {
      title: "Faddo · maintenance",
      body: "The 16 weeks are done. Forty-five minutes keeps you sharp.",
    };
  }
  return { title: "Faddo · prep", body: "Open today's plan." };
}

export async function showNotification(title: string, body: string) {
  const base = import.meta.env.BASE_URL;
  const options: NotificationOptions = {
    body,
    icon: `${base}icons/icon-192.png`,
    badge: `${base}icons/icon-192.png`,
    tag: "faddo-daily",
    data: { url: base },
  };
  const registration = await navigator.serviceWorker?.getRegistration();
  if (registration) {
    await registration.showNotification(title, options);
    return;
  }
  const notification = new Notification(title, options);
  notification.onclick = () => {
    window.focus();
    window.location.assign(import.meta.env.BASE_URL);
  };
}

export function reminderMessage(today = chicagoToday()) {
  return copyFor(today);
}

export function Reminder() {
  const progress = useProgress();
  const { reminderEnabled, reminderTime } = progress.settings;

  useEffect(() => {
    if (!reminderEnabled) return;
    let firing = false;
    const tick = () => {
      if (firing) return;
      if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
      const current = getState();
      if (!current.settings.reminderEnabled) return;
      const now = new Date();
      if (!reminderDue(now, current.settings.reminderTime, current.settings.lastNotifiedOn)) return;
      firing = true;
      const today = chicagoToday(now);
      markNotified(today);
      const message = copyFor(today);
      void showNotification(message.title, message.body).finally(() => {
        firing = false;
      });
    };
    tick();
    const id = window.setInterval(tick, 15000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [reminderEnabled, reminderTime]);

  return null;
}
