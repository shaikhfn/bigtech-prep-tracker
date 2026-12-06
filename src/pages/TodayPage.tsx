import { useEffect } from "react";
import type { MouseEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PLAN_END, PLAN_START, dayByIso, days, guide, weeks } from "../data/plan";
import type { PlanDay } from "../data/plan";
import {
  addDays,
  dayOfMonth,
  daysBetween,
  formatHours,
  formatLong,
  formatMedium,
  monthName,
  parseIso,
  weekdayName,
  weekdayShort,
} from "../lib/dates";
import { setDayDone, toggleTask, useProgress } from "../lib/progress";
import { allocations, dayKind, isDayDone, isStudyDay, tasksDoneCount } from "../lib/schedule";
import { Badge, TaskText, useChicagoToday, useTitle } from "../components/ui";

export function TodayPage() {
  const params = useParams();
  const navigate = useNavigate();
  const today = useChicagoToday();
  const progress = useProgress();
  const focus = params.iso ?? today;
  const known = parseIso(focus) ? focus : null;
  const day = known ? dayByIso.get(known) : undefined;
  const mode = !known ? "invalid" : day ? "day" : known < PLAN_START ? "before" : known > PLAN_END ? "after" : "invalid";

  useTitle("Today");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [focus]);

  const prev =
    mode === "day" && day ? `/day/${day.index === 0 ? addDays(day.iso, -1) : days[day.index - 1].iso}` : mode === "after" ? `/day/${PLAN_END}` : null;
  const next =
    mode === "day" && day ? `/day/${day.index === days.length - 1 ? addDays(day.iso, 1) : days[day.index + 1].iso}` : mode === "before" ? `/day/${PLAN_START}` : null;

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") return;
      if (event.key === "ArrowLeft" && prev) navigate(prev);
      if (event.key === "ArrowRight" && next) navigate(next);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate, next, prev]);

  return (
    <div className="narrow" data-testid="today">
      {mode === "day" && day ? (
        <DayView day={day} today={today} tasks={progress.tasks} />
      ) : mode === "before" ? (
        <BeforeView today={today} />
      ) : mode === "after" ? (
        <AfterView today={today} doneTasks={progress.tasks} />
      ) : (
        <InvalidView />
      )}
      <div className="day-actions">
        <button type="button" className="btn" disabled={!prev} onClick={() => prev && navigate(prev)}>
          Previous
        </button>
        {focus !== today && (
          <Link className="btn quiet" to={today >= PLAN_START && today <= PLAN_END ? `/day/${today}` : "/"}>
            Today
          </Link>
        )}
        <button type="button" className="btn" disabled={!next} onClick={() => next && navigate(next)}>
          Next
        </button>
      </div>
    </div>
  );
}

