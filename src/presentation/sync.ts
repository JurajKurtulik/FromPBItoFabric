/** Same-browser sync between the slides window and the presenter window (BroadcastChannel, no server). */
export type SyncMsg =
  | { t: "state"; scene: number }   // slides window → presenter: the slide on screen
  | { t: "goto"; scene: number }    // presenter → slides window: go to this slide
  | { t: "hello" };                 // presenter → slides window: please report your state

const NAME = "from-pbi-to-fabric/presenter";

export function openSync(onMessage: (m: SyncMsg) => void) {
  if (typeof BroadcastChannel === "undefined") return null;
  const ch = new BroadcastChannel(NAME);
  ch.onmessage = (e: MessageEvent<SyncMsg>) => onMessage(e.data);
  return ch;
}

/** URL of the presenter view for the current deck position. */
export const presenterUrl = () => `${location.origin}${location.pathname}?view=presenter${location.hash}`;
