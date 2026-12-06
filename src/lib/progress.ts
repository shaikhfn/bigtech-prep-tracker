import { useSyncExternalStore } from "react";
import { mocks } from "../data/plan";
import { chicagoToday } from "./dates";

export type StoryDraft = {
  situation: string;
  task: string;
  action: string;
  result: string;
  second: string;
  notes: string;
};

export type MockDraft = {
  date: string;
  type: string;
  platform: string;
  notes: string;
  done: boolean;
};

export type ExtraMock = MockDraft & { id: string };

export type Settings = {
  theme: "dark" | "light";
  reminderEnabled: boolean;
  reminderTime: string;
  lastNotifiedOn: string | null;
};

export type ProgressState = {
  version: 1;
  tasks: Record<string, boolean>;
  concepts: Record<string, boolean>;
  stories: Record<string, StoryDraft>;
  mocks: Record<string, MockDraft>;
  extraMocks: ExtraMock[];
  settings: Settings;
};

const KEY = "faddo-prep-v1";
const TEXT_LIMIT = 20000;

export const emptyStory = (): StoryDraft => ({
  situation: "",
  task: "",
  action: "",
  result: "",
  second: "",
  notes: "",
});

const defaultSettings = (): Settings => ({
  theme: "dark",
  reminderEnabled: false,
  reminderTime: "08:00",
  lastNotifiedOn: null,
});

export const defaultState = (): ProgressState => ({
  version: 1,
  tasks: {},
  concepts: {},
  stories: {},
  mocks: {},
  extraMocks: [],
  settings: defaultSettings(),
});

function clip(value: unknown): string {
  return typeof value === "string" ? value.slice(0, TEXT_LIMIT) : "";
}

function boolMap(value: unknown): Record<string, boolean> {
  if (!value || typeof value !== "object") return {};
  const out: Record<string, boolean> = {};
  for (const [key, flag] of Object.entries(value as Record<string, unknown>)) {
    if (flag === true && key.length > 0 && key.length < 80) out[key] = true;
  }
  return out;
}

function storyMap(value: unknown): Record<string, StoryDraft> {
  if (!value || typeof value !== "object") return {};
  const out: Record<string, StoryDraft> = {};
  for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!raw || typeof raw !== "object" || key.length > 40) continue;
    const item = raw as Partial<StoryDraft>;
    out[key] = {
      situation: clip(item.situation),
      task: clip(item.task),
      action: clip(item.action),
      result: clip(item.result),
      second: clip(item.second),
      notes: clip(item.notes),
    };
  }
  return out;
}

function mockDraft(value: unknown, fallback?: MockDraft): MockDraft | null {
  if (!value || typeof value !== "object") return fallback ?? null;
  const item = value as Partial<MockDraft>;
  const date = typeof item.date === "string" ? item.date.slice(0, 10) : fallback?.date ?? "";
  return {
    date,
    type: clip(item.type) || fallback?.type || "",
    platform: clip(item.platform) || fallback?.platform || "",
    notes: clip(item.notes),
    done: item.done === true,
  };
}

function validTime(value: unknown): string {
  if (typeof value !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return "08:00";
  return value;
}

export function sanitize(input: unknown): ProgressState {
  const raw = input && typeof input === "object" ? (input as Partial<ProgressState>) : {};
  const settingsRaw = raw.settings && typeof raw.settings === "object" ? raw.settings : {};
  const settings = settingsRaw as Partial<Settings>;
  const extra: ExtraMock[] = [];
  if (Array.isArray(raw.extraMocks)) {
    for (const item of raw.extraMocks.slice(0, 40)) {
      if (!item || typeof item !== "object") continue;
      const id = typeof (item as ExtraMock).id === "string" ? (item as ExtraMock).id.slice(0, 40) : "";
      const draft = mockDraft(item);
      if (!id || !draft) continue;
      extra.push({ id, ...draft });
    }
  }
  const mockEntries: Record<string, MockDraft> = {};
  if (raw.mocks && typeof raw.mocks === "object") {
    for (const [key, value] of Object.entries(raw.mocks)) {
      const plan = mocks.find((item) => item.id === key);
      const fallback = plan
        ? { date: plan.iso, type: plan.type, platform: plan.platform, notes: "", done: false }
        : undefined;
      const draft = mockDraft(value, fallback);
      if (draft) mockEntries[key] = draft;
    }
  }
  return {
    version: 1,
    tasks: boolMap(raw.tasks),
    concepts: boolMap(raw.concepts),
    stories: storyMap(raw.stories),
    mocks: mockEntries,
    extraMocks: extra,
    settings: {
      theme: settings.theme === "light" ? "light" : "dark",
      reminderEnabled: settings.reminderEnabled === true,
      reminderTime: validTime(settings.reminderTime),
      lastNotifiedOn: typeof settings.lastNotifiedOn === "string" ? settings.lastNotifiedOn.slice(0, 10) : null,
    },
  };
}

function load(): ProgressState {
  if (typeof localStorage === "undefined") return defaultState();
  try {
    const text = localStorage.getItem(KEY);
    if (!text) return defaultState();
    return sanitize(JSON.parse(text));
  } catch {
    return defaultState();
  }
}

let state: ProgressState = load();
const listeners = new Set<() => void>();

function emit() {
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* Private mode or a full disk: keep the session in memory. */
    }
  }
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = state.settings.theme;
    const theme = document.querySelector('meta[name="theme-color"]');
    theme?.setAttribute("content", state.settings.theme === "light" ? "#f3efe6" : "#0e1114");
  }
  listeners.forEach((listener) => listener());
}

