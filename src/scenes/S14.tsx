import { C, Chip, Dot, G, Icon, Light, Plate, S, Shade, Svg, T, Thread, flowD, px } from "../visuals/kit";

const W = 13.333, H = 7.5, HY = 0.6404 * H;

/** 14 — One lake, many shores: the woven horizon shimmers; shared tables float down onto OneLake. */
export default function S14() {
  const ol = [W / 2, 5.55] as const, tc = [W / 2, 3.62] as const, ext = [1.0, 3.05] as const;
  const deps: [string, number][] = [["Sales", tc[0] - 1.7], ["Finance", tc[0]], ["Logistics", tc[0] + 1.7]];
  const erx = 1.75, ery = 0.62, dotY = 2.55;
  // a point on the ellipse's upper edge, and a vertical S-curve from a dot's centre down to it
  const rim = (x: number): [number, number] => [x, tc[1] - ery * Math.sqrt(Math.max(0, 1 - ((x - tc[0]) / erx) ** 2))];
  const drop = (x: number) => {
    const [ex, ey] = rim(tc[0] + (x - tc[0]) * 0.42), k = (ey - dotY) * 0.55;
    return `M${px(x)} ${px(dotY)}C${px(x)} ${px(dotY + k)} ${px(ex)} ${px(ey - k)} ${px(ex)} ${px(ey)}`;
  };
  return (
    <>
      <Light base="#06121A" glows={[
        { x: ol[0], y: ol[1], rx: 1.6, ry: 0.9, c: C.cyan, a: 0.34 },
        { x: ol[0], y: HY, rx: 6.5, ry: 0.5, c: C.mint, a: 0.12 },
        { x: ol[0], y: 3.1, rx: 2.4, ry: 1.3, c: C.gTeal, a: 0.7 },
      ]} />
      <Plate src="b4" op={0.8} shimmer d0={0.1} />
      <Shade items={[{ x: 2.6, y: 7.08, rx: 2.6, ry: 0.28, a: 0.85 }, { x: 12.4, y: 7.08, rx: 0.7, ry: 0.28, a: 0.85 },
        { x: 2.65, y: HY + 1.25, rx: 1.9, ry: 0.55, a: 0.6 }, { x: W - 2.65, y: HY + 1.25, rx: 1.9, ry: 0.55, a: 0.6 }, { x: W / 2, y: 6.45, rx: 2.9, ry: 0.45, a: 0.5 }]} />
      <Svg>
        <Thread d={flowD([tc[0], tc[1] + ery], [ol[0], ol[1] - 0.55])} c={C.mint} w={1.8} d0={1.6} pulse={2} pulseDur={2.6} pulseColor={C.mint} />
        <defs>
          <radialGradient id="s14pool" cx={px(tc[0])} cy={px(tc[1])} r={px(erx)} gradientTransform={`translate(0 ${px(tc[1])}) scale(1 ${ery / erx}) translate(0 ${-px(tc[1])})`} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={C.mint} stopOpacity="0.16" />
            <stop offset="0.75" stopColor={C.teal} stopOpacity="0.07" />
            <stop offset="1" stopColor={C.teal} stopOpacity="0.02" />
          </radialGradient>
          <linearGradient id="s14rim" x1={px(tc[0] - erx)} x2={px(tc[0] + erx)} y1="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={C.mint} stopOpacity="0.25" />
            <stop offset="0.5" stopColor={C.mint} stopOpacity="0.85" />
            <stop offset="1" stopColor={C.mint} stopOpacity="0.25" />
          </linearGradient>
        </defs>
        <G d0={1.1} from="scale" origin={[tc[0], tc[1]]}>
          <ellipse cx={px(tc[0])} cy={px(tc[1])} rx={px(erx)} ry={px(ery)} fill="url(#s14pool)" />
          <ellipse cx={px(tc[0])} cy={px(tc[1])} rx={px(erx)} ry={px(ery)} fill="none" stroke={C.mint} strokeWidth={8} opacity={0.18} filter="url(#glow4)" />
          <ellipse cx={px(tc[0])} cy={px(tc[1])} rx={px(erx)} ry={px(ery)} fill="none" stroke="url(#s14rim)" strokeWidth={1.6} />
          <ellipse cx={px(tc[0])} cy={px(tc[1])} rx={px(erx)} ry={px(ery)} fill="none" stroke="#E6FFF6" strokeOpacity={0.55} strokeWidth={2} strokeDasharray="1 9" strokeLinecap="round" className="dash-flow" style={{ animationDuration: "7s" }} />
        </G>
        {deps.map(([, x], i) => (
          <g key={i}>
            <Thread d={drop(x)} c={C.gold} w={1.3} op={0.85} d0={2.05 + i * 0.15} dur={0.9} pulse={1} pulseDur={2.6} pulseColor="#FFE58A" />
            <Dot x={x} y={dotY} r={0.065} c={C.gold} glow={C.gold} d0={1.9 + i * 0.15} />
            <Dot x={rim(tc[0] + (x - tc[0]) * 0.42)[0]} y={rim(tc[0] + (x - tc[0]) * 0.42)[1]} r={0.03} c="#FFE58A" d0={2.8 + i * 0.15} />
          </g>
        ))}
        <Thread d={flowD([2.65 + 0.4, HY + 0.32], [ol[0] - 0.6, ol[1]])} c={C.cyan} w={1.3} op={0.7} d0={1.0} pulse={1} pulseDur={3.4} />
        <Thread d={flowD([W - 2.65 - 0.4, HY + 0.32], [ol[0] + 0.6, ol[1]])} c={C.cyan} w={1.3} op={0.7} d0={1.1} pulse={1} pulseDur={3.4} />
        <Thread d={`M${px(2.4)} ${px(HY + 0.05)}C${px(2.0)} ${px(HY - 0.6)} ${px(1.3)} ${px(3.7)} ${px(ext[0] + 0.1)} ${px(ext[1] + 0.28)}`} c={C.mint} w={1.5} dash="10 8" arrow d0={2.6} />
        <G d0={2.7} from="scale" origin={[ext[0], ext[1]]}>
          <circle cx={px(ext[0])} cy={px(ext[1])} r={px(0.26)} fill="none" stroke={C.ice} strokeWidth={2} strokeDasharray="2 6" />
          <ellipse cx={px(ext[0])} cy={px(ext[1] - 0.08)} rx={px(0.11)} ry={px(0.035)} fill="none" stroke={C.ice} strokeWidth={2} />
          <path d={`M${px(ext[0] - 0.11)} ${px(ext[1] - 0.08)}L${px(ext[0] - 0.11)} ${px(ext[1] + 0.08)}C${px(ext[0] - 0.11)} ${px(ext[1] + 0.13)} ${px(ext[0] + 0.11)} ${px(ext[1] + 0.13)} ${px(ext[0] + 0.11)} ${px(ext[1] + 0.08)}L${px(ext[0] + 0.11)} ${px(ext[1] - 0.08)}`} fill="none" stroke={C.ice} strokeWidth={2} />
        </G>
      </Svg>
      <T x={0.6} y={0.6} w={8} s={26} f="light" lh={1.05} d={0.1}><S c={C.mint} f="semi" s={54}>OneLake</S><br />A shared foundation for your business data</T>
      <Chip x={tc[0] - 0.78} y={tc[1]} minW={1.45} s={16} h={0.42} glow d={1.2} from="down">Customers</Chip>
      <Chip x={tc[0] + 0.78} y={tc[1]} minW={1.45} s={16} h={0.42} glow d={1.35} from="down">Products</Chip>
      <T x={tc[0] + 1.85} y={tc[1] + 0.1} w={2.6} s={16} c={C.mint} d={1.6}>Permissions still apply</T>
      {deps.map(([n, x], i) => <T key={n} x={x - 0.8} y={2.13} w={1.6} s={16} al="center" d={2.4 + i * 0.15}>{n}</T>)}
      <div className="float-y" style={{ position: "absolute", inset: 0 }}>
        <Icon k="onelake" x={ol[0]} y={ol[1]} size={1.05} d={0.5} dur={1.4} glow="#46C8DCCC" />
      </div>
      <T x={ol[0] - 2.6} y={ol[1] + 0.62} w={5.2} s={16} al="center" lh={1.05} d={0.8}><S f="semi" c={C.white} s={20}>OneLake</S><br />The organization-wide, logical data lake in Fabric</T>
      {([["lakehouse", 2.65, "Lakehouse", "Files and tables", "flexible engineering & notebooks"], ["warehouse", W - 2.65, "Warehouse", "Structured analytical tables", "SQL-first experience"]] as const).map(([ic, x, n, d1, d2], i) => (
        <div key={n}>
          <Icon k={ic} x={x} y={HY + 0.32} size={0.62} d={0.9 + i * 0.15} />
          <T x={x - 1.8} y={HY + 0.75} w={3.6} s={16} al="center" lh={1.05} d={1.0 + i * 0.15}><S f="semi" c={C.white} s={20}>{n}</S><br />{d1}<br /><S c="#C9CED3">{d2}</S></T>
        </div>
      ))}
      <T x={1.45} y={2.42} w={3.2} s={16} lh={1.05} d={2.8}><S f="semi" c={C.mint} s={18}>Shortcut</S><br />Reference supported data<br />without copying it</T>
    </>
  );
}
