import { C, Dot, G, Headline, Icon, Light, Plate, S, Shade, Svg, T, Thread, lineD, px, spline, type IconKey } from "../visuals/kit";

// isometric plane render: corners (normalised) from the Blender metadata
const M = { left: 0.0649, right: 0.9351, top: 0.0534, bottom: 0.9466 };

/** 11 — Instruments on a shared floor: workloads rise on light stems onto the shimmering OneLake plane. */
export default function S11() {
  const Cc = [6.95, 4.95] as const, DW = 9.2;
  const pw = DW / (M.right - M.left), ph = (pw * 9) / 16, DH = (M.bottom - M.top) * ph;
  const W8: [IconKey, string, string, number, number, "above" | "below"][] = [
    ["datafactory", "Data Factory", "Connect & orchestrate", 3.55, 5.0, "below"],
    ["dataeng", "Data Engineering", "Prepare with code", 5.25, 4.35, "above"],
    ["dw", "Data Warehouse", "SQL analytics", 6.25, 5.4, "below"],
    ["datascience", "Data Science", "Train & use models", 7.6, 4.3, "above"],
    ["powerbi", "Power BI", "Models & reports", 8.45, 5.35, "below"],
    ["rti", "Real-Time Intelligence", "Events & streaming", 10.05, 4.75, "above"],
  ];
  const g = 1.06;
  const peri = lineD([[Cc[0] - (DW / 2) * g, Cc[1]], [Cc[0], Cc[1] - (DH / 2) * g], [Cc[0] + (DW / 2) * g, Cc[1]], [Cc[0], Cc[1] + (DH / 2) * g], [Cc[0] - (DW / 2) * g, Cc[1]]]);
  const purview: [number, number] = [Cc[0] + (DW / 2) * g - 0.05, Cc[1] - 0.42];
  const holes: [number, number, number][] = [
    ...W8.map(([, , , x, fy]) => [x, fy - 0.72, 0.36] as [number, number, number]),
    [4.55, 6.2, 0.36], [purview[0], purview[1], 0.3], [Cc[0], 6.45, 0.5],
  ];
  return (
    <>
      <Light base="#071012" glows={[
        { x: Cc[0], y: Cc[1], rx: 4.8, ry: 2.6, c: C.gTeal, a: 0.75 },
        { x: 10.4, y: 2.6, rx: 2.8, ry: 1.2, c: "#0F3A2A", a: 0.8 },
        { x: 8.45, y: 4.45, rx: 0.6, ry: 0.45, c: C.gold, a: 0.14 },
      ]} />
      <Plate src="b3" x={Cc[0] - pw / 2} y={Cc[1] - ph / 2} w={pw} op={0.85} shimmer d0={0.2} />
      <Shade items={[
        ...W8.map(([, , , x, fy, lab]) => ({ x, y: lab === "above" ? fy - 0.72 - 0.5 : fy + 0.33, rx: 1.15, ry: 0.42, a: 0.72 })),
        { x: 3.65, y: 6.3, rx: 0.9, ry: 0.38, a: 0.7 }, { x: Cc[0] + 2.2, y: 6.63, rx: 2.1, ry: 0.3, a: 0.75 }, { x: 11.6, y: 5.3, rx: 1.2, ry: 0.36, a: 0.7 },
      ]} />
      <Svg>
        {/* the perimeter passes behind the icons: soft holes cut where each icon sits */}
        <defs>
          <filter id="s11soft"><feGaussianBlur stdDeviation="5" /></filter>
          <mask id="s11peri" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
            <rect width="1920" height="1080" fill="#fff" />
            <g filter="url(#s11soft)">
              {holes.map(([x, y, r], i) => <circle key={i} cx={px(x)} cy={px(y)} r={px(r)} fill="#000" />)}
            </g>
          </mask>
        </defs>
        <g mask="url(#s11peri)"><Thread d={peri} c={C.violet} w={1} dash="12 10" op={0.8} d0={0.8} /></g>
        {W8.map(([, , , x, fy], i) => (
          <g key={i}>
            <Dot x={x} y={fy} r={0.08} c={C.cyan} glow={C.cyan} op={0.8} d0={0.9 + i * 0.22} />
            <Thread d={lineD([[x, fy], [x, fy - 0.5]])} grad={[C.mint, C.cyan]} gx={[x, x, fy - 0.5, fy]} w={1.5} glow d0={1.0 + i * 0.22} dur={0.6} />
          </g>
        ))}
        <Thread d={spline([[9.0, 3.0], [10.4, 2.62], [12.3, 3.05]])} grad={[C.teal, "#78DAA1", C.teal]} gx={[9.0, 12.3]} w={1.6} d0={2.6} dur={1.2} pulse={1} pulseDur={4} pulseColor="#B1F3AD" />
      </Svg>
      <Headline s={38} w={9} d={0.1}>One platform.<br /><S c={C.mint} f="light">The entire data and analytics lifecycle.</S></Headline>
      {W8.map(([ic, name, verb, x, fy, lab], i) => {
        const top = fy - 0.72;
        const ty = lab === "above" ? top - 0.78 : fy + 0.06;
        return (
          <div key={name}>
            <Icon k={ic} x={x} y={top} size={0.46} d={1.2 + i * 0.22} from="up" glow="#46C8DC66" />
            <T x={x - 1.3} y={ty} w={2.6} s={14} al="center" lh={1.05} d={1.35 + i * 0.22}><S f="semi" c={C.white} s={16}>{name}</S><br /><S c="#C9CED3">{verb}</S></T>
          </div>
        );
      })}
      <Icon k="databases" x={4.55} y={6.2} size={0.46} d={2.4} />
      <T x={2.95} y={6.02} w={1.35} s={14} al="right" lh={1.05} d={2.5}><S f="semi" c={C.white} s={16}>Databases</S><br /><S c={C.grey}>Operational data</S></T>
      <Icon k="onelake" x={Cc[0]} y={6.45} size={0.72} d={0.6} glow="#46C8DCAA" />
      <T x={Cc[0] + 0.45} y={6.48} w={3.8} s={14} d={0.8}><S f="semi" c={C.mint} s={16}>OneLake</S>   One shared, logical data lake</T>
      <Icon k="iq" x={10.4} y={2.62} size={0.44} d={2.8} glow="#4FCA8966" />
      <T x={7.6} y={2.12} w={5.13} s={14} al="right" d={2.9}><S f="semi" c={C.white} s={16}>Fabric IQ</S><S c={C.grey}>  business context for analytics and AI</S></T>
      <Icon k="purview" x={purview[0]} y={purview[1]} size={0.36} d={1.0} />
      <T x={10.3} y={5.05} w={2.43} s={16} al="right" lh={1.05} d={1.1}>Governance spans the platform</T>
      <T x={0.6} y={2.7} w={3.4} s={16} lh={1.1} d={3.2}>A first project may need only two or three.<br /><S c={C.grey}>Remember the roles, not every product name.</S></T>
    </>
  );
}
