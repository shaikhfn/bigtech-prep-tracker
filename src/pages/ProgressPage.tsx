import { Link } from "react-router-dom";
import { guide } from "../data/plan";
import { formatHours, formatMedium, round1 } from "../lib/dates";
import { useProgress } from "../lib/progress";
import { buildStats } from "../lib/schedule";
import { DataPortability } from "../components/DataPortability";
import { Ring, useChicagoToday, useTitle } from "../components/ui";

export function ProgressPage() {
  const progress = useProgress();
  const today = useChicagoToday();
  const stats = buildStats(progress.tasks, today);
  const pct = Math.round(stats.percent * 100);
  const tracks = [...stats.tracks].sort((a, b) => b.planned - a.planned);
  const maxPlanned = Math.max(...tracks.map((track) => track.planned), 1);

  useTitle("Progress");

  const caughtUp = stats.missed.length === 0;
  const started = stats.elapsedStudy > 0;

  return (
    <div className="wide" data-testid="dashboard">
      <header className="page-head">
        <p className="kicker">Dashboard</p>
        <h1 className="page-title">Where you stand</h1>
        <p className="page-lead">
          {started
            ? `Through yesterday: ${stats.elapsedDone} of ${stats.elapsedStudy} study days done.`
            : "No study day has come due yet. The count starts December 7."}{" "}
          {stats.aheadCount > 0 ? `${stats.aheadCount} future ${stats.aheadCount === 1 ? "day is" : "days are"} already done.` : ""}
        </p>
      </header>

      <section className="stat-grid">
        <article className="stat-card ring-card">
          <div className="ring-wrap">
            <Ring value={stats.percent} />
            <div className="ring-label">
              <strong>{pct}</strong>
              <span>percent</span>
            </div>
          </div>
          <p>
            {stats.doneStudyCount} of {stats.studyCount} study days
          </p>
        </article>
        <article className="stat-card">
          <p className="stat-kicker">Streak</p>
          <p className="stat-num">{stats.streak}</p>
          <p>{stats.streak === 1 ? "study day" : "study days"} in a row</p>
          <p className="help">Finished study days in a row, counted across rest days.</p>
        </article>
        <article className="stat-card">
          <p className="stat-kicker">{caughtUp ? "Pace" : "Behind"}</p>
          <p className="stat-num">{stats.missed.length}</p>
          <p>{caughtUp ? "open days" : stats.missed.length === 1 ? "open day" : "open days"}</p>
          <p className="help">
            {caughtUp
              ? started
                ? "You're caught up through yesterday."
                : "The plan hasn't started."
              : `${formatHours(stats.missedHours)} still open.`}
          </p>
        </article>
        <article className="stat-card">
          <p className="stat-kicker">Hours</p>
          <p className="stat-num">{round1(stats.loggedHours)}</p>
          <p>of {round1(stats.plannedHours)} h logged</p>
          <p className="help">A checked task counts its planned time.</p>
        </article>
      </section>

      <section className="block">
        <h2>Days done per week</h2>
        <div className="week-chart" role="img" aria-label="Study days done in each of the 16 weeks">
          {stats.weeks.map((week) => {
            const height = week.study ? (week.done / week.study) * 100 : 0;
            const current = today >= week.start && today <= week.end;
            return (
              <div key={week.week} className={current ? "week-col now" : "week-col"} title={`Week ${week.week}: ${week.done} of ${week.study}`}>
                <div className="week-bar">
                  <span style={{ height: `${height}%` }} />
                </div>
                <span>{week.week}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="block">
        <h2>Hours per track</h2>
        <ul className="track-bars">
          {tracks.map((track) => (
            <li key={track.id}>
              <div className="track-bar-label">
                <span className={`badge track-${track.id}`}>{track.short}</span>
                <span>
                  {round1(track.logged)} / {round1(track.planned)} h
                </span>
              </div>
              <div className="hbar" aria-hidden="true">
                <div className="hbar-plan" style={{ width: `${(track.planned / maxPlanned) * 100}%` }}>
                  <div className={`hbar-done track-${track.id}`} style={{ width: `${track.planned ? (track.logged / track.planned) * 100 : 0}%` }} />
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="help">{guide.progressNote}</p>
      </section>

      <section className="block">
        <h2>Catch-up</h2>
        {stats.missed.length === 0 ? (
          <p className="help">{started ? "Nothing has slipped. The next open day is today or ahead." : "Nothing to catch up. Day 1 is Monday, December 7."}</p>
        ) : (
          <ul className="catch-list">
            {stats.missed.map((day) => (
              <li key={day.iso}>
                <Link to={`/day/${day.iso}`} className="catch-item">
                  <span className="catch-date">{formatMedium(day.iso)}</span>
                  <span className="catch-title">{day.title}</span>
                  <span className="catch-hours">
                    W{day.week} · {formatHours(day.hours)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="block">
        <h2>Week by week</h2>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Week</th>
                <th>Dates</th>
                <th>Focus</th>
                <th>Hours</th>
                <th>Days done</th>
              </tr>
            </thead>
            <tbody>
              {stats.weeks.map((week) => (
                <tr key={week.week}>
                  <td>Week {week.week}</td>
                  <td>
                    {formatMedium(week.start)} – {formatMedium(week.end)}
                  </td>
                  <td>{week.theme}</td>
                  <td>{round1(week.hours)} h</td>
                  <td>
                    {week.done} / {week.study}
                    {week.rest ? ` · ${week.rest} rest` : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="block">
        <h2>Move progress between devices</h2>
        <DataPortability />
      </section>
    </div>
  );
}
