import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const PALETTES: Record<number, string[]> = {
  1: ["#F2C811", "#FFE58A", "#CFD8E3"],
  2: ["#E77A9A", "#CFD8E3", "#9AA3AD"],
  3: ["#78E5BF", "#42B3AD", "#BFF7E4"],
  4: ["#46C8DC", "#42B3AD", "#78E5BF"],
  5: ["#9472C9", "#C4B0EC", "#4598D0"],
  6: ["#4598D0", "#46C8DC", "#9AA3AD"],
  7: ["#42B3AD", "#4598D0", "#9472C9", "#E77A9A", "#F2C811"],
};

function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** Quiet drifting motes, tinted by chapter. Capped count, DPR <= 2, paused when hidden. */
export function AmbientField({ chapter }: { chapter: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const cv = ref.current;
    const c = cv?.getContext("2d");
    if (!cv || !c) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = 1920 * dpr;
    cv.height = 1080 * dpr;
    c.scale(dpr, dpr);
    const rnd = seeded(4242 + chapter);
    const pal = PALETTES[chapter];
    const count = chapter === 6 ? 40 : 90;
    const P = Array.from({ length: count }, () => ({
      x: rnd() * 1920, y: rnd() * 1080, r: 0.6 + rnd() * 1.6, sp: 0.2 + rnd() * 0.8,
      ph: rnd() * 6.28, a: 0.12 + rnd() * 0.4, col: pal[Math.floor(rnd() * pal.length)],
    }));
    let raf = 0, t = 0, last = 0;
    const paint = (now: number) => {
      t += last ? Math.min(now - last, 50) / 1000 : 0;
      last = now;
      c.clearRect(0, 0, 1920, 1080);
      for (const p of P) {
        const x = (p.x + t * 6 * p.sp + Math.sin(t * 0.1 + p.ph) * 12 + 1920) % 1920;
        const y = (p.y - t * 3 * p.sp + Math.sin(t * 0.15 + p.ph) * 14 + 1080 * 4) % 1080;
        const a = p.a * (0.65 + 0.35 * Math.sin(t * 0.6 + p.ph));
        c.fillStyle = p.col;
        c.globalAlpha = a * 0.12;
        c.beginPath(); c.arc(x, y, p.r * 4, 0, 6.283); c.fill();
        c.globalAlpha = a;
        c.beginPath(); c.arc(x, y, p.r, 0, 6.283); c.fill();
      }
      if (!reduced && !document.hidden) raf = requestAnimationFrame(paint);
    };
    const vis = () => { cancelAnimationFrame(raf); last = 0; if (!document.hidden && !reduced) raf = requestAnimationFrame(paint); };
    document.addEventListener("visibilitychange", vis);
    paint(0);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", vis); };
  }, [chapter, reduced]);
  return <canvas ref={ref} className="ambient" aria-hidden="true" />;
}
