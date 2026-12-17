import { useEffect, useState, type ReactNode } from "react";
import { scenes } from "../content/scenes";
import { BeatCtx } from "../visuals/kit";

/** Plays a scene's build steps on their own, at the times listed in scenes.ts. */
export function AutoSteps({ index, reduced, children }: { index: number; reduced: boolean; children: ReactNode }) {
  const times = scenes[index].steps ?? [];
  const [step, setStep] = useState(reduced ? times.length : 0);
  useEffect(() => {
    if (reduced) { setStep(times.length); return; }
    const timers = times.map((t, i) => setTimeout(() => setStep((s) => Math.max(s, i + 1)), t * 1000));
    return () => timers.forEach(clearTimeout);
  }, [index, reduced]);
  return <BeatCtx.Provider value={step}>{children}</BeatCtx.Provider>;
}
