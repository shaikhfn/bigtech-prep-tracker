import { PLAN_END, PLAN_START, dayByIso, days, tracks, weeks, type PlanDay, type TrackId } from "../data/plan";
import { addDays } from "./dates";

const TASK_TIME = /\((\d+(?:\.\d+)?)(h|m)\)\s*$/;

export function explicitHours(text: string): number | null {
  const match = TASK_TIME.exec(text);
  if (!match) return null;
  const amount = Number.parseFloat(match[1]);
  return match[2] === "h" ? amount : amount / 60;
}

export function taskKey(iso: string, index: number): string {
  return `${iso}:${index}`;
}

export function isStudyDay(day: PlanDay): boolean {
  return day.hours > 0;
}

export function isDayDone(day: PlanDay, done: Record<string, boolean>): boolean {
  return day.tasks.every((_, index) => done[taskKey(day.iso, index)] === true);
}

export function tasksDoneCount(day: PlanDay, done: Record<string, boolean>): number {
  return day.tasks.filter((_, index) => done[taskKey(day.iso, index)]).length;
}

/** Split a day's budget across tasks the same way the original plan does. */
export function allocations(day: PlanDay): { hours: number; explicit: number | null }[] {
  const explicit = day.tasks.map((task) => explicitHours(task.text));
  const known = explicit.reduce<number>((sum, hours) => sum + (hours ?? 0), 0);
  const unknown = explicit.filter((hours) => hours === null).length;
  const share = unknown ? Math.max(day.hours - known, 0) / unknown : 0;
  return explicit.map((hours) => ({ hours: hours ?? share, explicit: hours }));
}

export function uniqueTracks(day: PlanDay): TrackId[] {
  const seen = new Set<TrackId>();
  const list: TrackId[] = [];
  for (const task of day.tasks) {
    if (seen.has(task.track)) continue;
    seen.add(task.track);
    list.push(task.track);
  }
  return list;
}

export function dayKind(day: PlanDay): string {
  if (day.hours === 0) return "Rest day";
  if (day.hoursOverride !== null) return "Light day";
  const dow = new Date(`${day.iso}T12:00:00Z`).getUTCDay();
  if (dow === 0 || dow === 6) return "Weekend block";
  return "Weekday block";
}

export function currentStreak(done: Record<string, boolean>, today: string): number {
  if (today < PLAN_START) return 0;
  let cursor = today > PLAN_END ? PLAN_END : today;
  const cursorDay = dayByIso.get(cursor);
  const stillOpen = today <= PLAN_END && cursorDay !== undefined && !isDayDone(cursorDay, done);
  if (stillOpen) cursor = addDays(cursor, -1);
  let count = 0;
  while (cursor >= PLAN_START) {
    const day = dayByIso.get(cursor);
    if (!day) break;
    if (!isStudyDay(day)) {
      cursor = addDays(cursor, -1);
      continue;
    }
    if (!isDayDone(day, done)) break;
    count += 1;
    cursor = addDays(cursor, -1);
  }
  return count;
}

export type WeekStat = {
  week: number;
  theme: string;
  start: string;
  end: string;
  hours: number;
  study: number;
  done: number;
  rest: number;
};

export type TrackStat = {
  id: TrackId;
  label: string;
  short: string;
  planned: number;
  logged: number;
};

export type Stats = {
  studyCount: number;
  doneStudyCount: number;
  percent: number;
  streak: number;
  missed: PlanDay[];
  missedHours: number;
  aheadCount: number;
  elapsedStudy: number;
  elapsedDone: number;
  plannedHours: number;
  loggedHours: number;
  tracks: TrackStat[];
  weeks: WeekStat[];
};

export function buildStats(done: Record<string, boolean>, today: string): Stats {
  const study = days.filter(isStudyDay);
  const doneStudy = study.filter((day) => isDayDone(day, done));
  const missed = study.filter((day) => day.iso < today && !isDayDone(day, done));
  const aheadCount = study.filter((day) => day.iso > today && isDayDone(day, done)).length;
  const elapsed = study.filter((day) => day.iso < today);
  const elapsedDone = elapsed.filter((day) => isDayDone(day, done));

  const trackStats: TrackStat[] = tracks.map((track) => ({
    id: track.id,
    label: track.label,
    short: track.short,
    planned: 0,
    logged: 0,
  }));
  const byTrack = new Map(trackStats.map((track) => [track.id, track]));
  let loggedHours = 0;
  for (const day of days) {
    allocations(day).forEach((slice, index) => {
      const bucket = byTrack.get(day.tasks[index].track);
      if (!bucket) return;
      bucket.planned += slice.hours;
      if (done[taskKey(day.iso, index)]) {
        bucket.logged += slice.hours;
        loggedHours += slice.hours;
      }
    });
  }

  const weekStats: WeekStat[] = weeks.map((theme, index) => {
    const inWeek = days.filter((day) => day.week === index + 1);
    return {
      week: index + 1,
      theme,
      start: inWeek[0].iso,
      end: inWeek[inWeek.length - 1].iso,
      hours: inWeek.reduce((sum, day) => sum + day.hours, 0),
      study: inWeek.filter(isStudyDay).length,
      done: inWeek.filter((day) => isStudyDay(day) && isDayDone(day, done)).length,
      rest: inWeek.filter((day) => !isStudyDay(day)).length,
    };
  });

  return {
    studyCount: study.length,
    doneStudyCount: doneStudy.length,
    percent: study.length ? doneStudy.length / study.length : 0,
    streak: currentStreak(done, today),
    missed,
    missedHours: missed.reduce((sum, day) => sum + day.hours, 0),
    aheadCount,
    elapsedStudy: elapsed.length,
    elapsedDone: elapsedDone.length,
    plannedHours: days.reduce((sum, day) => sum + day.hours, 0),
    loggedHours,
    tracks: trackStats,
    weeks: weekStats,
  };
}
