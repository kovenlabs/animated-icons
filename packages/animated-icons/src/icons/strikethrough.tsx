"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    strikethrough: "strike" | "slice" | "axle"
  }
}

/** 2 colors: letter (primary), the strike through it (accent). */
export const Strikethrough = createAnimatedIcon({
  name: "strikethrough",
  category: "text",
  keywords: ["strikethrough", "strike", "cross out", "deleted text", "line through", "text decoration", "format"],
  slots: { primary: "letter", accent: "strike" },
  defaultVariant: "strike",
  variants: {
    // the strike lifts off, then slashes back across; the blow knocks the two halves of the S apart
    strike: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          // hidden until it has length: a square cap paints a dot at pathLength 0
          animate(
            "[data-part=line]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.32, 0.33, 1] },
          ),
          animate(
            "[data-part=line]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.31, 0.32, 0.52, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=top]",
            { y: [0, 1.5, 1.5, -2, 0], rotate: [0, 0, 0, -8, 0] },
            { duration: seconds, times: [0, 0.2, 0.36, 0.52, 1], ease: ["easeInOut", "linear", ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=bottom]",
            { y: [0, -1.5, -1.5, 2, 0], rotate: [0, 0, 0, -8, 0] },
            { duration: seconds, times: [0, 0.2, 0.36, 0.52, 1], ease: ["easeInOut", "linear", ease.out, "easeInOut"] },
          ),
        ]),
    },
    // cut clean through: the halves slide apart along the strike, hang, and slip back together
    slice: {
      duration: 950,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=top]",
            { x: [0, 3.5, 3.5, -0.8, 0] },
            { duration: seconds, times: [0, 0.3, 0.5, 0.8, 1], ease: [ease.out, "linear", "easeInOut", "easeOut"] },
          ),
          animate(
            "[data-part=bottom]",
            { x: [0, -3.5, -3.5, 0.8, 0] },
            { duration: seconds, times: [0, 0.3, 0.5, 0.8, 1], ease: [ease.out, "linear", "easeInOut", "easeOut"] },
          ),
          animate(
            "[data-part=line]",
            { scaleX: [1, 1.12, 1.12, 0.94, 1] },
            { duration: seconds, times: [0, 0.3, 0.5, 0.8, 1], ease: [ease.out, "linear", "easeInOut", "easeOut"] },
          ),
        ]),
    },
    // the strike is an axle: the letter tumbles head over heels round it in 3D and rocks to a stop
    axle: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=letter]",
          { scaleY: [1, 0, -1, 0, 1, 0.8, 1] },
          {
            duration: seconds,
            times: [0, 0.18, 0.34, 0.5, 0.68, 0.84, 1],
            ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeInOut", "easeInOut"],
          },
        ),
    },
  },
  render: () => (
    <>
      {/* an S opened at its waist, so the strike runs through with 2 clear on both sides */}
      <g data-part="letter" style={pivot("50% 50%")}>
        <path data-part="top" d="M17 4h-7L7 7v1" style={pivot("50% 100%")} />
        <path data-part="bottom" d="M17 16v1l-3 3H7" style={pivot("50% 0%")} />
      </g>
      <path data-part="line" d="M4 12h16" stroke={slot.accent} style={pivot("50% 50%")} />
    </>
  ),
})