function DayView({ day, today, tasks }: { day: PlanDay; today: string; tasks: Record<string, boolean> }) {
  const done = isDayDone(day, tasks);
  const finished = tasksDoneCount(day, tasks);
  const slices = allocations(day);
  const weekStart = Math.floor(day.index / 7) * 7;
  const weekDays = days.slice(weekStart, weekStart + 7);

  function onRow(event: MouseEvent<HTMLLIElement>, index: number) {
    const target = event.target as HTMLElement;
    if (target.closest("a, input")) return;
    toggleTask(day.iso, index);
  }

  const when = day.iso === today ? "Today" : day.iso < today ? "Catch-up" : "Ahead";

  return (
    <article className={done ? "today is-done" : "today"}>
      <p className="kicker">
        Week {day.week} of 16 · Day {day.index + 1} · {when}
      </p>
      <p className="week-theme">{weeks[day.week - 1]}</p>
      <div className="hero">
        <div>
          <p className="display-dow">{weekdayName(day.iso)}</p>
          <h1 className="display-date">
            {monthName(day.iso)} {dayOfMonth(day.iso)}
          </h1>
        </div>
        <div className="hours-card">
          <p className="hours-num">{formatHours(day.hours)}</p>
          <p className="hours-kind">{dayKind(day)}</p>
          <p className="hours-kind">
            {finished} of {day.tasks.length} {day.tasks.length === 1 ? "task" : "tasks"}
          </p>
        </div>
      </div>
      <h2 className="topic">{day.title}</h2>
      <div className="week-strip" aria-label={`Week ${day.week}`}>
        {weekDays.map((item) => (
          <Link
            key={item.iso}
            to={`/day/${item.iso}`}
            className={[
              "strip-day",
              item.iso === day.iso ? "current" : "",
              isDayDone(item, tasks) ? "done" : "",
              item.hours === 0 ? "rest" : "",
              item.iso === today ? "is-today" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-current={item.iso === day.iso ? "date" : undefined}
          >
            <span>{weekdayShort(item.iso)}</span>
            <strong>{dayOfMonth(item.iso)}</strong>
          </Link>
        ))}
      </div>
      {day.week <= 4 && day.hours > 0 && (
        <p className="banner">No AI this week. Say the approach out loud, then write it by hand.</p>
      )}
      {day.iso < today && !done && day.hours > 0 && <p className="banner late">This day is still open.</p>}
      {day.iso > today && <p className="banner">Preview. Today is {formatMedium(today)}.</p>}
      {done && <p className="banner good">Day complete.</p>}
      <ul className="task-list">
        {day.tasks.map((task, index) => {
          const checked = tasks[`${day.iso}:${index}`] === true;
          const explicit = slices[index]?.explicit;
          return (
            <li key={`${day.iso}:${index}`} className={checked ? "task done" : "task"} onClick={(event) => onRow(event, index)}>
              <span className="check">
                <input type="checkbox" checked={checked} onChange={() => toggleTask(day.iso, index)} aria-label={task.text} />
              </span>
              <div className="task-body">
                <div className="task-meta">
                  <Badge track={task.track} />
                  {explicit !== null && explicit !== undefined && <span className="task-time">{formatHours(explicit)}</span>}
                </div>
                <TaskText text={task.text} />
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mark-row">
        {done ? (
          <button type="button" className="btn" onClick={() => setDayDone(day.iso, day.tasks.length, false)}>
            Reopen day
          </button>
        ) : (
          <button type="button" className="btn primary" onClick={() => setDayDone(day.iso, day.tasks.length, true)}>
            Mark day done
          </button>
        )}
      </div>
    </article>
  );
}

function BeforeView({ today }: { today: string }) {
  const first = days[0];
  const until = today < PLAN_START ? daysBetween(today, PLAN_START) : 0;
  const study = days.filter(isStudyDay).length;
  const hours = days.reduce((sum, item) => sum + item.hours, 0);
  const headline = today < PLAN_START ? (until === 1 ? "Kickoff is tomorrow." : `Kickoff is in ${until} days.`) : "This date is before the plan.";

  return (
    <section className="gate">
      <p className="kicker">16-week AI/ML interview prep</p>
      {today < PLAN_START && (
        <>
          <p className="display-dow">{weekdayName(today)}</p>
          <h1 className="display-date">
            {monthName(today)} {dayOfMonth(today)}
          </h1>
        </>
      )}
      <h2 className="topic">{headline}</h2>
      <p className="page-lead">
        {today < PLAN_START
          ? `Today is ${formatLong(today)}. The work runs Monday, December 7 through Sunday, March 28.`
          : "Day 1 is Monday, December 7."}{" "}
        {guide.calloutLead} {guide.calloutBody}
      </p>
      <div className="gate-stats">
        <Stat n="16" label="weeks" />
        <Stat n={String(hours)} label="hours" />
        <Stat n={String(study)} label="study days" />
        <Stat n={String(days.length - study)} label="rest days" />
      </div>
      <article className="preview-card">
        <p className="kicker">
          Monday, December 7 · Week 1 · {formatHours(first.hours)}
        </p>
        <h3>{first.title}</h3>
        <ul className="preview-tasks">
          {first.tasks.map((task, index) => (
            <li key={index}>
              <Badge track={task.track} />
              <TaskText text={task.text} />
            </li>
          ))}
        </ul>
        <Link className="btn primary" to={`/day/${first.iso}`}>
          Open day 1
        </Link>
      </article>
    </section>
  );
}

function AfterView({ today, doneTasks }: { today: string; doneTasks: Record<string, boolean> }) {
  const study = days.filter(isStudyDay);
  const done = study.filter((day) => isDayDone(day, doneTasks)).length;
  const pct = Math.round((done / study.length) * 100);
  return (
    <section className="gate">
      <p className="kicker">Season over</p>
      {today > PLAN_END && (
        <>
          <p className="display-dow">{weekdayName(today)}</p>
          <h1 className="display-date">
            {monthName(today)} {dayOfMonth(today)}
          </h1>
        </>
      )}
      <h2 className="topic">The 16 weeks are over.</h2>
      <p className="page-lead">
        Maintenance is 45 minutes a day through interview season: one problem, one story out loud, and screens as recruiters reply. You
        closed {done} of {study.length} study days ({pct}%).
      </p>
      <div className="row">
        <Link className="btn primary" to={`/day/${PLAN_END}`}>
          Open the retrospective
        </Link>
        <Link className="btn" to="/progress">
          See progress
        </Link>
      </div>
    </section>
  );
}

function InvalidView() {
  return (
    <section className="gate">
      <h1 className="topic">That date isn't on the plan.</h1>
      <p className="page-lead">The calendar runs from December 7, 2026 through March 28, 2027.</p>
      <Link className="btn primary" to="/">
        Back to today
      </Link>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="stat">
      <strong>{n}</strong>
      <span>{label}</span>
    </div>
  );
}
