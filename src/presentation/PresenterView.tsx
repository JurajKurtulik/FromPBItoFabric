import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { sceneComponents } from "../scenes";
import { chapters, scenes, TOTAL } from "../content/scenes";
import { StillCtx } from "../motion/still";
import { AutoSteps } from "./AutoSteps";
import { openSync } from "./sync";

const pad = (n: number) => String(n).padStart(2, "0");
const clock = (s: number) => `${Math.floor(s / 60)}:${pad(s % 60)}`;
const clamp = (n: number) => Math.max(0, Math.min(TOTAL - 1, n));
const fromHash = () => { const m = location.hash.match(/^#\/(\d+)/); return m ? clamp(Number(m[1]) - 1) : 0; };

/** A slide rendered at any size: live (animates like the audience view) or still (fully built). */
function SlidePreview({ index, still }: { index: number; still?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.2);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1920));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const Scene = sceneComponents[index];
  return (
    <div className={"pv-slide" + (still ? " still" : "")} ref={box} aria-hidden="true">
      <div className="pv-stage" style={{ transform: `scale(${scale})` }}>
        <StillCtx.Provider value={Boolean(still)}>
          <section key={index} className={`scene scene-${index + 1}`}>
            <AutoSteps index={index} reduced={Boolean(still)}><Scene /></AutoSteps>
          </section>
        </StillCtx.Provider>
      </div>
    </div>
  );
}

/** Notes paragraph styling: transitions and presenter cues stand apart from the spoken text. */
function Para({ text }: { text: string }) {
  if (/^Transition:/.test(text)) return <p className="pv-transition">{text}</p>;
  if (/^(Presenter cue|Keep the qualifiers|Nuance|Note)\b/i.test(text)) return <p className="pv-cue">{text}</p>;
  return <p>{text}</p>;
}

