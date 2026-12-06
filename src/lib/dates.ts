const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function parseIso(iso: string): { y: number; m: number; d: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return null;
  return { y, m, d };
}

export function weekdayIndex(iso: string): number {
  return new Date(`${iso}T12:00:00Z`).getUTCDay();
}

export function addDays(iso: string, delta: number): string {
  const parts = parseIso(iso);
  if (!parts) throw new Error(`Bad date ${iso}`);
  return new Date(Date.UTC(parts.y, parts.m - 1, parts.d + delta)).toISOString().slice(0, 10);
}

export function daysBetween(from: string, to: string): number {
  const a = parseIso(from);
  const b = parseIso(to);
  if (!a || !b) throw new Error("Bad date");
  return Math.round((Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / 86400000);
}

export function isWeekend(iso: string): boolean {
  const day = weekdayIndex(iso);
  return day === 0 || day === 6;
}

/** Calendar date in America/Chicago, as YYYY-MM-DD. */
export function chicagoToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Minutes since midnight in America/Chicago. */
export function chicagoMinutes(now = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? "0") % 24;
  const minute = Number(parts.find((part) => part.type === "minute")?.value ?? "0");
  return hour * 60 + minute;
}

export function weekdayName(iso: string): string {
  return WEEKDAYS[weekdayIndex(iso)];
}

export function weekdayShort(iso: string): string {
  return WEEKDAYS_SHORT[weekdayIndex(iso)];
}

export function formatLong(iso: string): string {
  const parts = parseIso(iso);
  if (!parts) return iso;
  return `${WEEKDAYS[weekdayIndex(iso)]}, ${MONTHS[parts.m - 1]} ${parts.d}`;
}

export function formatMedium(iso: string): string {
  const parts = parseIso(iso);
  if (!parts) return iso;
  return `${WEEKDAYS_SHORT[weekdayIndex(iso)]} ${MONTHS_SHORT[parts.m - 1]} ${parts.d}`;
}

export function monthName(iso: string): string {
  const parts = parseIso(iso);
  if (!parts) return "";
  return MONTHS[parts.m - 1];
}

export function dayOfMonth(iso: string): number {
  return parseIso(iso)?.d ?? 0;
}

export function formatHours(hours: number): string {
  if (hours === 0) return "Off";
  if (hours < 1) return `${Math.round(hours * 60)} min`;
  const rounded = Math.round(hours * 10) / 10;
  return Number.isInteger(rounded) ? `${rounded} h` : `${rounded} h`;
}

export function round1(value: number): number {
  return Math.round(value * 10) / 10;
}
