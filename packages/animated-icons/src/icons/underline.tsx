"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    underline: "draw" | "bounce" | "spin"
  }
}

/** 2 colors: letter (primary), the line under it (accent). */
export const Underline = createAnimatedIcon({
  name: "underline",
  category: "text",
  keywords: ["underline", "underscore", "text decoration", "emphasis", "format", "typography", "line"],
  slots: { primary: "letter", accent: "underline" },
  defaultVariant: "draw",
  variants: {
    // the line is wiped and ruled again from left to right, and the letter rides up as the pen passes
    draw: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          // hidden until it has length: a square cap paints a dot at pathLength 0
          animate(
            "[data-part=line]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.24, 0.25, 1] },
          ),
          animate(
            "[data-part=line]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.23, 0.24, 0.62, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=letter]",
            { y: [0, 1.5, -2, 0], rotate: [0, -5, 5, 0] },
            { duration: seconds, times: [0, 0.24, 0.55, 1], ease: ["easeOut", "easeInOut", ease.overshoot] },
          ),
        ]),
    },
    // the letter hops and lands on the line like a trampoline: it squashes, the line gives and springs back
    bounce: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=letter]",
            {
              y: [0, 0, -2.25, 1.5, -0.75, 0],
              scaleY: [1, 0.82, 1.08, 0.86, 1.03, 1],
              scaleX: [1, 1.1, 0.94, 1.12, 0.98, 1],
            },
            {
              duration: seconds,
              times: [0, 0.16, 0.42, 0.62, 0.8, 1],
              ease: ["easeOut", "easeOut", "easeIn", "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=line]",
            { y: [0, 0, 0, 1.75, -1, 0], scaleX: [1, 1, 1, 0.8, 1.06, 1] },
            {
              duration: seconds,
              times: [0, 0.16, 0.52, 0.64, 0.8, 1],
              ease: ["linear", "linear", "easeOut", "easeInOut", "easeInOut"],
            },
          ),
        ]),
    },
    // the letter turns right round in 3D over its line, which draws in like a shadow at each edge-on moment
    spin: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=letter]",
            { scaleX: [1, 0, -1, 0, 1], skewY: [0, 8, 0, -8, 0], y: [0, -1, -1.5, -1, 0] },
            { duration: seconds, times: [0, 0.25, 0.5, 0.75, 1], ease: ["easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
          animate(
            "[data-part=line]",
            { scaleX: [1, 0.3, 1, 0.3, 1] },
            { duration: seconds, times: [0, 0.25, 0.5, 0.75, 1], ease: ["easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <path data-part="letter" d="M6 4v9l3 3h6l3-3V4" style={pivot("50% 100%")} />
      <path data-part="line" d="M4 20h16" stroke={slot.accent} style={pivot("50% 50%")} />
    </>
  ),
})
