import { useEffect, useState } from "react";
import type { TrackId } from "../data/plan";
import { trackById } from "../data/plan";
import { chicagoToday } from "../lib/dates";
import type { Segment } from "../lib/linkify";
import { linkify } from "../lib/linkify";

export function useTitle(title: string) {
  useEffect(() => {
    document.title = title === "Today" ? "Today · Faddo Prep" : `${title} · Faddo Prep`;
  }, [title]);
}

export function useChicagoToday(): string {
  const [iso, setIso] = useState(() => chicagoToday());
  useEffect(() => {
    const update = () => setIso(chicagoToday());
    const id = window.setInterval(update, 30000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return iso;
}

export function Badge({ track }: { track: TrackId }) {
  return <span className={`badge track-${track}`}>{trackById[track].short}</span>;
}

export function Ring({ value }: { value: number }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(1, value));
  return (
    <svg className="ring" viewBox="0 0 120 120" aria-hidden="true">
      <circle className="ring-track" cx="60" cy="60" r={radius} />
      <circle
        className="ring-value"
        cx="60"
        cy="60"
        r={radius}
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={circumference * (1 - clamped)}
        transform="rotate(-90 60 60)"
      />
    </svg>
  );
}

export function TaskText({ text }: { text: string }) {
  const parts: Segment[] = linkify(text);
  return (
    <span className="task-text">
      {parts.map((part, index) =>
        part.href ? (
          <a key={index} href={part.href} target="_blank" rel="noreferrer">
            {part.text}
          </a>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </span>
  );
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn quiet"
      onClick={() => {
        void navigator.clipboard.writeText(text).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        });
      }}
    >
      {copied ? "Copied" : label}
    </button>
  );
}
