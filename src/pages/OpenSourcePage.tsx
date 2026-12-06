import { guide, portfolio, repos } from "../data/plan";
import { TaskText, useTitle } from "../components/ui";

export function OpenSourcePage() {
  useTitle("Open source");

  return (
    <div className="narrow">
      <header className="page-head">
        <p className="kicker">Portfolio</p>
        <h1 className="page-title">Open source</h1>
        <p className="page-lead">{guide.repoNote}</p>
      </header>
      <ul className="repo-list">
        {repos.map((repo) => (
          <li key={repo.href} className="repo">
            <h2>
              <a href={repo.href} target="_blank" rel="noreferrer">
                {repo.label}
              </a>
            </h2>
            <p>{repo.why}</p>
            <a className="text-link" href={repo.issues} target="_blank" rel="noreferrer">
              Where to start
            </a>
          </li>
        ))}
      </ul>
      <section className="block">
        <h2>json-agent-index</h2>
        <ol className="steps">
          {portfolio.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <TaskText text={step.detail} />
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
