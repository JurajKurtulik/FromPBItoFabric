import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Appear, C, EASE, Light, Plate, px, T, S } from "../visuals/kit";
import { FlowSparks } from "../motion/FlowSparks";
import { useStill } from "../motion/still";

// Weave origin inside the rendered plate (normalised), from the Blender render metadata
const ORIGIN = [0.588, 0.371];

/** 01 — "The point becomes a fabric." */
export default function S01() {
  const reduced = useStill();
  const dot = useRef<HTMLSpanElement>(null);
  const [o, setO] = useState<[number, number]>([px(7.84), px(2.78)]);
  useLayoutEffect(() => {
    const el = dot.current;
    if (!el) return;
    let x = el.offsetWidth / 2, y = el.offsetHeight / 2, n: HTMLElement | null = el;
    while (n && !n.classList.contains("scene")) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
    setO([x, y]);
  }, []);
  const W = 13.333 * 1.18;
  const plateX = o[0] / 144 - ORIGIN[0] * W, plateY = o[1] / 144 - ORIGIN[1] * W * 9 / 16;
  return (
    <>
      <Light base="#050608" glows={[
        { x: 0.6, y: 7.3, rx: 3.6, ry: 2.2, c: C.gold, a: 0.09 },
        { x: 11.0, y: 5.8, rx: 4.6, ry: 3.0, c: C.gTeal, a: 0.75 },
        { x: 11.8, y: 1.4, rx: 4.4, ry: 2.6, c: C.gPlum, a: 0.85 },
        { x: o[0] / 144, y: o[1] / 144, rx: 0.95, c: C.gold, a: 0.32 },
      ]} />
      <Plate src="b1" x={plateX} y={plateY} w={W} reveal={[o[0] / 144 - plateX, o[1] / 144 - plateY]} d0={0.5} />
      <FlowSparks ox={o[0]} oy={o[1]} delay={2.2} reach={1250} down={620} up={260} />

      <T x={0.6} y={1.68} w={9} s={14} f="semi" c={C.grey} ls={0.19} d={1.1}>TD SYNNEX · PARTNER ENABLEMENT WEBINAR</T>
      <Appear d={0.35} from="blur" dur={1.4} style={{ left: px(0.6), top: px(1.95), whiteSpace: "nowrap" }}>
        <h1 className="s01-title">
          Beyond Power BI
          <span className="s01-pointwrap">
            <motion.span ref={dot} className="s01-point"
              initial={reduced ? false : { scale: 0, opacity: 0 }} animate={{ scale: [0, 1.8, 1], opacity: 1 }}
              transition={{ duration: 1.3, delay: 0.2, ease: EASE }} />
          </span>
        </h1>
      </Appear>
      <T x={0.6} y={3.2} w={8} s={28} f="light" c={C.off} d={1.4}>
        Unlocking the <S f="semi" c={C.teal}>Microsoft Fabric</S> opportunity
      </T>
      <T x={0.6} y={6.18} w={8} s={18} d={2.1}><S f="semi" c={C.white}>Juraj Kurtulik</S>  ·  Microsoft Cloud Solution Architect, TD SYNNEX</T>
      <T x={0.6} y={6.58} w={5} s={14} c={C.grey} d={2.3}>Live webinar  ·  70 minutes</T>
    </>
  );
}