function setState(next: ProgressState) {
  state = next;
  emit();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getState(): ProgressState {
  return state;
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, getState, getState);
}

export function toggleTask(iso: string, index: number) {
  const key = `${iso}:${index}`;
  const tasks = { ...state.tasks };
  if (tasks[key]) delete tasks[key];
  else tasks[key] = true;
  setState({ ...state, tasks });
}

export function setDayDone(iso: string, taskCount: number, done: boolean) {
  const tasks = { ...state.tasks };
  for (let index = 0; index < taskCount; index += 1) {
    const key = `${iso}:${index}`;
    if (done) tasks[key] = true;
    else delete tasks[key];
  }
  setState({ ...state, tasks });
}

export function toggleConcept(track: string, index: number) {
  const key = `${track}:${index}`;
  const concepts = { ...state.concepts };
  if (concepts[key]) delete concepts[key];
  else concepts[key] = true;
  setState({ ...state, concepts });
}

export function storyOf(id: string): StoryDraft {
  return state.stories[id] ?? emptyStory();
}

export function updateStory(id: string, patch: Partial<StoryDraft>) {
  const current = state.stories[id] ?? emptyStory();
  const next: StoryDraft = { ...current, ...patch };
  (Object.keys(next) as (keyof StoryDraft)[]).forEach((key) => {
    next[key] = clip(next[key]);
  });
  setState({ ...state, stories: { ...state.stories, [id]: next } });
}

export function mockOf(id: string): MockDraft {
  const saved = state.mocks[id];
  if (saved) return saved;
  const plan = mocks.find((item) => item.id === id);
  return {
    date: plan?.iso ?? chicagoToday(),
    type: plan?.type ?? "",
    platform: plan?.platform ?? "",
    notes: "",
    done: false,
  };
}

export function updateMock(id: string, patch: Partial<MockDraft>) {
  const next = { ...mockOf(id), ...patch };
  next.type = clip(next.type);
  next.platform = clip(next.platform);
  next.notes = clip(next.notes);
  next.date = next.date.slice(0, 10);
  setState({ ...state, mocks: { ...state.mocks, [id]: next } });
}

export function addExtraMock() {
  const extra: ExtraMock = {
    id: `x${Date.now().toString(36)}`,
    date: chicagoToday(),
    type: "Coding",
    platform: "",
    notes: "",
    done: false,
  };
  setState({ ...state, extraMocks: [...state.extraMocks, extra] });
}

export function updateExtraMock(id: string, patch: Partial<MockDraft>) {
  setState({
    ...state,
    extraMocks: state.extraMocks.map((item) => {
      if (item.id !== id) return item;
      const next = { ...item, ...patch };
      next.type = clip(next.type);
      next.platform = clip(next.platform);
      next.notes = clip(next.notes);
      next.date = next.date.slice(0, 10);
      return next;
    }),
  });
}

export function removeExtraMock(id: string) {
  setState({ ...state, extraMocks: state.extraMocks.filter((item) => item.id !== id) });
}

export function updateSettings(patch: Partial<Settings>) {
  setState({ ...state, settings: { ...state.settings, ...patch } });
}

export function markNotified(iso: string) {
  setState({ ...state, settings: { ...state.settings, lastNotifiedOn: iso } });
}

export function replaceProgress(input: unknown) {
  setState(sanitize(input));
}

export function exportPayload(): string {
  return JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2);
}
