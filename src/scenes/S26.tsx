import { C, Dot, G, Headline, Icon, Light, S, Svg, T, Thread, lineD, px } from "../visuals/kit";

/** 26 — Build alongside, not tear down: the gold track keeps flowing; the mint track is built station by station and merges. */
export default function S26() {
  const gy = 2.95, my = 4.62, xs = [1.15, 3.1, 5.05, 7.0, 8.95, 11.35], gate = 10.15;
  const st: [string, string][] = [
    ["Assess", "licenses, region, permissions, refreshes, gateways, dependencies"], ["Assign", "a test workspace to eligible F capacity"],
    ["Verify", "results and performance"], ["One new use case", "e.g. shared sales preparation, or Copilot first"],
    ["Move upstream", "repeated transformations, only where valuable"], ["Production", "with ownership and support"],
  ];
  const at = (i: number) => 1.6 + i * 0.42;
  return (
    <>
      <Light base="#0F1214" glows={[
        { x: 6.0, y: gy, rx: 6.5, ry: 0.5, c: C.gold, a: 0.09 },
        { x: 6.0, y: my, rx: 6.5, ry: 0.55, c: C.mint, a: 0.08 },
        { x: 12.3, y: 3.8, rx: 0.9, ry: 1.0, c: C.teal, a: 0.14 },
      ]} />
      <Headline s={40} w={8} d={0.1}>Moving to Fabric doesn't mean<br />starting over</Headline>
      <T x={6.6} y={1.72} w={6.13} s={18} it al="right" d={0.5}>Capacity reassignment ≠ architectural redesign</T>
      <Svg>
        {/* the gold track never stops */}
        <Thread d={lineD([[0.6, gy], [12.73, gy]])} c={C.gold} w={2.5} d0={0.3} dur={1.4} pulse={4} pulseDur={6} pulseColor="#FFE58A" />
        {/* the mint track, built station by station */}
        {xs.slice(0, 5).map((x, i) => <Thread key={i} d={lineD([[i ? xs[i - 1] : 0.6, my], [i === 4 ? gate - 0.1 : xs[i + 1] > gate ? gate - 0.1 : x, my]])} c={C.mint} w={2.5} d0={at(i) - 0.35} dur={0.4} />)}
        <Thread d={lineD([[xs[4], my], [gate - 0.1, my]])} c={C.mint} w={2.5} d0={at(4)} dur={0.3} />
        <Thread d={lineD([[gate + 0.1, my], [11.6, my]])} c={C.mint} w={2.5} d0={at(5) - 0.2} dur={0.3} />
        <Thread d={`M${px(11.6)} ${px(my)}C${px(12.2)} ${px(my)} ${px(12.1)} ${px(gy)} ${px(12.73)} ${px(gy)}`} c={C.mint} w={2.5} d0={at(5) + 0.2} dur={0.6} pulse={1} pulseDur={2.2} pulseColor={C.mintLt} />
        <G d0={at(5) - 0.25} from="scale" origin={[gate, my]}>
          <rect x={px(gate - 0.05)} y={px(my - 0.32)} width={px(0.1)} height={px(0.64)} fill={C.mint} />
          <rect x={px(gate - 0.05)} y={px(my - 0.32)} width={px(0.1)} height={px(0.64)} fill={C.mint} filter="url(#glow4)" />
        </G>
        {[xs[2], xs[5]].map((x, ci) => <Thread key={ci} d={lineD([[x, gy + 0.12], [x, my - 0.14]])} c={C.ice} w={1} dash="2 6" op={0.7} d0={at(ci ? 5 : 2) + 0.2} />)}
        {xs.map((x, i) => <Dot key={i} x={x} y={my} r={0.13} c="#0F1214" stroke={C.mint} sw={2} glow={C.mint} d0={at(i)} />)}
      </Svg>
      {[1.75, 3.9, 6.05, 8.2].map((x, i) => <Icon key={x} k="powerbi" x={x} y={gy - 0.02} size={0.3} d={0.6 + i * 0.15} />)}
      <T x={0.6} y={gy - 0.57} w={12.1} s={18} d={0.4}><S f="semi" c={C.gold}>Existing reports and models keep running</S><S c={C.grey} s={16}>   ·   Import and DirectQuery models can stay where suitable</S></T>
      <T x={gate - 0.8} y={my - 0.95} w={1.6} h={0.58} s={14} c={C.mintLt} al="center" lh={1.05} d={at(5) - 0.1}>
        <div style={{ display: "flex", height: "100%", alignItems: "flex-end", justifyContent: "center" }}>Approval /<br />cutover gate</div>
      </T>
      {[xs[2], xs[5]].map((x, ci) => <T key={ci} x={ci ? x - 1.08 : x + 0.08} y={ci ? gy + 0.14 : (gy + my) / 2 - 0.14} w={1} s={14} c={C.grey} al={ci ? "right" : "left"} d={at(ci ? 5 : 2) + 0.3}>compare</T>)}
      {st.map(([t, d], i) => (
        <div key={t}>
          <T x={xs[i] - 0.13} y={my - 0.16} w={0.26} s={12} f="semi" c={C.mint} al="center" d={at(i) + 0.1}>{i + 1}</T>
          <T x={xs[i] - 0.25} y={my + 0.3} w={i === 5 ? 1.6 : 1.78} s={16} lh={1.05} d={at(i) + 0.15}><S f="semi" c={C.white} s={18}>{t}</S><br /><S c={C.grey}>{d}</S></T>
        </div>
      ))}
    </>
  );
}
