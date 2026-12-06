import { useMemo, useState } from "react";
import { guide, meta, referral, resources } from "../data/plan";
import { CopyButton, useTitle } from "../components/ui";

export function GuidePage() {
  const [query, setQuery] = useState("");
  useTitle("Guide");
  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return resources;
    return resources.filter((item) => `${item.title} ${item.site}`.toLowerCase().includes(needle));
  }, [query]);

  return (
    <div className="narrow">
      <header className="page-head">
        <p className="kicker">How to use the plan</p>
        <h1 className="page-title">Guide</h1>
        <p className="page-lead">{meta.summary}</p>
      </header>
      <nav className="subnav">
        <a href="#how">Rhythm</a>
        <a href="#rules">Rules</a>
        <a href="#referrals">Referrals</a>
        <a href="#resources">Resources</a>
      </nav>

      <section id="how" className="block">
        <h2>{guide.calloutLead}</h2>
        <p>{guide.calloutBody}</p>
        <ul className="rhythm">
          {guide.rhythms.map((row) => (
            <li key={row.title}>
              <h3>{row.title}</h3>
              <p>{row.detail}</p>
            </li>
          ))}
        </ul>
        <p>
          <a href={meta.jobPlanReport} target="_blank" rel="noreferrer">
            Job plan report
          </a>
        </p>
      </section>

      <section id="rules" className="split">
        <div>
          <h2>No-AI rules for weeks 1–4</h2>
          <ul className="plain-list">
            {guide.noAi.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Spaced repetition</h2>
          <ul className="plain-list">
            {guide.spacedRepetition.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="referrals" className="block">
        <h2>Referral note</h2>
        <pre className="copy-block">{referral.template}</pre>
        <CopyButton text={referral.template} label="Copy note" />
        <ol className="steps">
          {referral.steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="resources" className="block">
        <h2>Resources</h2>
        <label className="field">
          <span>Search</span>
          <input type="search" value={query} placeholder="Search titles" onChange={(event) => setQuery(event.target.value)} />
        </label>
        <ul className="resource-list">
          {shown.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noreferrer">
                <strong>{item.title}</strong>
                <span>{item.site}</span>
              </a>
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p className="help">No resource matches that.</p>}
      </section>
    </div>
  );
}
