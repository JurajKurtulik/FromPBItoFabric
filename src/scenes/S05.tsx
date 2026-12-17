import { C, Chip, Dot, G, Headline, Icon, Kicker, Light, NodeRing, Sheet, Svg, T, Thread, flowD, lineD, px } from "../visuals/kit";

/** 05 — The tangle: one ERP change ripples down three lanes of identical preparation. */
export default function S05() {
  const erp = [1.35, 4.45] as const;
  const lanes = [3.2, 4.45, 5.7];
  const depts = ["Sales", "Finance", "Logistics"];
  const knotX = 3.85, recX = 6.55, pbiX = 9.55, hx = 8.25;
  return (
    <>
      <Light base="#101010" glows={[
        { x: 4.8, y: 4.5, rx: 4.8, ry: 2.6, c: "#3A1F2E", a: 0.8 },
        { x: recX, y: 4.45, rx: 1.4, ry: 1.9, c: C.coral, a: 0.12 },
        { x: erp[0], y: erp[1], rx: 1.1, c: C.coral, a: 0.18 },
        { x: 11.5, y: 2.0, rx: 3.0, ry: 2.0, c: C.gNavy, a: 0.5 },
      ]} />
      <Svg>
        {/* ripple from the ERP — repeats like a heartbeat */}
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={px(erp[0])} cy={px(erp[1])} r={px(0.5)} fill="none" stroke={C.coral} strokeWidth={2}
            className="ripple" style={{ animationDelay: `${1.2 + i * 1.1}s` }} />
        ))}
        {lanes.map((ly, i) => {
          const x = knotX;
          // one continuous thread: ERP → a smooth, tangent-continuous curl (the repeated preparation) → the chip
          const P = (dx: number, dy: number) => `${px(x + dx)} ${px(ly + dy)}`;
          const curl = `C${P(-0.05, 0)} ${P(0.22, -0.08)} ${P(0.2, -0.26)}C${P(0.18, -0.44)} ${P(-0.18, -0.46)} ${P(-0.2, -0.26)}C${P(-0.22, -0.08)} ${P(0.05, 0)} ${P(0.45, 0)}`;
          const lane = flowD([erp[0] + 0.46, erp[1]], [x - 0.45, ly], 0.55) + curl + `L${px(recX - 1.05)} ${px(ly)}`;
          return (
            <g key={i}>
              <Thread d={lane} c="#C08A9A" grad={["#B07C8D", "#D88DA4", "#C08A9A"]} gx={[erp[0], recX - 1.05]} w={1.6} d0={0.6 + i * 0.15} dur={1.8}
                pulse={1} pulseDur={4.2} pulseColor={C.coral} />
              <Thread d={lineD([[recX + 1.0, ly], [pbiX - 0.3, ly]])} c="#C08A9A" w={1.6} glow={false} d0={1.9 + i * 0.15} dur={0.6}
                pulse={1} pulseDur={2.8} pulseColor={C.coral} />
            </g>
          );
        })}
        <G d0={1.6}>
          <rect x={px(recX - 1.2)} y={px(2.72)} width={px(2.4)} height={px(3.45)} rx={px(0.2)} fill="none" stroke={C.coral} strokeWidth={2.5} strokeDasharray="12 9" className="dash-flow" />
        </G>
        <Thread d={`M${px(hx - 0.35)} ${px(lanes[2])}C${px(hx - 0.35)} ${px(6.45)} ${px(hx - 0.1)} ${px(6.5)} ${px(hx)} ${px(6.5)}C${px(hx + 0.1)} ${px(6.5)} ${px(hx + 0.35)} ${px(6.45)} ${px(hx + 0.35)} ${px(lanes[2])}`}
          c={C.coral} w={1.25} dash="10 8" d0={2.4} />
        <G d0={2.5} from="scale" origin={[hx, 6.5]}>
          <circle cx={px(hx)} cy={px(6.5)} r={px(0.24)} fill="#101010" stroke={C.ice} strokeWidth={2} />
          <Sheet x={hx} y={6.5} s={0.24} />
        </G>
        <Dot x={erp[0]} y={erp[1]} r={0.001} />
      </Svg>
      <Kicker c={C.coral} d={0.05}>02  ·  Recognizing customer challenges</Kicker>
      <Headline s={38} w={8.2} d={0.15}>When reporting becomes more<br />complicated than it should be</Headline>
      <T x={7.33} y={0.5} w={5.4} s={18} c={C.grey} it al="right" lh={1.08} d={0.5}>Not a limitation of Power BI —<br />the same preparation, repeated in many places.</T>
      <NodeRing x={erp[0]} y={erp[1]} r={0.46} label="ERP" s={18} d={0.3} />
      <T x={0.6} y={erp[1] + 1.2} w={3} s={16} f="semi" c={C.coral} d={1.0}>One ERP column changes…</T>
      {lanes.map((ly, i) => (
        <div key={i}>
          <Chip x={recX} y={ly} s={18} h={0.5} minW={1.9} c={C.coral} text="#F6C3D1" fill="#2A1820" glow d={1.5 + i * 0.15}>Customers</Chip>
          <Icon k="powerbi" x={pbiX} y={ly} size={0.42} d={2.1 + i * 0.15} />
          <T x={pbiX + 0.32} y={ly - 0.2} w={1.5} s={18} d={2.2 + i * 0.15}>{depts[i]}</T>
        </div>
      ))}
      <T x={recX - 1.6} y={2.33} w={3.2} s={16} f="semi" c={C.coral} al="center" d={1.7}>Same customer logic × 3</T>
      <T x={2.45} y={2.22} w={2.8} s={16} c={C.grey} al="center" lh={1.05} d={1.3}>Repeated extracts &amp;<br />Power Query steps</T>
      <T x={9.2} y={2.55} w={3.4} s={16} c={C.grey} d={2.5}>Slow or unreliable refreshes</T>
      <T x={8.6} y={6.35} w={3.6} s={16} c={C.grey} d={2.7}>Manual spreadsheet hand-offs</T>
    </>
  );
}
