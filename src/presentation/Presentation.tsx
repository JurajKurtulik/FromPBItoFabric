import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { sceneComponents } from "../scenes";
import { chapters, scenes, TOTAL } from "../content/scenes";
import { AmbientField } from "../motion/AmbientField";
import { BeatCtx, EASE } from "../visuals/kit";
import { presenterMode, useNavigation } from "./useNavigation";
import { NotesOverlay, Overlay, useTimer } from "./Overlay";

const pad = (n: number) => String(n).padStart(2, "0");

/** Plays a scene's build steps on their own, at the times listed in scenes.ts. */
function AutoSteps({ index, reduced, children }: { index: number; reduced: boolean; children: ReactNode }) {
  const times = scenes[index].steps ?? [];
  const [step, setStep] = useState(reduced ? times.length : 0);
  useEffect(() => {
    if (reduced) { setStep(times.length); return; }
    const timers = times.map((t, i) => setTimeout(() => setStep((s) => Math.max(s, i + 1)), t * 1000));
    return () => timers.forEach(clearTimeout);
  }, [index, reduced]);
  return <BeatCtx.Provider value={step}>{children}</BeatCtx.Provider>;
}

export default function Presentation() {
  const nav = useNavigation();
  const { scene, direction, overlay, setOverlay } = nav;
  const reduced = useReducedMotion();
  const [scale, setScale] = useState(() => Math.min(innerWidth / 1920, innerHeight / 1080));
  const [active, setActive] = useState(true);
  const elapsed = useTimer();
  const Scene = sceneComponents[scene];
  const ch = chapters[scenes[scene].chapter - 1];

  useEffect(() => {
    const resize = () => setScale(Math.min(innerWidth / 1920, innerHeight / 1080));
    addEventListener("resize", resize);
    return () => removeEventListener("resize", resize);
  }, []);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const wake = () => { setActive(true); clearTimeout(timer); timer = setTimeout(() => setActive(false), 2500); };
    wake();
    addEventListener("pointermove", wake);
    addEventListener("keydown", wake);
    return () => { clearTimeout(timer); removeEventListener("pointermove", wake); removeEventListener("keydown", wake); };
  }, []);
  useEffect(() => { document.title = `${scene + 1}/${TOTAL} · ${scenes[scene].title}`; }, [scene]);

  // click / tap on the stage advances (left fifth goes back)
  const onStageClick = (e: React.MouseEvent) => {
    if (overlay) return;
    if (e.clientX < innerWidth * 0.2) nav.prev(); else nav.next();
  };

  return (
    <div className={"viewport" + (!active && !overlay ? " idle" : "")} style={{ ["--ch" as string]: ch.color }}>
      <main className="stage" style={{ transform: `translate(-50%,-50%) scale(${scale})` }} aria-label="Beyond Power BI presentation"
        inert={overlay ? true : undefined} onClick={onStageClick}>
        <AmbientField chapter={ch.n} />
        <AnimatePresence initial={false} mode="sync" custom={direction}>
          <motion.section key={scene} className={`scene scene-${scene + 1}`} aria-label={`Slide ${scene + 1}: ${scenes[scene].title}`}
            custom={direction}
            initial={reduced ? false : { opacity: 0, scale: 1.015, x: 40 * direction }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.985, x: -30 * direction, transition: { duration: 0.6, ease: EASE } }}
            transition={{ duration: reduced ? 0 : 0.9, ease: EASE }}>
            <AutoSteps index={scene} reduced={Boolean(reduced)}><Scene /></AutoSteps>
          </motion.section>
        </AnimatePresence>
        {scene > 0 && scene < TOTAL - 1 && (
          <div className="chapter-mark" aria-hidden="true">
            <div className="dots">{chapters.map((c) => <i key={c.n} className={c.n === ch.n ? "on" : ""} />)}</div>
            <span>{ch.name}</span>
            <b>{pad(scene + 1)}</b>
          </div>
        )}
      </main>

      <nav className={"navigation" + (!active ? " dim" : "")} aria-label="Presentation controls" inert={overlay ? true : undefined}>
        <button aria-label="Previous" disabled={scene === 0} onClick={nav.prev}>←</button>
        <span aria-live="polite" className="counter"><b>{pad(scene + 1)}</b> / {TOTAL}<em>{ch.name}</em></span>
        <button aria-label="Next" disabled={scene === TOTAL - 1} onClick={nav.next}>→</button>
        <div className="nav-extra">
          <button onClick={() => setOverlay("overview")} aria-label="Overview (O)">Overview</button>
          {presenterMode && <button onClick={() => setOverlay("notes")} aria-label="Speaker notes (N)">Notes</button>}
          <button onClick={() => void nav.toggleFullscreen()} aria-label="Toggle fullscreen (F)">{nav.fullscreen ? "Exit full screen" : "Full screen"}</button>
        </div>
      </nav>
      <div className="progress" role="progressbar" aria-label="Presentation progress" aria-valuemin={1} aria-valuemax={TOTAL} aria-valuenow={scene + 1}>
        <div style={{ width: `${((scene + 1) / TOTAL) * 100}%` }} />
      </div>

      {overlay === "notes" && presenterMode && <NotesOverlay index={scene} elapsed={elapsed} close={() => setOverlay(null)} />}
      {overlay === "overview" && (
        <Overlay title="Overview" close={() => setOverlay(null)} wide>
          <h2>Beyond Power BI <span>· Unlocking the Microsoft Fabric Opportunity</span></h2>
          <p className="shortcut-help">→ / Space: next · ← back · Home / End · F full screen · O overview{presenterMode ? " · N notes" : ""} · Esc close</p>
          <div className="overview-grid">
            {chapters.map((c) => (
              <section key={c.n} style={{ ["--c" as string]: c.color }}>
                <h3><i />{String(c.n).padStart(2, "0")} · {c.title}</h3>
                {scenes.map((s, i) => s.chapter === c.n && (
                  <button key={i} aria-current={i === scene ? "step" : undefined} onClick={() => { nav.go(i); setOverlay(null); }}>
                    <span>{pad(i + 1)}</span>{s.title}
                  </button>
                ))}
              </section>
            ))}
          </div>
        </Overlay>
      )}
      {nav.notice && <div role="status" className="notice">{nav.notice}</div>}
    </div>
  );
}
