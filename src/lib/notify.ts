import { chicagoMinutes, chicagoToday } from "./dates";

/** True when a daily reminder should fire: at the chosen Chicago time, or within three hours after it. */
export function reminderDue(now: Date, time: string, lastNotifiedOn: string | null, windowMinutes = 180): boolean {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return false;
  const today = chicagoToday(now);
  if (lastNotifiedOn === today) return false;
  const [hour, minute] = time.split(":").map(Number);
  const nowMinutes = chicagoMinutes(now);
  const target = hour * 60 + minute;
  if (nowMinutes < target) return false;
  return nowMinutes - target <= windowMinutes;
}
