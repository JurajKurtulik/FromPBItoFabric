import { useCallback, useEffect, useRef, useState } from "react";
import { TOTAL } from "../content/scenes";
import { openSync, presenterUrl } from "./sync";

export type OverlayKind = "notes" | "overview" | null;
export const presenterMode = new URLSearchParams(location.search).has("presenter");

const clampScene = (n: number) => Math.max(0, Math.min(TOTAL - 1, n));
const parseHash = (): number => {
  const m = location.hash.match(/^#\/(\d+)/);
  return m ? clampScene(Number(m[1]) - 1) : 0;
};
const hashFor = (s: number) => `#/${s + 1}`;

export function useNavigation() {
  const [scene, setScene] = useState<number>(parseHash);
  const [direction, setDirection] = useState(1);
  const [overlay, setOverlay] = useState<OverlayKind>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [notice, setNotice] = useState("");
  const pos = useRef(scene);
  pos.current = scene;

  const go = useCallback((s: number) => {
    const ns = clampScene(s);
    if (ns === pos.current) return;
    setDirection(ns > pos.current ? 1 : -1);
    setScene(ns);
    history.replaceState(null, "", hashFor(ns));
  }, []);

  const next = useCallback(() => go(pos.current + 1), [go]);
  const prev = useCallback(() => go(pos.current - 1), [go]);

  // presenter window: report the slide on screen, follow its navigation
  const sync = useRef<BroadcastChannel | null>(null);
  useEffect(() => {
    const ch = openSync((m) => {
      if (m.t === "goto") go(m.scene);
      else if (m.t === "hello") ch?.postMessage({ t: "state", scene: pos.current });
    });
    sync.current = ch;
    return () => ch?.close();
  }, [go]);
  useEffect(() => { sync.current?.postMessage({ t: "state", scene }); }, [scene]);

  const openPresenter = useCallback(() => {
    const w = window.open(presenterUrl(), "from-pbi-to-fabric-presenter", "popup,width=1360,height=860");
    if (!w) {
      setNotice("Pop-up blocked: allow pop-ups for this site, or open the same address with ?view=presenter in a new window.");
      setTimeout(() => setNotice(""), 7000);
    } else w.focus();
  }, []);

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
      const s = parseHash();
      setDirection(s >= pos.current ? 1 : -1);
      setScene(s);
    };
    const onFull = () => setFullscreen(Boolean(document.fullscreenElement));
    addEventListener("hashchange", onHash);
    document.addEventListener("fullscreenchange", onFull);
    if (!location.hash) history.replaceState(null, "", hashFor(scene));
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
      if (k === "p" && presenterMode) {
        e.preventDefault();
        openPresenter();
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
        go(TOTAL - 1);
      }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [overlay, next, prev, go, toggleFullscreen, openPresenter]);

  return { scene, direction, go, next, prev, overlay, setOverlay, fullscreen, toggleFullscreen, openPresenter, notice };
}
