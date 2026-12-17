import { motion } from "framer-motion";
import { C, Dot, EASE, G, Headline, Light, Pill, S, Svg, T, Thread, lineD, px, spline, useShown } from "../visuals/kit";
import { useStill } from "../motion/still";

/** 16 — Above and below the waterline. Beat 0: the polished dashboard. Beat 1: the validation gates.
 *  Beat 2: the duplicate invoice line travels down the pipeline, is caught at the uniqueness gate and diverted to quarantine. */
export default function S16() {
  const reduced = useStill();
  const caughtBeat = useShown(2);
  const wl = 3.42, py = 4.62;
  const gates: [string, number][] = [["Required fields", 2.35], ["Unique invoice-line\nkeys", 4.45], ["Valid dates", 6.4], ["Customer references", 8.2], ["Source-to-target totals", 10.0]];
  const dx = 8.15, dy = 0.75, dw = 4.58, dh = 2.0;
  const chip = (dup: boolean) => (
    <div className="chip" style={{ fontSize: 28, height: px(0.34), minWidth: px(1.0), color: "#F6C3D1", borderColor: C.coral, background: "#2A1820", transform: "translate(-50%,-50%)",
      boxShadow: dup ? `0 0 18px ${C.coral}99` : undefined }}>INV line</div>
  );
  return (
    <>
      <Light base="#0A0E14" glows={[
        { x: 10.3, y: 1.6, rx: 3.0, ry: 1.6, c: C.gNavy, a: 0.9 },
        { x: 6.6, y: 5.4, rx: 6.5, ry: 2.2, c: C.gTeal, a: 0.75 },
        { x: 6.6, y: wl, rx: 6.8, ry: 0.22, c: C.cyan, a: 0.14 },
      ]} />
      <Headline s={44} w={7} y={0.7} d={0.1}>Better dashboards<br />don't fix bad data</Headline>
      <T x={0.6} y={2.4} w={7.0} s={16} c={C.grey} lh={1.08} d={0.6}>Checks are designed with the business and built with notebooks, SQL, pipelines and monitoring — Fabric does not choose them for you.</T>
      <Svg>
        {/* the abstract dashboard (line art, not a product screenshot) */}
        <G d0={0.3}>
          <rect x={px(dx)} y={px(dy)} width={px(dw)} height={px(dh)} rx={px(0.14)} fill="#111A26" fillOpacity={0.85} stroke="#5B7590" strokeWidth={2} />
          {[0.55, 0.8, 0.65, 1.0, 1.25, 0.9].map((h, i) => <rect key={i} x={px(dx + 2.95 + i * 0.24)} y={px(dy + 1.75 - h)} width={px(0.15)} height={px(h)} fill={C.blue} fillOpacity={0.7 - i * 0.05} />)}
        </G>
        <Thread d={spline([[dx + 0.3, dy + 1.7], [dx + 0.9, dy + 1.45], [dx + 1.5, dy + 1.55], [dx + 2.1, dy + 1.2], [dx + 2.6, dy + 1.0]])} c={C.cyan} w={1.8} d0={0.7} dur={1.4} />
        {/* beat 1: waterline, pipeline, gates */}
        <Thread d={lineD([[0, wl], [13.333, wl]])} grad={["#2E6C78", C.cyan, "#2E6C78"]} gx={[0, 13.333]} w={1.8} b={1} d0={0} dur={1.2} />
        <Thread d={lineD([[0.6, py], [11.75, py]])} c={C.teal} w={1.8} op={0.75} b={1} d0={0.5} dur={1.5} pulse={3} pulseDur={5} pulseColor={C.mint} />
        {gates.map(([, x], i) => {
          const caught = i === 1;
          const col = caught && caughtBeat ? C.coral : C.mint;
          return (
            <g key={i}>
              <Thread d={lineD([[x, py - 0.55], [x, py + 0.48]])} c={col} w={3} op={0.85} b={1} d0={0.8 + i * 0.15} dur={0.5} />
              <Dot x={x} y={py} r={0.07} c={col} glow={col} pulse b={1} d0={0.9 + i * 0.15} />
            </g>
          );
        })}
        <Dot x={11.95} y={py} r={0.2} c="#0F2A26" stroke={C.mint} sw={1.75} glow={C.mint} pulse b={1} d0={1.7} />
        {/* beat 2: exception route */}
        <Thread d={`M${px(4.55)} ${px(py + 0.08)}C${px(5.4)} ${px(py + 0.25)} ${px(5.62)} ${px(py + 0.7)} ${px(5.72)} ${px(6.02)}`} c={C.coral} w={1.5} dash="10 7" arrow b={2} d0={1.6} />
        <G b={2} d0={1.9}>
          <rect x={px(5.5)} y={px(6.05)} width={px(1.55)} height={px(0.42)} rx={px(0.1)} fill="#22121A" stroke={C.coral} strokeWidth={2.5} />
        </G>
        <Thread d={lineD([[7.1, 6.26], [9.0, 6.26]])} c={C.grey} w={1.2} arrow glow={false} b={2} d0={2.4} dur={0.6} />
      </Svg>
      <T x={dx + 0.25} y={dy + 0.2} w={2} s={13} c={C.grey} d={0.4}>Net revenue</T>
      <T x={dx + 0.25} y={dy + 0.46} w={2.6} s={22} f="semi" c={C.white} d={0.5}>▲ looks great</T>
      <Pill x={dx + dw - 3.55} y={dy - 0.18} bg={C.coral} c="#2A0E18" s={11} d={1.4}>includes a duplicate invoice line</Pill>
      <T x={8.15} y={wl - 0.4} w={4.58} s={14} f="semi" c={C.grey} ls={0.16} al="right" b={1} d={0.3}>WHAT THE BUSINESS SEES</T>
      <T x={0.6} y={wl + 0.14} w={5} s={14} f="semi" c={C.mint} ls={0.16} b={1} d={0.4}>WHAT MAKES IT TRUSTWORTHY</T>
      {gates.map(([t, x], i) => {
        const caught = i === 1;
        return <T key={i} x={x - (caught ? 1.05 : 0.88)} y={py + 0.58} w={caught ? 2.1 : 1.76} s={16} c={caught && caughtBeat ? C.coralLt : C.off} f={caught ? "semi" : "reg"} al="center" lh={1.05} b={1} d={1.0 + i * 0.15}>
          {t.split("\n").map((l) => <span key={l}>{l}<br /></span>)}</T>;
      })}
      <T x={11.45} y={py - 0.64} w={1} s={16} f="semi" c={C.mint} al="center" b={1} d={1.8}>Publish</T>
      {/* the duplicate pair travelling the pipeline (beat 2) */}
      {caughtBeat && (
        <>
          <motion.div style={{ position: "absolute", left: 0, top: 0, zIndex: 4 }}
            initial={reduced ? { x: px(3.25), y: px(py - 0.4), opacity: 1 } : { x: px(0.4), y: px(py - 0.4), opacity: 0 }}
            animate={reduced ? { x: px(3.25), y: px(py - 0.4), opacity: 1 } : { x: [px(0.4), px(3.25), px(3.25), px(11.5)], y: px(py - 0.4), opacity: [0, 1, 1, 0] }}
            transition={{ duration: reduced ? 0 : 4.6, times: [0, 0.32, 0.55, 1], ease: "easeInOut" }}>{chip(false)}</motion.div>
          <motion.div style={{ position: "absolute", left: 0, top: 0, zIndex: 4 }}
            initial={reduced ? { x: px(6.27), y: px(6.26), opacity: 0 } : { x: px(0.6), y: px(py - 0.06), opacity: 0 }}
            animate={reduced ? {} : { x: [px(0.6), px(3.45), px(4.0), px(5.6), px(6.27)], y: [px(py - 0.06), px(py - 0.06), px(py + 0.2), px(5.6), px(6.26)], opacity: [0, 1, 1, 1, 0], scale: [1, 1, 1.12, 1, 0.6] }}
            transition={{ duration: 3.2, times: [0, 0.45, 0.6, 0.85, 1], ease: "easeInOut" }}>{chip(true)}</motion.div>
        </>
      )}
      <T x={3.98} y={py - 0.64} w={0.6} s={18} f="semi" c={C.coral} b={2} d={1.4}>×2</T>
      <T x={5.5} y={6.1} w={1.55} s={16} f="semi" c={C.coralLt} al="center" b={2} d={2.0}><S>Quarantine</S></T>
      <T x={9.1} y={6.09} w={3.63} s={16} b={2} d={2.6}>Owner alerted  →  fix  →  rerun</T>
    </>
  );
}
