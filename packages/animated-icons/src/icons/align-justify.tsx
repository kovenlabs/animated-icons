"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "align-justify": "justify" | "accordion" | "weave"
  }
}

/** Half of a line's length, so a line scaled about its middle can be kept flush left. */
const HALF = 8

/**
 * Four full lines, 6 apart like the other alignments' rows; the fourth tells it from a menu. `ragged` is each
 * line's natural length before it is justified, `squeeze` how far it travels when the leading tightens.
 */
const LINES = [
  { y: 3, ragged: 0.6, squeeze: 3 },
  { y: 9, ragged: 0.9, squeeze: 1 },
  { y: 15, ragged: 0.4, squeeze: -1 },
  { y: 21, ragged: 0.7, squeeze: -3 },
] as const

/** 1 color. */
export const AlignJustify = createAnimatedIcon({
  name: "align-justify",
  family: "align",
  category: "text",
  keywords: ["justify", "text align", "justified", "full width", "paragraph", "alignment", "format", "block text"],
  slots: { primary: "lines" },
  defaultVariant: "justify",
  variants: {
    // the lines relax to a ragged right edge, then stretch out to the full measure one after another
    justify: {
      duration: 1150,
      run: ({ animate, seconds }) =>
        Promise.all(
          LINES.map(({ ragged }, i) => {
            const start = 0.4 + i * 0.08
            return animate(
              `[data-part=line-${i}]`,
              { scaleX: [1, ragged, ragged, 1.05, 1], x: [0, -HALF * (1 - ragged), -HALF * (1 - ragged), 0, 0] },
              {
                duration: seconds,
                times: [0, 0.28, start, start + 0.22, 1],
                ease: ["easeInOut", "linear", ease.out, "easeInOut"],
              },
            )
          }),
        ),
    },
    // the block is pressed together until the lines nearly touch, then springs open like an accordion
    accordion: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all(
          LINES.map(({ squeeze }, i) =>
            animate(
              `[data-part=line-${i}]`,
              { y: [0, squeeze, squeeze, -squeeze * 0.3, 0], scaleX: [1, 1.1, 1.1, 0.88, 1] },
              {
                duration: seconds,
                times: [0, 0.32, 0.42, 0.68, 1],
                ease: ["easeInOut", "linear", ease.out, "easeInOut"],
              },
            ),
          ),
        ),
    },
    // the lines are pulled out to alternate sides, like a loom's threads, and slide in from across the frame
    weave: {
      duration: 1100,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all(
          LINES.map((_, i) => {
            const out = i % 2 ? -22 : 22
            return animate(
              `[data-part=line-${i}]`,
              { x: [0, out, -out, 0] },
              {
                duration: seconds * 0.85,
                delay: seconds * 0.05 * i,
                times: [0, 0.42, 0.421, 1],
                ease: [ease.in, snap, ease.out],
              },
            )
          }),
        ),
    },
  },
  render: () => (
    <>
      {LINES.map(({ y }, i) => (
        <path key={y} data-part={`line-${i}`} d={`M4 ${y}h16`} style={pivot("50% 50%")} />
      ))}
    </>
  ),
})
