"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "align-right": "align" | "write" | "flag"
  }
}

/**
 * `align-left` mirrored: a full line over two shorter ones, all flush right at x 20 and drawn from that
 * edge. `left` is how far each travels to sit flush left instead.
 */
const LINES = [
  { part: "line-1", d: "M20 6H4", left: 0 },
  { part: "line-2", d: "M20 12h-8", left: -8 },
  { part: "line-3", d: "M20 18H8", left: -4 },
] as const

/** 1 color. */
export const AlignRight = createAnimatedIcon({
  name: "align-right",
  family: "align",
  category: "text",
  keywords: ["align right", "text align", "right align", "paragraph", "alignment", "format", "flush right", "rtl"],
  slots: { primary: "lines" },
  defaultVariant: "align",
  variants: {
    // the short lines drift to the left margin, then shoot back and squash against the right one
    align: {
      duration: 1050,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all(
          LINES.map(({ part, left }) =>
            animate(
              `[data-part=${part}]`,
              { x: [0, left, left, 0, 0, 0], scaleX: [1, 1, 1, 1, left ? 0.72 : 0.94, 1] },
              {
                duration: seconds,
                times: [0, 0.3, 0.42, 0.62, 0.74, 1],
                ease: ["easeInOut", "linear", ease.in, "easeOut", ease.overshoot],
              },
            ),
          ),
        ),
    },
    // the paragraph fades and is written again from the right margin, line by line, as in a right-to-left
    // script. Each line is hidden until it starts, since a square cap paints a dot at length 0
    write: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all(
          LINES.map(({ part }, i) => {
            const start = 0.16 + i * 0.24
            return Promise.all([
              animate(
                `[data-part=${part}]`,
                { opacity: [1, 0, 0, 1, 1] },
                { duration: seconds, times: [0, 0.12, start, start + 0.01, 1] },
              ),
              animate(
                `[data-part=${part}]`,
                { pathLength: [1, 1, 0, 1, 1] },
                { duration: seconds, times: [0, start - 0.01, start, start + 0.3, 1], ease: "easeOut" },
              ),
            ])
          }),
        ),
    },
    // pinned at the right margin like pennants: the loose ends flap in the wind, one after another
    flag: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part^=line]",
          { rotate: [0, 9, -8, 5, 0], scaleX: [1, 0.9, 1, 0.95, 1] },
          {
            duration: seconds * 0.84,
            times: [0, 0.24, 0.52, 0.78, 1],
            ease: "easeInOut",
            delay: stagger(seconds * 0.08),
          },
        ),
    },
  },
  render: () => (
    <>
      {LINES.map(({ part, d }) => (
        <path key={part} data-part={part} d={d} style={pivot("100% 50%")} />
      ))}
    </>
  ),
})
