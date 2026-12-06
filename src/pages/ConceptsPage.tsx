import { useState } from "react";
import type { MouseEvent } from "react";
import { concepts, tracks } from "../data/plan";
import type { TrackId } from "../data/plan";
import { toggleConcept, useProgress } from "../lib/progress";
import { TaskText, useTitle } from "../components/ui";

export function ConceptsPage() {
  const progress = useProgress();
  const [track, setTrack] = useState<TrackId>("dsa");
  const items = concepts[track];
  const done = items.filter((_, index) => progress.concepts[`${track}:${index}`]).length;

  useTitle("Concepts");

  return (
    <div className="narrow">
      <header className="page-head">
        <p className="kicker">Checklists</p>
        <h1 className="page-title">Concepts</h1>
        <p className="page-lead">
          {done} of {items.length} in {tracks.find((item) => item.id === track)?.label}. These stay checked on this device.
        </p>
      </header>
      <div className="filters" role="toolbar" aria-label="Concept track">
        {tracks.map((item) => {
          const count = concepts[item.id].filter((_, index) => progress.concepts[`${item.id}:${index}`]).length;
          return (
            <button
              key={item.id}
              type="button"
              className={track === item.id ? `chip on track-${item.id}` : `chip track-${item.id}`}
              onClick={() => setTrack(item.id)}
            >
              {item.short}
              {count > 0 ? ` ${count}` : ""}
            </button>
          );
        })}
      </div>
      <ul className="concept-list">
        {items.map((item, index) => {
          const checked = progress.concepts[`${track}:${index}`] === true;
          function onRow(event: MouseEvent<HTMLLIElement>) {
            const target = event.target as HTMLElement;
            if (target.closest("a, input")) return;
            toggleConcept(track, index);
          }
          return (
            <li key={item} className={checked ? "concept done" : "concept"} onClick={onRow}>
              <span className="check">
                <input type="checkbox" checked={checked} onChange={() => toggleConcept(track, index)} aria-label={item} />
              </span>
              <TaskText text={item} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
