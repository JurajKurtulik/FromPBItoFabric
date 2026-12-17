import { motion, useReducedMotion } from "framer-motion";
import { C, G, Headline, Icon, Light, Pill, Plate, S, Shade, Svg, T, px, type IconKey } from "../visuals/kit";

/** 17 — The foundation, inspected: layers stack up on the woven floor; a lineage light descends through them. */
export default function S17() {
  const reduced = useReducedMotion();
  const cx = 3.25, hw = 1.5, hd = 0.42, y0 = 6.3, step = 0.64;
  const L: [string, string][] = [["Source systems", C.ice], ["Raw · Bronze", C.bronze], ["Clean · Silver", C.silver], ["Curated · Gold", C.champagne], ["Semantic model", C.gold], ["Reports & future AI", C.violet]];
  const DW = 4.4, pw = DW / (0.9351 - 0.0649), ph = (pw * 9) / 16;
  const top = y0 - 5 * step - 0.6;
  const blocks: [string, IconKey, number, string][] = [
    ["Trust", "purview", 2.1, "Owners and permissions · OneLake Catalog · supported lineage · Microsoft Purview integration — configured by you, not automatic"],
    ["Reuse", "semantic", 3.55, "One shared semantic model: relationships and agreed measures such as net revenue and margin"],
    ["Scale", "onelake", 4.98, "Direct Lake reads supported OneLake tables without a full import copy (model and SKU limits apply). Import remains a valid choice."],
  ];
  const ax = 7.15;
  return (
    <>
      <Light base="#081214" glows={[
        { x: cx, y: 4.4, rx: 2.6, c: C.gTeal, a: 0.85 },
        { x: cx, y: 2.0, rx: 0.5, c: C.mint, a: 0.3 },
        { x: 10.0, y: 4.2, rx: 3.6, ry: 2.8, c: C.gNavy, a: 0.5 },
      ]} />
      <Plate src="b3" x={cx - pw / 2} y={y0 + 0.05 - ph / 2} w={pw} op={0.7} shimmer />
      <Shade items={[{ x: 2.6, y: 7.08, rx: 2.4, ry: 0.28, a: 0.8 }]} />
      <Headline s={36} w={7.5} d={0.1}>Building a foundation you can<br /><S c={C.mint}>trust, reuse and scale</S></Headline>
      <Svg>
        {L.map(([, col], i) => {
          const y = y0 - i * step;
          const d = `M${px(cx - hw)} ${px(y)}L${px(cx)} ${px(y - hd)}L${px(cx + hw)} ${px(y)}L${px(cx)} ${px(y + hd)}Z`;
          return (
            <G key={i} d0={0.4 + i * 0.22} from="down">
              <path d={d} fill="none" stroke={col} strokeWidth={6} opacity={0.35} filter="url(#glow4)" />
              <path d={d} fill="#0D1A1E" fillOpacity={0.82} stroke={col} strokeWidth={3} />
              <line x1={px(cx + hw + 0.12)} y1={px(y)} x2={px(cx + hw + 0.42)} y2={px(y)} stroke={col} strokeOpacity={0.7} strokeWidth={2} />
            </G>
          );
        })}
        <G d0={1.8}>
          <line x1={px(cx)} y1={px(top)} x2={px(cx)} y2={px(y0)} stroke={C.mint} strokeWidth={3.5} strokeDasharray="2 9" strokeLinecap="round" className="dash-flow" style={{ animationDirection: "reverse" }} />
          <circle cx={px(cx)} cy={px(top)} r={px(0.08)} fill="#D6FFF1" />
          <circle cx={px(cx)} cy={px(top)} r={px(0.2)} fill={C.mint} opacity={0.5} filter="url(#glow10)" className="breathe" />
          {!reduced && (
            <motion.circle cx={px(cx)} r={9} fill="#EFFFFA" initial={{ cy: px(top), opacity: 0 }}
              animate={{ cy: [px(top), px(y0)], opacity: [0, 1, 1, 0] }} transition={{ duration: 3.2, delay: 2.2, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" }}
              style={{ filter: `drop-shadow(0 0 10px ${C.mint})` }} />
          )}
        </G>
      </Svg>
      {L.map(([t], i) => (
        <T key={t} x={cx + hw + 0.5} y={y0 - i * step - 0.19} w={2.4} s={16} f={i >= 4 ? "semi" : "reg"} c={i === 4 ? C.gold : i === 5 ? C.violetLt : C.off} d={0.5 + i * 0.22}>{t}</T>
      ))}
      <T x={cx + 0.2} y={top - 0.19} w={4.2} s={16} c={C.mint} it d={2.0}>Where does this number come from?</T>
      {blocks.map(([v, ic, y, d], i) => (
        <div key={v}>
          <Icon k={ic} x={ax + 0.2} y={y + 0.25} size={0.4} d={1.6 + i * 0.4} />
          <T x={ax + 0.55} y={y} w={3} s={26} f="semi" c={C.mint} d={1.6 + i * 0.4} from="right">{v}</T>
          <T x={ax + 0.55} y={y + 0.46} w={12.73 - ax - 0.55} s={16} lh={1.08} d={1.75 + i * 0.4} from="right">{d}</T>
        </div>
      ))}
      <Pill x={ax + 0.55} y={6.42} grad={[C.mint, C.teal, C.cyan]} c="#06201C" d={3.0}>Optional walkthrough · up to 2 min</Pill>
    </>
  );
}
