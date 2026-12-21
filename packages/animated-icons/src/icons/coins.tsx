"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    coins: "drop" | "flip" | "wobble"
  }
}

/** A coin seen edge-on: a flat hexagon 18 wide and 5 tall, rendered as a rounded rim. */
const coin = (y: number) => `M5.5 ${y}h13l2.5 2.5-2.5 2.5h-13L3 ${y + 2.5}z`

/** 2 colors: stack (primary), top coin (accent). */
export const Coins = createAnimatedIcon({
  name: "coins",
  category: "finance",
  keywords: ["money", "savings", "cash", "change", "stack", "currency", "earnings", "deposit"],
  slots: { primary: "stack", accent: "top coin" },
  defaultVariant: "drop",
  variants: {
    // the top coin fades away, drops back onto the stack from above, and the stack gives under it
    drop: {
      clip: true,
      duration: 850,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=coin]",
            { y: [0, 0, -7, 0, 0] },
            { duration: seconds, times: [0, 0.2, 0.25, 0.65, 1], ease: ["linear", "linear", ease.in, "linear"] },
          ),
          animate(
            "[data-part=coin]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.2, 0.25, 0.45, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=stack]",
            { y: [0, 0, 1, 0] },
            { duration: seconds, times: [0, 0.65, 0.78, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the top coin is flicked up, turns over in the air and lands back on the stack
    flip: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=coin]",
            { y: [0, -4, 0, 0] },
            { duration: seconds, times: [0, 0.35, 0.7, 1], ease: ["easeOut", "easeIn", "linear"] },
          ),
          animate(
            "[data-part=coin]",
            { scaleY: [1, 0, -1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.17, 0.35, 0.52, 0.68, 1], ease: "linear" },
          ),
          animate(
            "[data-part=stack]",
            { y: [0, 0, 1, 0] },
            { duration: seconds, times: [0, 0.7, 0.82, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the stack teeters: the coins slide over one another from side to side, the top one furthest, and settle
    wobble: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all(
          [
            { part: "coin", reach: 2.5, lag: 0.08 },
            { part: "middle", reach: 1.25, lag: 0.04 },
          ].map(({ part, reach, lag }) =>
            animate(
              `[data-part=${part}]`,
              { x: [0, 0, -reach, reach, -reach * 0.6, reach * 0.3, 0] },
              { duration: seconds, times: [0, lag, 0.2 + lag, 0.42 + lag, 0.62 + lag, 0.78 + lag, 1], ease: "easeInOut" },
            ),
          ),
        ),
    },
  },
  render: () => (
    <>
      <g data-part="stack">
        <path data-part="middle" d={coin(10)} />
        <path d={coin(15)} />
      </g>
      {/* its bottom edge lies on the stack's top edge at rest */}
      <path data-part="coin" d={coin(5)} stroke={slot.accent} style={pivot("50% 50%")} />
    </>
  ),
})
