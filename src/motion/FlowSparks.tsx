import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const SPECTRUM = ["#F2C811", "#42B3AD", "#4598D0", "#9472C9", "#E77A9A"];
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function spectrum(t: number) {
  const s = Math.max(0, Math.min(0.999, t)) * (SPECTRUM.length - 1);
  const i = Math.floor(s), f = s - i;
  const a = hex(SPECTRUM[i]), b = hex(SPECTRUM[i + 1]);
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(",")})`;
}

/** Light streaming out of an origin point along fanned Bézier paths (gold -> spectrum).
 *  origin/spread in stage px. Used over the rendered weave so the cloth feels alive. */
export function FlowSparks({ ox, oy, count = 70, reach = 1300, down = 520, up = 300, delay = 1.2, intensity = 1 }:
  { ox: number; oy: number; count?: number; reach?: number; down?: number; up?: number; delay?: number; intensity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const cv = ref.current, c = cv?.getContext("2d");
    if (!cv || !c) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = 1920 * dpr; cv.height = 1080 * dpr; c.scale(dpr, dpr);
    let s = 911;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const lanes = Array.from({ length: 34 }, (_, i) => {
      const v = i / 33;                    // 0 = top strand, 1 = bottom strand
      const ex = ox + reach * (0.75 + 0.35 * rnd());
      const ey = oy - up + (up + down) * Math.pow(v, 1.25) + (rnd() - 0.5) * 40;
      return { p0: [ox, oy], p1: [ox + reach * 0.25, oy + (ey - oy) * 0.1], p2: [ox + reach * 0.55, ey - (ey - oy) * 0.15], p3: [ex, ey] };
    });
    const bez = (L: (typeof lanes)[0], t: number) => {
      const u = 1 - t;
      return [0, 1].map((k) => u * u * u * L.p0[k] + 3 * u * u * t * L.p1[k] + 3 * u * t * t * L.p2[k] + t * t * t * L.p3[k]);
    };
    const sparks = Array.from({ length: count }, () => ({ lane: Math.floor(rnd() * lanes.length), t: rnd(), sp: 0.05 + rnd() * 0.09, r: 0.8 + rnd() * 1.6 }));
    let raf = 0, last = 0, time = 0;
    const paint = (now: number) => {
      const dt = last ? Math.min(now - last, 50) / 1000 : 0;
      last = now; time += dt;
      c.clearRect(0, 0, 1920, 1080);
      const fadeIn = Math.max(0, Math.min(1, (time - delay) / 1.5));
      c.globalCompositeOperation = "lighter";
      for (const p of sparks) {
        p.t += p.sp * dt;
        if (p.t > 1) { p.t = 0; p.lane = Math.floor(rnd() * lanes.length); }
        const L = lanes[p.lane];
        const [x, y] = bez(L, p.t);
        const [tx, ty] = bez(L, Math.max(0, p.t - 0.035));
        const a = fadeIn * intensity * Math.sin(Math.PI * Math.min(1, p.t * 1.15)) * 0.9;
        if (a <= 0.01) continue;
        const col = spectrum(p.t);
        c.strokeStyle = col; c.globalAlpha = a * 0.45; c.lineWidth = p.r * 1.2; c.lineCap = "round";
        c.beginPath(); c.moveTo(tx, ty); c.lineTo(x, y); c.stroke();
        c.fillStyle = col; c.globalAlpha = a * 0.18;
        c.beginPath(); c.arc(x, y, p.r * 5, 0, 6.283); c.fill();
        c.globalAlpha = a; c.fillStyle = "#ffffff";
        c.beginPath(); c.arc(x, y, p.r * 0.8, 0, 6.283); c.fill();
      }
      if (!document.hidden) raf = requestAnimationFrame(paint);
    };
    const vis = () => { cancelAnimationFrame(raf); last = 0; if (!document.hidden) raf = requestAnimationFrame(paint); };
    document.addEventListener("visibilitychange", vis);
    raf = requestAnimationFrame(paint);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", vis); };
  }, [ox, oy, count, reach, down, up, delay, intensity, reduced]);
  return <canvas ref={ref} className="layer sparks" aria-hidden="true" />;
}
