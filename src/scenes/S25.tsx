import { C, Counter, Dot, G, Headline, Icon, Light, Pill, S, Svg, T, Thread, lineD, px } from "../visuals/kit";

/** 25 — The 60-day window: "60" counts up while the ruler fills day by day; after day 60 the coral tail fades out. */
export default function S25() {
  const R0 = 5.0, R1 = 10.7, ry = 3.95, day = (d: number) => R0 + ((R1 - R0) * d) / 60;
  const ms: [number, string, "up" | "down"][] = [[3, "Check tenant settings and eligibility", "up"], [20, "Build: pipelines, lakehouses, notebooks, reports", "down"], [34, "Measure usage and business value", "up"], [56, "Assign workspaces to paid capacity before expiry", "up"]];
  const tickD = (d: number) => 0.9 + d * 0.035;
  return (
    <>
      <Light base="#0D1112" glows={[
        { x: 2.4, y: 3.9, rx: 2.6, ry: 1.9, c: C.gTeal, a: 0.85 },
        { x: 2.4, y: 3.9, rx: 1.4, ry: 1.2, c: C.mint, a: 0.12 },
        { x: 11.8, y: ry, rx: 1.2, ry: 0.4, c: C.coral, a: 0.12 },
      ]} />
      <Headline s={40} w={8} d={0.1}>Try before you buy:<br /><S c={C.mint} f="light">The Microsoft Fabric trial</S></Headline>
      <T x={0.35} y={1.9} w={4.6} s={230} f="light" c={C.mint} lh={1} ls={-0.03} d={0.3} from="scale"><Counter to={60} d={0.6} dur={2.4} /></T>
      <T x={0.75} y={5.3} w={2} s={32} f="light" d={1.2}>days</T>
      <Pill x={R0} y={2.36} bg="#12302E" border={C.mint} c={C.mint} s={11} d={0.5}>F4 or F64 trial capacity (by eligibility)</Pill>
      <Pill x={R0 + 4.25} y={2.36} bg="#12302E" border={C.mint} c={C.mint} s={11} d={0.65}>Up to 1 TB OneLake storage</Pill>
      <Svg>
        {Array.from({ length: 61 }).map((_, d) => {
          const big = d % 10 === 0;
          return <G key={d} d0={tickD(d)}><line x1={px(day(d))} y1={px(ry - (big ? 0.2 : 0.09))} x2={px(day(d))} y2={px(ry)} stroke={big ? C.mint : "#5C7C78"} strokeWidth={big ? 2.5 : 1.5} /></G>;
        })}
        <Thread d={lineD([[R0, ry], [R1, ry]])} c={C.mint} w={1.5} d0={0.9} dur={2.1} />
        <Thread d={lineD([[R1 + 0.05, ry], [13.33, ry]])} grad={[C.coral, "#E77A9A00"]} gx={[R1, 13.33]} w={1.5} dash="10 8" d0={3.2} />
        {ms.map(([d, , pos], i) => (
          <g key={i}>
            <Dot x={day(d)} y={ry} r={0.075} c={C.mint} glow={C.mint} pulse d0={tickD(d) + 0.1} />
            <Thread d={lineD(pos === "up" ? [[day(d), ry - 0.32], [day(d), ry - 0.12]] : [[day(d), ry + 0.1], [day(d), ry + 0.36]])} c={C.mint} w={0.9} op={0.6} glow={false} d0={tickD(d) + 0.15} dur={0.3} />
          </g>
        ))}
      </Svg>
      <T x={R0 - 0.5} y={ry + 0.08} w={1} s={14} c={C.grey} al="center" d={0.9}>Day 0</T>
      <T x={R1 - 0.5} y={ry + 0.08} w={1} s={14} c={C.grey} al="center" d={3.0}>Day 60</T>
      {ms.map(([d, t, pos]) => (
        <T key={t} x={day(d) - (pos === "up" ? (d === 3 ? 0.92 : 1.05) : 1.25)} y={pos === "up" ? ry - 1.02 : ry + 0.42} h={0.66} w={pos === "up" ? (d === 3 ? 1.84 : 2.1) : 2.5} s={16} al="center" lh={1.05} d={tickD(d) + 0.2}>
          <div style={{ display: "flex", height: "100%", alignItems: pos === "up" ? "flex-end" : "flex-start", justifyContent: "center" }}>{t}</div>
        </T>
      ))}
      <T x={9.1} y={ry + 0.5} w={3.63} s={16} c={C.coral} al="right" lh={1.05} d={3.4}>After expiry, non-Power BI items become inaccessible; recovery time is limited.</T>
      <Icon k="copilot" x={R0 - 0.85} y={5.68} size={0.42} dim d={3.8} />
      <Icon k="dataagent" x={R0 - 0.33} y={5.68} size={0.42} dim d={3.9} />
      <T x={R0} y={5.42} w={12.73 - R0} s={20} lh={1.08} d={3.9}><S f="semi" c={C.white}>Not on trial — Copilot, Data Agent and certain AI features.</S><br /><S s={18}>Plan eligible paid capacity when AI is the reason to start.</S></T>
      <T x={0.6} y={6.52} w={8} s={16} c={C.grey} it d={4.3}>Treat the trial as a focused proof of concept, not a permanent environment.</T>
    </>
  );
}
