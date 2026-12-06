import { Link, useParams } from "react-router-dom";
import { metricPrompts, starTemplate, stories } from "../data/plan";
import type { StoryDraft } from "../lib/progress";
import { emptyStory, updateStory, useProgress } from "../lib/progress";
import { CopyButton, useTitle } from "../components/ui";

const FIELDS: { key: keyof StoryDraft; label: string; hint: string; rows: number }[] = [
  { key: "situation", label: "Situation", hint: "Team, system, scale, why it mattered. Two sentences.", rows: 3 },
  { key: "task", label: "Task", hint: "What you owned.", rows: 2 },
  { key: "action", label: "Action", hint: "Decisions, trade-offs, and what you tried that failed. Use I, not we.", rows: 5 },
  { key: "result", label: "Result", hint: "Numbers, before to after, who used it, what changed.", rows: 3 },
  { key: "second", label: "Second layer", hint: "What did you do beyond your job? What would you do differently?", rows: 3 },
  { key: "notes", label: "Maps to", hint: "Googleyness, Anthropic or OpenAI values, numbers you still need.", rows: 3 },
];

function wordCount(draft: StoryDraft): number {
  return [draft.situation, draft.task, draft.action, draft.result, draft.second]
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function isDrafted(draft: StoryDraft): boolean {
  return [draft.situation, draft.task, draft.action, draft.result].every((part) => part.trim().length > 0);
}

export function StoriesPage() {
  const params = useParams();
  const progress = useProgress();
  const selected = stories.find((story) => story.id === params.id);
  const detail = Boolean(params.id && selected);

  useTitle(selected ? selected.code : "Stories");

  return (
    <div className={detail ? "story-layout is-detail wide" : "story-layout is-index wide"}>
      <aside className="story-list">
        <header className="page-head">
          <p className="kicker">Pella story bank</p>
          <h1 className="page-title">Ten stories</h1>
          <p className="page-lead">Two minutes out loud. About 250 words is the right length.</p>
        </header>
        <ul>
          {stories.map((story) => {
            const draft = progress.stories[story.id] ?? emptyStory();
            const on = selected?.id === story.id;
            return (
              <li key={story.id}>
                <Link to={`/stories/${story.id}`} className={on ? "story-link on" : "story-link"}>
                  <span className={isDrafted(draft) ? "story-code drafted" : "story-code"}>{story.code}</span>
                  <span>
                    <strong>{story.title}</strong>
                    <small>{isDrafted(draft) ? "Drafted" : "Not drafted"}</small>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>
      <section className="editor">
        {selected ? (
          <StoryEditor id={selected.id} />
        ) : (
          <div className="editor-empty">
            <p className="page-lead">Pick a story. The question it answers and the Amazon principles are already mapped.</p>
            <details className="template-block">
              <summary>STAR template</summary>
              <pre>{starTemplate}</pre>
              <CopyButton text={starTemplate} label="Copy template" />
            </details>
          </div>
        )}
      </section>
    </div>
  );
}

function StoryEditor({ id }: { id: string }) {
  const progress = useProgress();
  const story = stories.find((item) => item.id === id);
  if (!story) return null;
  const draft = progress.stories[id] ?? emptyStory();
  const words = wordCount(draft);

  return (
    <div>
      <Link className="back-link" to="/stories">
        All stories
      </Link>
      <p className="kicker">{story.code}</p>
      <h1 className="page-title">{story.title}</h1>
      <dl className="map">
        <div>
          <dt>Answers</dt>
          <dd>{story.questions}</dd>
        </div>
        <div>
          <dt>Amazon LPs</dt>
          <dd>{story.principles}</dd>
        </div>
      </dl>
      {FIELDS.map((field) => (
        <label key={field.key} className="field">
          <span>{field.label}</span>
          <textarea
            rows={field.rows}
            value={draft[field.key]}
            placeholder={field.hint}
            onChange={(event) => updateStory(id, { [field.key]: event.target.value })}
          />
        </label>
      ))}
      <p className="help">
        {words} {words === 1 ? "word" : "words"}. Aim for about 250, then say it out loud and cut it to 2 minutes. Saved on this device.
      </p>
      <details className="template-block">
        <summary>Numbers to hunt down</summary>
        <ul className="plain-list">
          {metricPrompts.map((prompt) => (
            <li key={prompt}>{prompt}</li>
          ))}
        </ul>
      </details>
      <details className="template-block">
        <summary>STAR template</summary>
        <pre>{starTemplate}</pre>
        <CopyButton text={starTemplate} label="Copy template" />
      </details>
    </div>
  );
}
