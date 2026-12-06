import { useRef, useState } from "react";
import { chicagoToday } from "../lib/dates";
import { exportPayload, replaceProgress } from "../lib/progress";

export function DataPortability() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);

  function download() {
    const blob = new Blob([exportPayload()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `faddo-prep-${chicagoToday()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Downloaded. Put the file somewhere you can open on your other device.");
  }

  async function onFile(file: File) {
    try {
      const data = JSON.parse(await file.text()) as { version?: number; tasks?: unknown };
      if (data.version !== 1 || !data.tasks || typeof data.tasks !== "object") {
        setMessage("That file isn't a Faddo prep export.");
        return;
      }
      if (!window.confirm("Replace the progress on this device with this file?")) return;
      replaceProgress(data);
      setMessage("Imported. This browser now uses that file.");
    } catch {
      setMessage("Couldn't read that file.");
    }
  }

  return (
    <div className="portability">
      <div className="row">
        <button type="button" className="btn" onClick={download}>
          Export progress
        </button>
        <button type="button" className="btn" onClick={() => inputRef.current?.click()}>
          Import progress
        </button>
      </div>
      <input
        ref={inputRef}
        className="visually-hidden"
        type="file"
        accept="application/json,.json"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void onFile(file);
          event.target.value = "";
        }}
      />
      {message ? <p className="help">{message}</p> : <p className="help">Checks, stories, mock notes, and settings travel in one JSON file.</p>}
    </div>
  );
}
