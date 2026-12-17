import { useCallback, useEffect, useRef, useState } from "react";
import { scenes, TOTAL } from "../content/scenes";

export type OverlayKind = "notes" | "overview" | null;
export const presenterMode = new URLSearchParams(location.search).has("presenter");

const clampScene = (n: number) => Math.max(0, Math.min(TOTAL - 1, n));
const parseHash = (): [number, number] => {
  const m = location.hash.match(/^#\/(\d+)(?:\/(\d+))?$/);
  if (!m) return [0, 0];
  const s = clampScene(Number(m[1]) - 1);
  const b = m[2] ? Math.max(0, Math.min(scenes[s].beats - 1, Number(m[2]) - 1)) : 0;
  return [s, b];
};
const hashFor = (s: number, b: number) => (b > 0 ? `#/${s + 1}/${b + 1}` : `#/${s + 1}`);

export function useNavigation() {
  const [[scene, beat], setPos] = useState<[number, number]>(parseHash);
  const [direction, setDirection] = useState(1);
  const [overlay, setOverlay] = useState<OverlayKind>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [notice, setNotice] = useState("");
  const pos = useRef<[number, number]>([scene, beat]);
  pos.current = [scene, beat];

  const go = useCallback((s: number, b = 0) => {
    const ns = clampScene(s);
    const nb = Math.max(0, Math.min(scenes[ns].beats - 1, b));
    setDirection(ns >= pos.current[0] ? 1 : -1);
    setPos([ns, nb]);
    history.replaceState(null, "", hashFor(ns, nb));
  }, []);

  const next = useCallback(() => {
    const [s, b] = pos.current;
    if (b < scenes[s].beats - 1) go(s, b + 1);
    else if (s < TOTAL - 1) go(s + 1, 0);
  }, [go]);
  const prev = useCallback(() => {
    const [s, b] = pos.current;
    if (b > 0) go(s, b - 1);
    else if (s > 0) go(s - 1, scenes[s - 1].beats - 1); // entering backwards: fully built
  }, [go]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setNotice("Fullscreen is unavailable here. Use the browser's fullscreen control.");
      setTimeout(() => setNotice(""), 4000);
    }
  }, []);

  useEffect(() => {
    const onHash = () => {
      const [s, b] = parseHash();
      setPos([s, b]);
    };
    const onFull = () => setFullscreen(Boolean(document.fullscreenElement));
    addEventListener("hashchange", onHash);
    document.addEventListener("fullscreenchange", onFull);
    if (!location.hash) history.replaceState(null, "", hashFor(scene, beat));
    return () => {
      removeEventListener("hashchange", onHash);
      document.removeEventListener("fullscreenchange", onFull);
    };
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const k = e.key.toLowerCase();
      if (k === "escape") {
        setOverlay(null);
        if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
        return;
      }
      if (e.repeat) return;
      if (k === "o" || (k === "n" && presenterMode)) {
        e.preventDefault();
        const v = k === "n" ? "notes" : "overview";
        setOverlay((x) => (x === v ? null : v));
        return;
      }
      if (k === "f") {
        e.preventDefault();
        void toggleFullscreen();
        return;
      }
      if (overlay === "overview") return;
      if (["arrowright", "arrowdown", "pagedown", " ", "enter"].includes(k)) {
        if (e.target instanceof HTMLButtonElement && (k === " " || k === "enter")) return;
        e.preventDefault();
        next();
      } else if (["arrowleft", "arrowup", "pageup", "backspace"].includes(k)) {
        e.preventDefault();
        prev();
      } else if (k === "home") {
        e.preventDefault();
        go(0);
      } else if (k === "end") {
        e.preventDefault();
        go(TOTAL - 1, scenes[TOTAL - 1].beats - 1);
      }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [overlay, next, prev, go, toggleFullscreen]);

  return { scene, beat, direction, go, next, prev, overlay, setOverlay, fullscreen, toggleFullscreen, notice };
}
