import { useEffect, useRef, useState, type ReactNode } from "react";
import { scenes } from "../content/scenes";

export function Overlay({ title, close, children, wide }: { title: string; close: () => void; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLButtonElement>("button")?.focus();
    return () => prev?.focus();
  }, []);
  return (
    <div className="overlay-scrim" onClick={close}>
      <div className={"overlay" + (wide ? " wide" : "")} role="dialog" aria-modal="true" aria-label={title} ref={ref}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key !== "Tab") return;
          const items = ref.current?.querySelectorAll<HTMLElement>("button,[href]");
          if (!items?.length) return;
          const first = items[0], last = items[items.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }}>
        <button className="close-overlay" onClick={close} aria-label="Close">Close ×</button>
        {children}
      </div>
    </div>
  );
}

/** Speaker notes — only mounted in presenter mode (?presenter). Notes are loaded on demand. */
export function NotesOverlay({ index, beat, elapsed, close }: { index: number; beat: number; elapsed: number; close: () => void }) {
  const [notes, setNotes] = useState<string[] | null>(null);
  useEffect(() => { void import("../content/notes.json").then((m) => setNotes(m.default as string[])); }, []);
  const text = notes?.[index] ?? "Loading…";
  return (
    <Overlay title="Speaker notes" close={close}>
      <div className="notes-meta">
        {String(index + 1).padStart(2, "0")} / {scenes.length}
        {scenes[index].beats > 1 && <> · beat {beat + 1}/{scenes[index].beats}</>}
        {" · "}{Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")} elapsed
      </div>
      <h2>{scenes[index].title}</h2>
      <div className="notes-text">{text.split(/\n\n+/).map((p, i) => <p key={i}>{p}</p>)}</div>
      <footer>Next: {scenes[index + 1]?.title ?? "End of presentation"}</footer>
    </Overlay>
  );
}

export function useTimer() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => setS(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(id);
  }, []);
  return s;
}
