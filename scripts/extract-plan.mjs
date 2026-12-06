/**
 * Pull every day, track, week theme, and concept list out of the canvas
 * source and write src/data/plan.json. Library copy (stories, mocks, links)
 * lives in scripts/library.mjs and is merged in here.
 *
 *   node scripts/extract-plan.mjs
 *   node scripts/extract-plan.mjs --check
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SHORT, library } from "./library.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outFile = path.join(root, "src/data/plan.json");
const defaultSource = "/agent/uploads/prep-plan-canvas-source_6053.txt";

function extractLiteral(src, name) {
  const re = new RegExp(`const ${name}(?:\\s*:[^=]+)?\\s*=\\s*`);
  const m = re.exec(src);
  if (!m) throw new Error(`Could not find const ${name}`);
  const start = m.index + m[0].length;
  const pairs = { "{": "}", "[": "]" };
  const stack = [];
  let inStr = false;
  let quote = "";
  let esc = false;
  for (let i = start; i < src.length; i++) {
    const c = src[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === quote) inStr = false;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      inStr = true;
      quote = c;
      continue;
    }
    if (c === "{" || c === "[") stack.push(pairs[c]);
    else if (c === "}" || c === "]") {
      if (stack.pop() !== c) throw new Error(`Unbalanced ${c} while reading ${name}`);
      if (stack.length === 0) return src.slice(start, i + 1);
    }
  }
  throw new Error(`Unterminated ${name}`);
}

function evalLiteral(src, name) {
  const text = extractLiteral(src, name);
  return Function(`"use strict"; return (${text});`)();
}

function isoOf(index) {
  return new Date(Date.UTC(2026, 11, 7 + index)).toISOString().slice(0, 10);
}

function hoursOf(day, iso) {
  if (day.h !== undefined) return day.h;
  const dow = new Date(`${iso}T12:00:00Z`).getUTCDay();
  return dow === 0 || dow === 6 ? 4 : 1.5;
}

export function buildPlan(sourceText) {
  const rawDays = evalLiteral(sourceText, "DAYS");
  const weeks = evalLiteral(sourceText, "WEEKS");
  const concepts = evalLiteral(sourceText, "CONCEPTS");
  const rawTracks = evalLiteral(sourceText, "TRACKS");
  if (!Array.isArray(rawDays) || rawDays.length !== 112) {
    throw new Error(`Expected 112 days, found ${rawDays?.length}`);
  }
  if (!Array.isArray(weeks) || weeks.length !== 16) {
    throw new Error(`Expected 16 week themes, found ${weeks?.length}`);
  }
  const tracks = rawTracks.map((t) => ({
    id: t.k,
    label: t.label,
    short: SHORT[t.k],
  }));
  for (const t of tracks) {
    if (!t.short) throw new Error(`Missing short label for ${t.id}`);
    if (!Array.isArray(concepts[t.id]) || concepts[t.id].length === 0) {
      throw new Error(`Missing concepts for ${t.id}`);
    }
  }
  const days = rawDays.map((day, index) => {
    const iso = isoOf(index);
    if (!day.t || !Array.isArray(day.x) || day.x.length === 0) {
      throw new Error(`Day ${index} (${iso}) is missing a title or tasks`);
    }
    return {
      iso,
      title: day.t,
      hours: hoursOf(day, iso),
      hoursOverride: day.h === undefined ? null : day.h,
      tasks: day.x.map(([track, text]) => {
        if (!SHORT[track]) throw new Error(`Unknown track ${track} on ${iso}`);
        if (typeof text !== "string" || !text.trim()) throw new Error(`Empty task on ${iso}`);
        return { track, text };
      }),
    };
  });
  const seen = new Set();
  for (const day of days) {
    if (seen.has(day.iso)) throw new Error(`Duplicate date ${day.iso}`);
    seen.add(day.iso);
  }
  if (days[0].iso !== "2026-12-07" || days[0].title.startsWith("Kickoff") === false) {
    throw new Error("Day 1 is not Mon Dec 7 kickoff");
  }
  if (days[111].iso !== "2027-03-28") throw new Error("Last day is not Mar 28, 2027");
  return {
    ...library,
    tracks,
    weeks,
    days,
    concepts,
  };
}

function signature(plan) {
  return JSON.stringify({
    tracks: plan.tracks,
    weeks: plan.weeks,
    concepts: plan.concepts,
    days: plan.days.map((d) => ({
      iso: d.iso,
      title: d.title,
      hours: d.hours,
      hoursOverride: d.hoursOverride,
      tasks: d.tasks,
    })),
  });
}

function main() {
  const source = process.env.PLAN_SOURCE || defaultSource;
  const check = process.argv.includes("--check");
  if (!fs.existsSync(source)) {
    if (check) {
      console.log(`Plan source not at ${source}; skipped fidelity check.`);
      return;
    }
    throw new Error(`Plan source not found at ${source}`);
  }
  const plan = buildPlan(fs.readFileSync(source, "utf8"));
  if (check) {
    const committed = JSON.parse(fs.readFileSync(outFile, "utf8"));
    if (signature(plan) !== signature(committed)) {
      throw new Error("src/data/plan.json does not match the canvas source. Re-run npm run extract.");
    }
    console.log("plan.json matches the canvas source.");
    return;
  }
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, `${JSON.stringify(plan, null, 2)}\n`);
  const tasks = plan.days.reduce((n, d) => n + d.tasks.length, 0);
  const hours = plan.days.reduce((n, d) => n + d.hours, 0);
  console.log(`Wrote ${outFile}`);
  console.log(`${plan.days.length} days, ${tasks} tasks, ${hours} planned hours, ${plan.resources.length} resources`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
