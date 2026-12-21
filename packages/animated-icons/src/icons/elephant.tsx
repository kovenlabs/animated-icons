"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    elephant: "flap" | "spray" | "stomp"
  }
}

/**
 * A narrow head between two huge ears. Each ear is open along the head's flank and hinges there, so it
 * fans by squeezing towards the flank. The trunk hangs from the jaw and hooks to the right at its tip.
 */
const HEAD = "M8 5l2-2h4l2 2v8H8z"
const TRUNK = "M10 13v6l2 2h4v-3h-2v-5"

/** Water blown out of the trunk's tip into the open corner under the right ear. */
const DROPS = [
  { part: "drop-a", x: [0, 2, 3.5], y: [0, -1.5, 1.5] },
  { part: "drop-b", x: [0, 2.5, 4], y: [0, 0.5, 3.5] },
  { part: "drop-c", x: [0, 1.5, 2.5], y: [0, 1, 4] },
]

/** 2 colors: head and ears (primary), trunk and water (accent). */
export const Elephant = createAnimatedIcon({
  name: "elephant",
  category: "animals",
  keywords: ["trunk", "safari", "africa", "memory", "wildlife", "mammal", "zoo", "postgres"],
  slots: { primary: "head + ears", accent: "trunk + water" },
  defaultVariant: "flap",
  variants: {
    // it fans itself: both ears swing forward and out twice while the trunk sways lazily below
    flap: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ear-left], [data-part=ear-right]",
            { scaleX: [1, 0.35, 1.1, 0.35, 1.08, 1], scaleY: [1, 1.05, 0.98, 1.05, 0.99, 1] },
            { duration: seconds, times: [0, 0.18, 0.4, 0.6, 0.82, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=trunk]",
            { rotate: [0, 14, -14, 10, -5, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // it sucks its trunk up short, holds it, then lets go: the trunk shoots out long and sprays three drops
    // to the side while the ears fly open
    spray: {
      duration: 1400,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=trunk]",
            { scaleY: [1, 0.55, 0.62, 0.55, 1.08, 1.02, 1], rotate: [0, 10, 10, 10, -16, -10, 0] },
            {
              duration: seconds,
              times: [0, 0.2, 0.3, 0.4, 0.52, 0.72, 1],
              ease: ["easeInOut", "easeInOut", "easeIn", ease.out, "easeInOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=skull]",
            { rotate: [0, 5, 5, -8, -4, 0], y: [0, 1, 1, -0.5, 0, 0] },
            { duration: seconds, times: [0, 0.2, 0.4, 0.52, 0.74, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=ear-left], [data-part=ear-right]",
            { scaleX: [1, 0.5, 0.42, 1.08, 0.95, 1] },
            { duration: seconds, times: [0, 0.2, 0.4, 0.54, 0.76, 1], ease: "easeInOut" },
          ),
          ...DROPS.map(({ part, x, y }, i) =>
            animate(
              `[data-part=${part}]`,
              { x, y, opacity: [0, 1, 0], scale: [0.6, 1.1, 0.8] },
              { duration: seconds * 0.34, delay: seconds * (0.44 + 0.07 * i), times: [0, 0.45, 1], ease: ["easeOut", "easeIn"] },
            ),
          ),
        ]),
    },
    // two heavy stomps: the whole head comes down hard and squashes, the ears flopping up late and the
    // trunk stretching on the way up and bunching on the way down
    stomp: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=skull]",
            {
              y: [0, -1.5, 1, 0, -1.5, 1, 0],
              scaleY: [1, 1.04, 0.86, 1, 1.04, 0.86, 1],
              rotate: [0, -6, -2, 0, 6, 2, 0],
            },
            {
              duration: seconds,
              times: [0, 0.18, 0.3, 0.48, 0.66, 0.78, 1],
              ease: ["easeOut", ease.in, "easeOut", "easeOut", ease.in, "easeOut"],
            },
          ),
          animate(
            "[data-part=ear-left], [data-part=ear-right]",
            { scaleY: [1, 0.85, 1.05, 0.96, 0.85, 1.05, 1], scaleX: [1, 1.05, 0.7, 1, 1.05, 0.7, 1] },
            { duration: seconds, times: [0, 0.2, 0.36, 0.5, 0.68, 0.84, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=trunk]",
            { scaleY: [1, 1.06, 0.8, 1, 1.06, 0.8, 1], rotate: [0, 8, 0, 0, -8, 0, 0] },
            { duration: seconds, times: [0, 0.18, 0.32, 0.48, 0.66, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="skull" style={pivot("50% 50%")}>
        <path data-part="ear-left" d="M8 5 4 4 2 7v6l3 3 3-3" style={pivot("100% 50%")} />
        <path data-part="ear-right" d="M16 5l4-1 2 3v6l-3 3-3-3" style={pivot("0% 50%")} />
        <path d={HEAD} />
        <g fill={slot.primary} stroke="none">
          <rect x="9" y="8" width="2" height="2" />
          <rect x="13" y="8" width="2" height="2" />
        </g>
        {/* the trunk's box is x 10..16, so the middle of its root, x 12, is at 33.3% */}
        <path data-part="trunk" d={TRUNK} stroke={slot.accent} style={pivot("33.3% 0%")} />
      </g>
      <g fill={slot.accent} stroke="none">
        {DROPS.map(({ part }) => (
          <rect key={part} data-part={part} x="17.5" y="16.5" width="2" height="2" style={flash()} />
        ))}
      </g>
    </>
  ),
})
