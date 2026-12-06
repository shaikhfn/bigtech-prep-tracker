import { mocks } from "../data/plan";
import type { MockDraft } from "../lib/progress";
import { addExtraMock, mockOf, removeExtraMock, updateExtraMock, updateMock, useProgress } from "../lib/progress";
import { useTitle } from "../components/ui";

export function MocksPage() {
  const progress = useProgress();
  useTitle("Mocks");
  const doneCount = mocks.filter((mock) => (progress.mocks[mock.id] ?? mockOf(mock.id)).done).length + progress.extraMocks.filter((mock) => mock.done).length;

  return (
    <div className="narrow">
      <header className="page-head">
        <p className="kicker">Interview log</p>
        <h1 className="page-title">Mocks</h1>
        <p className="page-lead">
          Thirteen are already on the calendar. {doneCount} logged as done. Notes stay in this browser.
        </p>
      </header>
      <ul className="mock-list">
        {mocks.map((mock) => (
          <MockCard
            key={mock.id}
            title={`Mock ${mock.number}`}
            planned={mock.label}
            draft={progress.mocks[mock.id] ?? { date: mock.iso, type: mock.type, platform: mock.platform, notes: "", done: false }}
            onChange={(patch) => updateMock(mock.id, patch)}
          />
        ))}
        {progress.extraMocks.map((mock, index) => (
          <MockCard
            key={mock.id}
            title={`Extra ${index + 1}`}
            draft={mock}
            onChange={(patch) => updateExtraMock(mock.id, patch)}
            onRemove={() => removeExtraMock(mock.id)}
          />
        ))}
      </ul>
      <button type="button" className="btn" onClick={() => addExtraMock()}>
        Add a mock
      </button>
    </div>
  );
}

function MockCard({
  title,
  planned,
  draft,
  onChange,
  onRemove,
}: {
  title: string;
  planned?: string;
  draft: MockDraft;
  onChange: (patch: Partial<MockDraft>) => void;
  onRemove?: () => void;
}) {
  return (
    <li className={draft.done ? "mock-card done" : "mock-card"}>
      <div className="mock-top">
        <h2>{title}</h2>
        {planned && <p className="help">Plan: {planned}</p>}
        <label className="check-inline">
          <input type="checkbox" checked={draft.done} onChange={(event) => onChange({ done: event.target.checked })} />
          Done
        </label>
      </div>
      <div className="mock-grid">
        <label className="field">
          <span>Date</span>
          <input type="date" value={draft.date} onChange={(event) => onChange({ date: event.target.value })} />
        </label>
        <label className="field">
          <span>Type</span>
          <input type="text" value={draft.type} onChange={(event) => onChange({ type: event.target.value })} />
        </label>
        <label className="field">
          <span>Platform</span>
          <input type="text" value={draft.platform} onChange={(event) => onChange({ platform: event.target.value })} />
        </label>
      </div>
      <label className="field">
        <span>Notes</span>
        <textarea
          rows={4}
          value={draft.notes}
          placeholder="What they asked, where you stalled, what to redo."
          onChange={(event) => onChange({ notes: event.target.value })}
        />
      </label>
      {onRemove && (
        <button type="button" className="btn quiet" onClick={onRemove}>
          Remove
        </button>
      )}
    </li>
  );
}
