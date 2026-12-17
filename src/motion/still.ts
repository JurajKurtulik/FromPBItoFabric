import { createContext, useContext } from "react";
import { useReducedMotion } from "framer-motion";

/** True inside a still preview (the presenter window's "next slide"): everything renders in its final state. */
export const StillCtx = createContext(false);

/** Reduced motion from the system, or a still preview. */
export function useStill() {
  const system = useReducedMotion();
  const still = useContext(StillCtx);
  return Boolean(system) || still;
}
