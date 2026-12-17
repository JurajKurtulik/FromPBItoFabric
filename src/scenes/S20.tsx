import { C, Dot, G, Headline, Icon, Light, Person, Pill, S, Svg, T, Thread, flowD, lineD, px, spline, type IconKey } from "../visuals/kit";

/** 20 — A conversation routed to chosen sources: the question travels through the permission ring to the agent,
 *  which lights only the selected sources. */
export default function S20() {
  const ag = [6.35, 4.25] as const, user = [1.45, 4.25] as const, sx = 10.05;
  const src: [IconKey, string, number, boolean][] = [["semantic", "Sales semantic model", 2.95, true], ["warehouse", "Warehouse table", 3.95, true], ["lakehouse", "Lakehouse", 4.75, false], ["kqldb", "KQL database", 5.4, false]];
  return (
    <>
      <Light base="#120E1A" glows={[
        { x: ag[0], y: ag[1], rx: 2.2, ry: 1.9, c: C.gPlum, a: 1.0 },
        { x: ag[0], y: ag[1], rx: 0.8, c: C.violet, a: 0.28 },
        { x: sx, y: 3.45, rx: 1.4, ry: 1.0, c: C.violet, a: 0.14 },
      ]} />
      <Headline s={44} w={9} d={0.1}>Fabric Data Agent<br /><S c={C.violetLt} f="light" s={24}>Your business data, one conversation away</S></Headline>
      <Svg>
        <Person x={user[0]} y={user[1]} s={0.62} c={C.violetLt} d0={0.4} />
        <Thread d={spline([[user[0] + 0.4, user[1]], [3.4, 4.05], [4.95, 4.25]])} grad={[C.blue, C.violet]} gx={[user[0], 4.95]} w={2} d0={1.0} dur={0.9}
          pulse={1} pulseDur={2.2} pulseColor="#E6DBFF" />
        <G d0={0.8} from="scale" origin={[ag[0], ag[1]]}>
          <circle cx={px(ag[0])} cy={px(ag[1])} r={px(1.42)} fill="none" stroke={C.violetLt} strokeOpacity={0.8} strokeWidth={2.5} strokeDasharray="12 10" className="dash-flow" style={{ animationDuration: "6s" }} />
        </G>
        {src.map(([, , y, on], i) => on
          ? <Thread key={i} d={spline([[ag[0] + 1.45, ag[1] + (y - ag[1]) * 0.4], [8.6, y + (ag[1] - y) * 0.15], [sx - 0.42, y]])} grad={[C.violet, C.cyan]} gx={[ag[0] + 1.45, sx]} w={1.8}
              arrow d0={2.2 + i * 0.25} dur={0.9} pulse={1} pulseDur={2} pulseColor={C.cyanLt} />
          : <Thread key={i} d={flowD([ag[0] + 1.45, ag[1] + (y - ag[1]) * 0.35], [sx - 0.4, y])} c={C.ice} w={0.9} dash="2 8" op={0.35} d0={2.0} />)}
        <Thread d={`M${px(ag[0] + 0.5)} ${px(ag[1] - 1.33)}C${px(ag[0] + 0.9)} ${px(2.3)} ${px(ag[0] + 1.2)} ${px(2.08)} ${px(ag[0] + 1.7)} ${px(2.08)}`} c={C.violetLt} w={1} dash="2 7" op={0.7} d0={3.0} />
      </Svg>
      <T x={user[0] - 0.9} y={user[1] + 0.42} w={1.8} s={14} c={C.grey} al="center" d={0.5}>Business user</T>
      <T x={0.6} y={3.1} w={4.2} s={20} c={C.white} it d={0.6} from="left">“What is net revenue by region?”</T>
      <T x={ag[0] - 1.8} y={ag[1] - 1.82} w={3.6} s={16} f="semi" c={C.violetLt} al="center" d={1.0}>Within the asker's permissions</T>
      <Icon k="dataagent" x={ag[0]} y={ag[1]} size={0.78} d={1.6} glow="#9472C9" />
      <T x={ag[0] - 1.0} y={ag[1] + 0.45} w={2} s={14} f="semi" c={C.white} al="center" d={1.7}>Fabric Data Agent</T>
      {([["Instructions", -0.68, -0.6], ["Descriptions", 0.68, -0.6], ["Example queries", 0, 0.92]] as const).map(([t, dx, dy], i) => (
        <T key={t} x={ag[0] + dx - 0.6} y={ag[1] + dy - 0.15} w={1.2} s={14} al="center" d={1.9 + i * 0.12}>{t}</T>
      ))}
      <T x={sx - 0.35} y={2.42} w={3.2} s={13} f="semi" c={C.grey} ls={0.15} d={2.0}>SOURCES YOU SELECT</T>
      {src.map(([ic, name, y, on], i) => (
        <div key={name}>
          <Icon k={ic} x={sx} y={y} size={0.46} dim={!on} d={on ? 2.6 + i * 0.25 : 2.1} glow={on ? "#46C8DC" : undefined} />
          <T x={sx + 0.35} y={y - 0.17} w={2.4} s={16} f={on ? "semi" : "reg"} c={on ? C.white : "#6E7480"} d={on ? 2.7 + i * 0.25 : 2.2}>{name}</T>
        </div>
      ))}
      <T x={ag[0] + 1.8} y={1.93} w={12.73 - ag[0] - 1.8} s={14} c={C.grey} al="right" d={3.2}>Copilot Studio · Microsoft 365 Copilot · MCP clients — own requirements</T>
      <T x={0.6} y={5.62} w={9.2} s={16} d={3.4}>Paid F2+ or qualifying P capacity  ·  tenant settings and permissions  ·  not supported on trial</T>
      <Pill x={0.6} y={6.06} grad={[C.blue, C.violet, C.magenta]} s={12} d={3.6}>Live demo</Pill>
      <T x={2.15} y={6.05} w={8.4} s={16} c={C.grey} d={3.7}>Net revenue by region  →  follow up on margin  →  check against approved figures</T>
      <T x={7.0} y={6.48} w={5.73} s={14} c={C.grey} al="right" d={3.0}>Only the sources you choose — not a search of everything</T>
    </>
  );
}
