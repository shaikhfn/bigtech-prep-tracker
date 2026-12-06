import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { concepts, days, mocks, portfolio, repos, resources, stories, tracks, weeks } from "../src/data/plan.ts";
import { addDays, chicagoToday, parseIso } from "../src/lib/dates.ts";
import { linkify } from "../src/lib/linkify.ts";
import { reminderDue } from "../src/lib/notify.ts";
import { allocations, buildStats, currentStreak, explicitHours, isDayDone, taskKey } from "../src/lib/schedule.ts";

assert.equal(days.length, 112, "every day of the 16 weeks");
assert.equal(weeks.length, 16);
assert.equal(tracks.length, 14);
assert.equal(stories.length, 10);
assert.equal(mocks.length, 13);
assert.equal(repos.length, 5);
assert.equal(portfolio.length, 6);
assert.equal(resources.length, 58);
assert.equal(days[0].iso, "2026-12-07");
assert.equal(days[0].title, "Kickoff: Python by hand, arrays and hashing");
assert.equal(days[0].hours, 1.5);
assert.equal(days[0].tasks[0].text.includes("docs.python.org/3/tutorial"), true);
assert.equal(days[0].tasks[1].text, "Contains Duplicate, Valid Anagram. Say the approach out loud before typing (45m)");
assert.equal(days[55].title, "Word Ladder, Dijkstra, hybrid search");
assert.equal(days.find((day) => day.iso === "2026-12-25")?.title, "Christmas Day, rest");
assert.equal(days.find((day) => day.iso === "2026-12-25")?.hours, 0);
assert.equal(days.find((day) => day.iso === "2027-01-01")?.title, "New Year's Day, rest");
assert.equal(days.at(-1)?.iso, "2027-03-28");
assert.equal(days.at(-1)?.title, "Retrospective");

let previous = "";
for (const day of days) {
  assert.ok(parseIso(day.iso), day.iso);
  assert.ok(day.title.trim().length > 0);
  assert.ok(day.tasks.length > 0, day.iso);
  if (previous) assert.equal(day.iso, addDays(previous, 1), `${previous} -> ${day.iso}`);
  previous = day.iso;
  for (const task of day.tasks) {
    assert.ok(tracks.some((track) => track.id === task.track), task.track);
    linkify(task.text);
  }
}

for (const track of tracks) {
  assert.ok(concepts[track.id].length > 0, track.id);
  for (const item of concepts[track.id]) linkify(item);
}

const totalHours = days.reduce((sum, day) => sum + day.hours, 0);
assert.equal(totalHours, 239);
const dayOne = allocations(days[0]);
assert.equal(dayOne[0].explicit, 0.75);
assert.equal(dayOne[1].explicit, 0.75);
assert.equal(Math.round((dayOne[0].hours + dayOne[1].hours) * 100), 150);
assert.equal(explicitHours("Phase check (1h)"), 1);
assert.equal(explicitHours("light (30m)"), 0.5);
assert.equal(explicitHours("Rest day; no prep"), null);

const links = linkify("Word Search II, then Word Search and House Robber II");
const hrefs = links.filter((part) => part.href).map((part) => part.href);
assert.deepEqual(hrefs, [
  "https://leetcode.com/problems/word-search-ii/",
  "https://leetcode.com/problems/word-search/",
  "https://leetcode.com/problems/house-robber-ii/",
]);
assert.equal(linkify("QLoRA and FastMCP").some((part) => part.href?.includes("2106.09685")), false);
assert.equal(linkify("QLoRA and FastMCP").some((part) => part.href?.includes("fastmcp")), true);
const blue = linkify("3Blue1Brown Deep Learning ch 1 and ch 3 (45m)");
assert.equal(blue.filter((part) => part.href).length, 2);

const none: Record<string, boolean> = {};
assert.equal(currentStreak(none, "2026-12-06"), 0);
const two: Record<string, boolean> = {};
for (const iso of ["2026-12-07", "2026-12-08"]) {
  days.find((day) => day.iso === iso)?.tasks.forEach((_, index) => {
    two[taskKey(iso, index)] = true;
  });
}
assert.equal(currentStreak(two, "2026-12-08"), 2);
assert.equal(currentStreak(two, "2026-12-09"), 2);
assert.equal(isDayDone(days[0], two), true);

const xmasEve = "2026-12-24";
const aroundHoliday: Record<string, boolean> = {};
days.find((day) => day.iso === xmasEve)?.tasks.forEach((_, index) => {
  aroundHoliday[taskKey(xmasEve, index)] = true;
});
assert.equal(currentStreak(aroundHoliday, "2026-12-26"), 1);

const early = buildStats(none, "2026-12-06");
assert.equal(early.missed.length, 0);
assert.equal(early.percent, 0);
const behind = buildStats(none, "2026-12-10");
assert.equal(behind.missed.length, 3);
assert.ok(behind.missed.every((day) => day.hours > 0));

assert.equal(chicagoToday(new Date("2026-12-07T05:30:00Z")), "2026-12-06");
assert.equal(chicagoToday(new Date("2026-12-07T06:30:00Z")), "2026-12-07");
assert.equal(reminderDue(new Date("2026-12-07T14:05:00Z"), "08:00", null), true);
assert.equal(reminderDue(new Date("2026-12-07T13:30:00Z"), "08:00", null), false);
assert.equal(reminderDue(new Date("2026-12-07T18:30:00Z"), "08:00", null), false);
assert.equal(reminderDue(new Date("2026-12-07T14:05:00Z"), "08:00", "2026-12-07"), false);

execFileSync("node", ["scripts/extract-plan.mjs", "--check"], { stdio: "inherit" });

const taskCount = days.reduce((sum, day) => sum + day.tasks.length, 0);
console.log(`plan ok: ${days.length} days, ${taskCount} tasks, ${totalHours} hours, ${resources.length} resources`);
