"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    subscript: "drop" | "float" | "flip"
  }
}

/** 2 colors: base letter (primary), lowered numeral (accent). */
export const Subscript = createAnimatedIcon({
  name: "subscript",
  category: "text",
  keywords: ["subscript", "index", "x2", "chemical formula", "h2o", "lower", "math", "format"],
  slots: { primary: "base letter", accent: "lowered numeral" },
  defaultVariant: "drop",
  variants: {
    // the 2 floats up beside the x, lets go, and bounces down onto its spot; the x hops at the thud
    drop: {
      duration: 1150,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=numeral]",
            {
              y: [0, -10, -10, 0, -3, 0, 0],
              scaleY: [1, 1.05, 1.05, 0.72, 1.05, 0.88, 1],
              scaleX: [1, 1, 1, 1.2, 0.96, 1.08, 1],
            },
            {
              duration: seconds,
              times: [0, 0.28, 0.38, 0.56, 0.7, 0.84, 1],
              ease: ["easeInOut", "linear", ease.in, "easeOut", "easeIn", "easeOut"],
            },
          ),
          animate(
            "[data-part=letter]",
            { y: [0, 0, -1.75, 0, 0], rotate: [0, 0, -7, 2, 0] },
            { duration: seconds, times: [0, 0.54, 0.68, 0.84, 1], ease: ["linear", "easeOut", "easeIn", "easeOut"] },
          ),
        ]),
    },
    // afloat like a molecule: the letter and the numeral bob and tilt against each other
    float: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=letter]",
            { y: [0, 2, -1.5, 1, 0], rotate: [0, -10, 8, -4, 0] },
            { duration: seconds, times: [0, 0.25, 0.52, 0.78, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=numeral]",
            { y: [0, -2.5, 1.5, -1, 0], rotate: [0, 14, -12, 6, 0], scale: [1, 1.12, 0.94, 1.04, 1] },
            { duration: seconds, times: [0, 0.25, 0.52, 0.78, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the pair turns over in 3D, the x first and the numeral after it, like two tiles on a rail
    flip: {
      duration: 1050,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=letter]",
            { scaleX: [1, 0, 1, 0, 1], skewY: [0, 12, 0, -12, 0] },
            {
              duration: seconds * 0.75,
              times: [0, 0.25, 0.5, 0.75, 1],
              ease: ["easeIn", "easeOut", "easeIn", "easeOut"],
            },
          ),
          animate(
            "[data-part=numeral]",
            { scaleX: [1, 0, -1, 0, 1.12, 1], skewY: [0, 12, 0, -12, 0, 0] },
            {
              duration: seconds * 0.8,
              delay: seconds * 0.2,
              times: [0, 0.22, 0.44, 0.62, 0.82, 1],
              ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeInOut"],
            },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="letter" style={pivot("50% 50%")}>
        <path d="M3 4l10 10M13 4L3 14" />
      </g>
      <path
        data-part="numeral"
        d="M17 15.5v-1l1-1h2.5l1 1V16L17 20.5h4.5"
        stroke={slot.accent}
        style={pivot("50% 100%")}
      />
    </>
  ),
})
