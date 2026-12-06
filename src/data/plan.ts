import raw from "./plan.json";

/** Full prep plan. `plan.json` is the extract; this module types it. */
export const TRACK_IDS = [
  "py",
  "dsa",
  "ml",
  "dl",
  "llm",
  "rag",
  "agents",
  "evals",
  "design",
  "behav",
  "oss",
  "mock",
  "career",
  "review",
] as const;

export type TrackId = (typeof TRACK_IDS)[number];

export type Track = { id: TrackId; label: string; short: string };

export type PlanTask = { track: TrackId; text: string };

export type PlanDay = {
  index: number;
  iso: string;
  week: number;
  title: string;
  hours: number;
  hoursOverride: number | null;
  tasks: PlanTask[];
};

function isTrack(value: string): value is TrackId {
  return (TRACK_IDS as readonly string[]).includes(value);
}

export const meta = raw.meta;
export const guide = raw.guide;
export const repos = raw.repos;
export const portfolio = raw.portfolio;
export const stories = raw.stories;
export const starTemplate = raw.starTemplate;
export const metricPrompts = raw.metricPrompts;
export const mocks = raw.mocks;
export const referral = raw.referral;
export const resources = raw.resources;
export const weeks = raw.weeks;

export const tracks: Track[] = raw.tracks.map((track) => {
  if (!isTrack(track.id) || !track.label || !track.short) {
    throw new Error(`Bad track ${track.id}`);
  }
  return { id: track.id, label: track.label, short: track.short };
});

export const trackById: Record<TrackId, Track> = Object.fromEntries(tracks.map((track) => [track.id, track])) as Record<TrackId, Track>;

export const concepts: Record<TrackId, string[]> = Object.fromEntries(
  tracks.map((track) => {
    const items = raw.concepts[track.id];
    if (!items?.length) throw new Error(`Missing concepts for ${track.id}`);
    return [track.id, items];
  }),
) as Record<TrackId, string[]>;

export const days: PlanDay[] = raw.days.map((day, index) => ({
  index,
  iso: day.iso,
  week: Math.floor(index / 7) + 1,
  title: day.title,
  hours: day.hours,
  hoursOverride: day.hoursOverride,
  tasks: day.tasks.map((task) => {
    if (!isTrack(task.track)) throw new Error(`Bad track ${task.track} on ${day.iso}`);
    return { track: task.track, text: task.text };
  }),
}));

export const dayByIso = new Map(days.map((day) => [day.iso, day]));

export const PLAN_START = days[0].iso;
export const PLAN_END = days[days.length - 1].iso;
