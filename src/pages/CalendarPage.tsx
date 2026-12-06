import { Link, useSearchParams } from "react-router-dom";
import { days, tracks, weeks } from "../data/plan";
import type { TrackId } from "../data/plan";
import { dayOfMonth, formatHours, formatMedium, weekdayShort } from "../lib/dates";
import { useProgress } from "../lib/progress";
import { buildStats, isDayDone, isStudyDay, uniqueTracks } from "../lib/schedule";
import { useChicagoToday, useTitle } from "../components/ui";

export function CalendarPage() {
  const progress = useProgress();
  const today = useChicagoToday();
  const [params, setParams] = useSearchParams();
  const selected = params.get("track") ?? "all";
  const track = tracks.some((item) => item.id === selected) ? (selected as TrackId) : "all";
  const stats = buildStats(progress.tasks, today);

  useTitle("Calendar");

  function choose(value: string) {
    if (value === "all") setParams({});
    else setParams({ track: value });
  }

  const visible = days.filter((day) => track === "all" || day.tasks.some((task) => task.track === track)).length;
  const currentWeek = stats.weeks.find((week) => today >= week.start && today <= week.end)?.week;

  return (
    <div className="wide" data-testid="calendar">
      <header className="page-head">
        <p className="kicker">All 16 weeks</p>
        <h1 className="page-title">The whole season</h1>
        <p className="page-lead">
          December 7 to March 28. {visible} {visible === 1 ? "day" : "days"}
          {track === "all" ? "" : ` include ${tracks.find((item) => item.id === track)?.label}`}.
        </p>
      </header>
      <div className="filters" role="toolbar" aria-label="Filter by track">
        <button type="button" className={track === "all" ? "chip on" : "chip"} onClick={() => choose("all")}>
          All
        </button>
        {tracks.map((item) => (
          <button
            key={item.id}
            type="button"
            className={track === item.id ? `chip on track-${item.id}` : `chip track-${item.id}`}
            onClick={() => choose(item.id)}
          >
            {item.short}
          </button>
        ))}
        {currentWeek && (
          <button
            type="button"
            className="chip"
            onClick={() => document.getElementById(`week-${currentWeek}`)?.scrollIntoView({ behavior: "smooth", block: "start" })}
          >
            This week
          </button>
        )}
      </div>
      {weeks.map((theme, index) => {
        const week = stats.weeks[index];
        const inWeek = days.filter((day) => day.week === index + 1);
        return (
          <section key={theme} className="week-block" id={`week-${index + 1}`}>
            <header className="week-head">
              <div>
                <p className="kicker">Week {index + 1}</p>
                <h2>{theme}</h2>
              </div>
              <p className="week-when">
                {formatMedium(week.start)} – {formatMedium(week.end)} · {formatHours(week.hours)} · {week.done}/{week.study} study days
              </p>
            </header>
            <div className="week-grid">
              {inWeek.map((day) => {
                const matches = track === "all" || day.tasks.some((task) => task.track === track);
                const done = isDayDone(day, progress.tasks);
                const late = isStudyDay(day) && day.iso < today && !done;
                const classes = [
                  "cell",
                  day.iso === today ? "is-today" : "",
                  done ? "is-done" : "",
                  day.hours === 0 ? "is-rest" : "",
                  late ? "is-late" : "",
                  matches ? "" : "is-dim",
                ]
                  .filter(Boolean)
                  .join(" ");
                return (
                  <Link key={day.iso} to={`/day/${day.iso}`} className={classes}>
                    <span className="cell-top">
                      <span className="cell-dow">{weekdayShort(day.iso)}</span>
                      <span className="cell-dom">{dayOfMonth(day.iso)}</span>
                    </span>
                    <span className="cell-title">{day.title}</span>
                    <span className="cell-meta">
                      <span className="dots" aria-hidden="true">
                        {uniqueTracks(day).map((id) => (
                          <i key={id} className={`dot track-${id}`} />
                        ))}
                      </span>
                      <span>{day.hours === 0 ? "Rest" : done ? "Done" : formatHours(day.hours)}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
