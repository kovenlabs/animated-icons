"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "wrap-text": "wrap" | "return" | "reflow"
  }
}

/** 2 colors: text lines (primary), the word that wraps round (accent). */
export const WrapText = createAnimatedIcon({
  name: "wrap-text",
  category: "text",
  keywords: ["word wrap", "text wrap", "line wrap", "soft wrap", "line break", "overflow", "return", "format"],
  slots: { primary: "text lines", accent: "wrap arrow" },
  defaultVariant: "wrap",
  variants: {
    // the overflowing word runs out to the margin, turns the corner and comes back on the next line, where
    // its arrowhead lands and nudges the text along
    wrap: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          // hidden until it has length: a square cap paints a dot at pathLength 0
          animate(
            "[data-part=turn]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.2, 0.21, 1] },
          ),
          animate(
            "[data-part=turn]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.19, 0.2, 0.62, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=head]",
            { scale: [1, 0, 0, 1.3, 1] },
            { duration: seconds, times: [0, 0.12, 0.54, 0.74, 1], ease: ["easeIn", "linear", ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=last]",
            { scaleX: [1, 1, 0.55, 1.06, 1] },
            { duration: seconds, times: [0, 0.58, 0.72, 0.88, 1], ease: ["linear", ease.out, "easeInOut", "easeInOut"] },
          ),
        ]),
    },
    // the arrow is a carriage return: it draws back, slams left and shunts the last line against the margin
    return: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=arrow]",
            { scaleX: [1, 0.72, 1.14, 1] },
            { duration: seconds, times: [0, 0.32, 0.54, 1], ease: ["easeInOut", ease.in, "easeInOut"] },
          ),
          animate(
            "[data-part=last]",
            { scaleX: [1, 1, 0.45, 1.08, 1] },
            { duration: seconds, times: [0, 0.44, 0.58, 0.82, 1], ease: ["linear", "easeOut", "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=first], [data-part=second]",
            { scaleX: [1, 1, 0.88, 1.03, 1] },
            { duration: seconds, times: [0, 0.46, 0.62, 0.84, 1], ease: ["linear", "easeOut", "easeInOut", "easeInOut"] },
          ),
        ]),
    },
    // the window is narrowed: the whole paragraph is squeezed from the right margin and grows a little
    // taller, then the margin springs back out
    reflow: {
      duration: 1050,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=text]",
          { scaleX: [1, 0.62, 0.62, 1.05, 1], scaleY: [1, 1.1, 1.1, 0.97, 1] },
          {
            duration: seconds,
            times: [0, 0.34, 0.48, 0.76, 1],
            ease: ["easeInOut", "linear", ease.out, "easeInOut"],
          },
        ),
    },
  },
  render: () => (
    <g data-part="text" style={pivot("0% 50%")}>
      <path data-part="first" d="M3 4h18" style={pivot("0% 50%")} />
      <path data-part="second" d="M3 11h8" style={pivot("0% 50%")} />
      <path data-part="last" d="M3 18h5" style={pivot("0% 50%")} />
      {/* the overflowing word: along the second line, round the corner and back onto the third */}
      <g data-part="arrow" stroke={slot.accent} style={pivot("100% 50%")}>
        <path data-part="turn" d="M15 11h6v7h-8" />
        <path data-part="head" d="M16 15l-3 3 3 3" style={pivot("0% 50%")} />
      </g>
    </g>
  ),
})
