import { C, Dot, G, Headline, Light, S, Svg, T, px } from "../visuals/kit";

/** 07 — The listening instrument: a sonar sweep crosses the dial and the signals light up. */
export default function S07() {
  const W = 13.333, cx = W / 2, cy = 7.25, R = 4.75, hub = 1.75;
  const sectors: [string, (string | null)[], number[]][] = [
    ["Business", ["Slow decisions", "Inconsistent KPIs", "Demand for AI"], [152, 167, 146]],
    ["Technology", ["Refresh bottlenecks", "Duplicated data", "More systems"], [125, 131, 120]],
    ["Process", ["Reliance on one person", "Fragile hand-offs", "Manual exports"], [90, 97, 84]],
    ["Governance", ["Unclear ownership", "Lineage", "Access"], [55, 50, 60]],
    ["Scale", [null, "Growing volume", "Concurrency"], [0, 13, 34]],
  ];
  const tiers = [4.3, 3.32, 2.38];
  const arc = (r: number) => `M${px(cx - r)} ${px(cy)}A${px(r)} ${px(r)} 0 0 1 ${px(cx + r)} ${px(cy)}`;
  // delay so each blip lights when the sweep passes it (sweep 180deg -> 0deg in 2.4s after 0.8s)
  const when = (ang: number) => 0.8 + ((180 - ang + 24) / 204) * 2.4;
  return (
    <>
      <Light base="#101010" glows={[
        { x: cx, y: 7.6, rx: 6.0, ry: 3.6, c: C.gNavy, a: 0.85 },
        { x: cx, y: 7.4, rx: 1.6, ry: 1.3, c: C.coral, a: 0.18 },
      ]} />
      <Headline s={40} w={8.4} d={0.1}>Recognizing the warning signs</Headline>
      <T x={8.2} y={0.98} w={4.53} s={18} c={C.grey} it al="right" lh={1.08} d={0.4}>Ask how they work today —<br />not whether they need a lakehouse.</T>
      <Svg>
        <defs>
          <radialGradient id="sonar" cx={px(cx)} cy={px(cy)} r={px(R)} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={C.coral} stopOpacity="0.0" />
            <stop offset="1" stopColor={C.coral} stopOpacity="0.22" />
          </radialGradient>
          <radialGradient id="hubFill" cx={px(cx)} cy={px(cy - 0.35)} r={px(hub)} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#3B1C29" />
            <stop offset="0.65" stopColor="#21141B" />
            <stop offset="1" stopColor="#181015" />
          </radialGradient>
          <linearGradient id="hubRim" x1="0" y1={px(cy - hub)} x2="0" y2={px(cy)} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={C.coral} />
            <stop offset="1" stopColor={C.coral} stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <G d0={0.2}>
          <path d={arc(R)} fill="none" stroke={C.ice} strokeOpacity={0.6} strokeWidth={2.5} />
          {[2.85, 3.8].map((r) => <path key={r} d={arc(r)} fill="none" stroke={C.ice} strokeOpacity={0.25} strokeWidth={1.5} />)}
          {[1, 2, 3, 4].map((i) => {
            const a = (i * 36 * Math.PI) / 180;
            return <line key={i} x1={px(cx + hub * Math.cos(a))} y1={px(cy - hub * Math.sin(a))} x2={px(cx + R * Math.cos(a))} y2={px(cy - R * Math.sin(a))} stroke={C.ice} strokeOpacity={0.35} strokeWidth={1.5} />;
          })}
        </G>
        {/* the sweeping beam */}
        <g className="sonar" style={{ transformOrigin: `${px(cx)}px ${px(cy)}px` }}>
          <path d={`M${px(cx)} ${px(cy)}L${px(cx - R)} ${px(cy)}A${px(R)} ${px(R)} 0 0 1 ${px(cx - R * Math.cos(0.42))} ${px(cy - R * Math.sin(0.42))}Z`} fill="url(#sonar)" />
          <line x1={px(cx)} y1={px(cy)} x2={px(cx - R * Math.cos(0.42))} y2={px(cy - R * Math.sin(0.42))} stroke={C.coral} strokeOpacity={0.7} strokeWidth={2.5} />
        </g>
        <G d0={0.4} from="scale" origin={[cx, cy]}>
          {/* the hub: a true circle rising from the dial's base — soft breathing halo, tinted core, fine inner ring */}
          <circle cx={px(cx)} cy={px(cy)} r={px(hub + 0.06)} fill="none" stroke={C.coral} strokeWidth={14} filter="url(#glow10)" className="breathe" opacity={0.35} />
          <circle cx={px(cx)} cy={px(cy)} r={px(hub)} fill="url(#hubFill)" stroke="url(#hubRim)" strokeWidth={2.5} />
          <circle cx={px(cx)} cy={px(cy)} r={px(hub - 0.13)} fill="none" stroke={C.coral} strokeOpacity={0.22} strokeWidth={1.2} />
        </G>
        {sectors.map(([, sig, angs]) => sig.map((t, ti) => {
          if (!t) return null;
          const a = (angs[ti] * Math.PI) / 180;
          return <Dot key={t} x={cx + tiers[ti] * Math.cos(a)} y={cy - tiers[ti] * Math.sin(a)} r={0.05} c={C.coral} glow={C.coral} pulse d0={when(angs[ti])} />;
        }))}
      </Svg>
      <T x={cx - 1.5} y={cy - 1.22} w={3.0} s={20} f="semi" c={C.white} al="center" lh={1.08} d={0.7}>Signals,<br /><S c={C.coral}>not prescriptions</S></T>
      {sectors.map(([name, sig, angs], si) => {
        const mid = 180 - (si * 36 + 18), am = (mid * Math.PI) / 180;
        const nx = cx + (R + 0.32) * Math.cos(am), ny = cy - (R + 0.32) * Math.sin(am);
        const nw = 1.9;
        const x = Math.max(0.6, Math.min(12.73 - nw, Math.cos(am) < -0.3 ? nx - nw : Math.cos(am) > 0.3 ? nx : nx - nw / 2));
        const al = Math.cos(am) < -0.3 ? "right" : Math.cos(am) > 0.3 ? "left" : "center";
        return (
          <div key={name}>
            <T x={x} y={ny - 0.42} w={nw} s={20} f="semi" c={C.white} al={al} d={when(mid) - 0.3}>{name}</T>
            {sig.map((t, ti) => {
              if (!t) return null;
              const a = (angs[ti] * Math.PI) / 180;
              const sx = cx + tiers[ti] * Math.cos(a), sy = cy - tiers[ti] * Math.sin(a);
              return <T key={t} x={sx - 1.3} y={sy - 0.38} w={2.6} s={16} al="center" wrap={false} d={when(angs[ti]) + 0.1}>{t}</T>;
            })}
          </div>
        );
      })}
    </>
  );
}
