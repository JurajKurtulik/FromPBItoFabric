import { C, Light, S, Svg, T, Thread, px } from "../visuals/kit";

/** 28 — A bridge between what you know and what you need: two word sculptures; a bridge of light builds across the gap. */
export default function S28() {
  const W = 13.333, teal2 = "#5FB3AC";
  const L: [string, number, number, number][] = [["Power Query", 30, 0.7, 2.85], ["DAX", 48, 3.4, 2.72], ["Relationships", 24, 0.95, 3.6], ["Business metrics", 26, 0.6, 4.2], ["Stakeholder", 22, 1.0, 4.88], ["requirements", 22, 1.0, 5.25]];
  const R: [string, number, number][] = [["Ingestion & orchestration", 22, 2.85], ["Lakehouse & warehouse", 26, 3.3], ["SQL & Python notebooks", 28, 3.85], ["Testing", 30, 4.45], ["Security", 24, 5.05], ["Operations", 22, 5.55]];
  let d = "";
  for (let i = 0; i <= 60; i++) { const t = i / 60; d += `${i ? "L" : "M"}${px(4.75 + t * 3.4)} ${px(4.75 - Math.sin(Math.PI * t) * 1.0)}`; }
  return (
    <>
      <Light base="#0C0D10" glows={[
        { x: 2.4, y: 4.2, rx: 3.0, ry: 2.2, c: C.gold, a: 0.11 },
        { x: 10.6, y: 4.2, rx: 3.0, ry: 2.2, c: C.gTeal, a: 0.75 },
        { x: 7.4, y: 4.0, rx: 1.0, ry: 0.6, c: C.gPlum, a: 0.9 },
      ]} />
      <T x={0.6} y={0.6} w={W - 1.2} s={40} al="center" lh={1.04} ls={-0.01} d={0.1} from="blur" dur={1.2}>
        <S f="light" c={C.off}>The opportunity is there.</S><br /><S f="semi" c={C.white} s={44}>But what about the <S c={C.mint}>skills?</S></S>
      </T>
      <T x={0.6} y={2.45} w={4.5} s={14} f="semi" c={C.gold} ls={0.17} d={0.8}>WHAT YOU ALREADY KNOW</T>
      {L.map(([t, s, x, y], i) => <T key={t} x={x} y={y} w={4.4} s={s} f="semi" c={C.goldPale} wrap={false} d={1.0 + i * 0.12} from="left">{t}</T>)}
      <T x={W - 5.6} y={2.45} w={5} s={14} f="semi" c={C.teal} ls={0.17} al="right" d={0.9}>WHAT PLATFORM DELIVERY ADDS</T>
      {R.map(([t, s, y], i) => (
        <T key={t} x={W - 0.6 - 5.2 - (i % 2) * 0.35} y={y} w={5.2} s={s} f="semi" c={teal2} al="right" wrap={false} d={1.1 + i * 0.12} from="right">
          <span style={{ textDecoration: "underline dashed #2E6B66", textUnderlineOffset: "0.18em", textDecorationThickness: "2px" }}>{t}</span>
        </T>
      ))}
      <Svg>
        <Thread d={d} grad={[C.gold, C.teal, C.teal, C.violet, "#C9B6F0"]} gx={[4.75, 8.15]} w={4} d0={2.2} dur={2.2} pulse={2} pulseDur={3} pulseColor="#FFFFFF" />
      </Svg>
      <T x={4.75} y={4.95} w={3.4} s={20} c={C.violetLt} al="center" d={3.9}>AI lowers the entry barrier</T>
      <T x={0.6} y={6.0} w={W - 1.2} s={18} al="center" lh={1.1} d={4.3}>Different partners start at different levels.<br /><S c={C.grey}>Accountable experts still verify — complex or high-risk projects need specialist review.</S></T>
    </>
  );
}