/** The presenter window: current slide, next slide, notes, timers; stays in sync with the slides window. */
export default function PresenterView() {
  const [scene, setScene] = useState(fromHash);
  const [notes, setNotes] = useState<string[] | null>(null);
  const [lastSeen, setLastSeen] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [start, setStart] = useState(Date.now());
  const [pausedAt, setPausedAt] = useState<number | null>(null);
  const [slideStart, setSlideStart] = useState(Date.now());
  const [font, setFont] = useState(() => Number(localStorage.getItem("pv-font")) || 22);
  const sync = useRef<BroadcastChannel | null>(null);
  const notesBox = useRef<HTMLDivElement>(null);

  useEffect(() => { void import("../content/notes.json").then((m) => setNotes(m.default as string[])); }, []);
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(id); }, []);
  useEffect(() => { localStorage.setItem("pv-font", String(font)); }, [font]);

  // sync with the slides window
  useEffect(() => {
    const ch = openSync((m) => {
      if (m.t !== "state") return;
      setLastSeen(Date.now());
      setScene(m.scene);
    });
    sync.current = ch;
    const hello = () => ch?.postMessage({ t: "hello" });
    hello();
    const id = setInterval(hello, 2000);
    return () => { clearInterval(id); ch?.close(); };
  }, []);

  // per-slide bookkeeping: slide timer, address, title, notes scrolled to the top
  useEffect(() => {
    setSlideStart(Date.now());
    history.replaceState(null, "", `#/${scene + 1}`);
    document.title = `Presenter · ${scene + 1}/${TOTAL} · ${scenes[scene].title}`;
    notesBox.current?.scrollTo({ top: 0 });
  }, [scene]);

  const go = useCallback((n: number) => {
    const s = clamp(n);
    setScene(s);
    sync.current?.postMessage({ t: "goto", scene: s });
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
      if (e.target instanceof HTMLButtonElement && (e.key === " " || e.key === "Enter")) return;
      const k = e.key.toLowerCase();
      if (["arrowright", "arrowdown", "pagedown", " ", "enter"].includes(k)) { e.preventDefault(); go(scene + 1); }
      else if (["arrowleft", "arrowup", "pageup", "backspace"].includes(k)) { e.preventDefault(); go(scene - 1); }
      else if (k === "home") { e.preventDefault(); go(0); }
      else if (k === "end") { e.preventDefault(); go(TOTAL - 1); }
      else if (k === "+" || k === "=") setFont((f) => Math.min(34, f + 2));
      else if (k === "-") setFont((f) => Math.max(14, f - 2));
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [scene, go]);

  const connected = now - lastSeen < 5000;
  const elapsed = Math.max(0, Math.floor(((pausedAt ?? now) - start) / 1000));
  const onSlide = Math.max(0, Math.floor((now - slideStart) / 1000));
  const raw = notes?.[scene] ?? "";
  const header = raw.match(/^\[([^\]]*)\]\s*/);
  const target = header?.[1].match(/indicative time (\d+):(\d+)/);
  const targetS = target ? Number(target[1]) * 60 + Number(target[2]) : 0;
  const body = (header ? raw.slice(header[0].length) : raw).split(/\n\n+/).filter(Boolean);
  const ch = chapters[scenes[scene].chapter - 1];
  const next = scene + 1 < TOTAL ? scene + 1 : null;

  const togglePause = () => {
    if (pausedAt === null) setPausedAt(Date.now());
    else { setStart((s) => s + (Date.now() - pausedAt)); setPausedAt(null); }
  };
  const reset = () => { setStart(Date.now()); setPausedAt(null); setSlideStart(Date.now()); };

  return (
    <div className="presenter" style={{ ["--ch" as string]: ch.color }}>
      <header className="pv-top">
        <div className="pv-pos">
          <b>{pad(scene + 1)}</b><span> / {TOTAL}</span>
          <em>{ch.name}</em>
        </div>
        <div className={"pv-sync" + (connected ? " on" : "")} role="status">
          <i />{connected ? "In sync with the slides" : "Slides window not connected: open the deck in this browser"}
        </div>
        <div className="pv-timers">
          <div className="pv-elapsed" aria-label="Elapsed time"><small>Elapsed</small>{clock(elapsed)}</div>
          <button onClick={togglePause}>{pausedAt === null ? "Pause" : "Resume"}</button>
          <button onClick={reset}>Reset</button>
          <div className="pv-clock" aria-label="Time of day">{new Date(now).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
        </div>
      </header>

      <aside className="pv-left">
        <div className="pv-label">Now</div>
        <SlidePreview index={scene} />
        <div className="pv-label">Next{next !== null && <span> · {pad(next + 1)} {scenes[next].title}</span>}</div>
        {next !== null ? <div className="pv-next"><SlidePreview index={next} still /></div> : <div className="pv-end">End of presentation</div>}
      </aside>

      <main className="pv-notes">
        <div className="pv-notes-head">
          <h1>{scenes[scene].title}</h1>
          <div className="pv-notes-meta">
            <span className={targetS && onSlide > targetS ? "over" : ""}>On this slide {clock(onSlide)}{targetS ? ` · aim ${clock(targetS)}` : ""}</span>
            <span className="pv-font">
              <button onClick={() => setFont((f) => Math.max(14, f - 2))} aria-label="Smaller notes text">A−</button>
              <button onClick={() => setFont((f) => Math.min(34, f + 2))} aria-label="Larger notes text">A+</button>
            </span>
          </div>
        </div>
        <div className="pv-notes-text" ref={notesBox} style={{ fontSize: font }}>
          {notes ? body.map((p, i) => <Para key={i} text={p} />) : <p>Loading notes…</p>}
        </div>
      </main>

      <footer className="pv-bottom">
        <button className="pv-nav" onClick={() => go(scene - 1)} disabled={scene === 0}>← Previous</button>
        <span>→ / Space / PageDown next · ← / PageUp back · + / − notes size · works with a presentation clicker when this window is focused</span>
        <button className="pv-nav primary" onClick={() => go(scene + 1)} disabled={scene === TOTAL - 1}>Next →</button>
      </footer>
    </div>
  );
}
