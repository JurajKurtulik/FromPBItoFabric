export function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
export const deg = (d: number) => (d * Math.PI) / 180;

/** sample a Catmull-Rom spline (inches) into a dense polyline — mirrors kit.spline */
export function sampleSpline(pts: [number, number][], n = 180, t = 0.5): [number, number][] {
  const out: [number, number][] = [];
  const per = Math.max(2, Math.ceil(n / (pts.length - 1)));
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const b = [p1, [p1[0] + ((p2[0] - p0[0]) * t) / 3, p1[1] + ((p2[1] - p0[1]) * t) / 3], [p2[0] - ((p3[0] - p1[0]) * t) / 3, p2[1] - ((p3[1] - p1[1]) * t) / 3], p2];
    for (let j = i ? 1 : 0; j <= per; j++) {
      const u = j / per, v = 1 - u;
      out.push([0, 1].map((d) => v * v * v * b[0][d] + 3 * v * v * u * b[1][d] + 3 * v * u * u * b[2][d] + u * u * u * b[3][d]) as [number, number]);
    }
  }
  return out;
}
