"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "align-center": "align" | "burst" | "seesaw"
  }
}

/** The lines of `align-left`, centred under the full one. `left` is how far each travels to sit flush left. */
const LINES = [
  { part: "line-1", d: "M4 6h16", left: 0 },
  { part: "line-2", d: "M8 12h8", left: -4 },
  { part: "line-3", d: "M6 18h12", left: -2 },
] as const

/** 1 color. */
export const AlignCenter = createAnimatedIcon({
  name: "align-center",
  family: "align",
  category: "text",
  keywords: ["align center", "text align", "center text", "centered", "paragraph", "alignment", "format", "middle"],
  slots: { primary: "lines" },
  defaultVariant: "align",
  variants: {
    // the short lines slide flush left, wait, then swing to the centre, a little past it, and settle
    align: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all(
          LINES.filter(({ left }) => left < 0).map(({ part, left }) =>
            animate(
              `[data-part=${part}]`,
              { x: [0, left, left, -left * 0.6, left * 0.2, 0] },
              {
                duration: seconds,
                times: [0, 0.25, 0.42, 0.66, 0.84, 1],
                ease: ["easeInOut", "linear", "easeInOut", "easeInOut", "easeInOut"],
              },
            ),
          ),
        ),
    },
    // the lines gather to their shared axis and burst open from it, top to bottom
    burst: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part^=line]",
          { scaleX: [1, 0.12, 1.12, 1] },
          {
            duration: seconds * 0.76,
            times: [0, 0.38, 0.72, 1],
            ease: ["easeInOut", ease.out, "easeInOut"],
            delay: stagger(seconds * 0.12),
          },
        ),
    },
    // balanced on the centre: the lines seesaw together, each a touch behind the one above, and come level
    seesaw: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part^=line]",
          { rotate: [0, -14, 11, -6, 0] },
          {
            duration: seconds * 0.88,
            times: [0, 0.22, 0.5, 0.76, 1],
            ease: "easeInOut",
            delay: stagger(seconds * 0.06),
          },
        ),
    },
  },
  render: () => (
    <>
      {LINES.map(({ part, d }) => (
        <path key={part} data-part={part} d={d} style={pivot("50% 50%")} />
      ))}
    </>
  ),
})
