"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    superscript: "raise" | "power" | "twist"
  }
}

/** 2 colors: base letter (primary), raised numeral (accent). */
export const Superscript = createAnimatedIcon({
  name: "superscript",
  category: "text",
  keywords: ["superscript", "exponent", "power", "squared", "x2", "footnote", "math", "format"],
  slots: { primary: "base letter", accent: "raised numeral" },
  defaultVariant: "raise",
  variants: {
    // the 2 comes down to stand beside the x at full size, then springs up into its place above the line
    raise: {
      duration: 1100,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=numeral]",
            { y: [0, 10, 10, -1, 0], scaleY: [1, 1.3, 1.1, 1.15, 1], scaleX: [1, 1.1, 1.2, 0.9, 1] },
            {
              duration: seconds,
              times: [0, 0.3, 0.45, 0.7, 1],
              ease: ["easeInOut", "easeInOut", ease.out, "easeInOut"],
            },
          ),
          animate(
            "[data-part=letter]",
            { scaleY: [1, 1, 0.86, 1.06, 1], scaleX: [1, 1, 1.06, 0.96, 1] },
            { duration: seconds, times: [0, 0.3, 0.45, 0.7, 1], ease: ["linear", "easeOut", ease.out, "easeInOut"] },
          ),
        ]),
    },
    // x to the power of 2: the numeral charges up with a pop and the x swells out to its square
    power: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=numeral]",
            { scale: [1, 0.7, 1.35, 1, 1], rotate: [0, -14, 8, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.18, 0.36, 0.55, 1],
              ease: ["easeInOut", ease.out, "easeInOut", "linear"],
            },
          ),
          animate(
            "[data-part=letter]",
            { scale: [1, 1, 0.55, 1.14, 0.97, 1] },
            {
              duration: seconds,
              times: [0, 0.12, 0.36, 0.62, 0.82, 1],
              ease: ["linear", "easeInOut", ease.out, "easeInOut", "easeInOut"],
            },
          ),
        ]),
    },
    // the numeral flips over like a counter while the x gives a quarter turn, which looks the same, so it
    // snaps back unseen
    twist: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=letter]",
            { rotate: [0, -12, 98, 90, 90, 0] },
            {
              duration: seconds,
              times: [0, 0.2, 0.6, 0.8, 0.999, 1],
              ease: ["easeOut", "easeInOut", "easeInOut", "linear", snap],
            },
          ),
          animate(
            "[data-part=numeral]",
            { scaleY: [1, 0, -1, 0, 1.1, 1], skewX: [0, -12, 0, 12, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.2, 0.36, 0.52, 0.76, 1],
              ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeInOut"],
            },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="letter" style={pivot("50% 50%")}>
        <path d="M3 10l10 10M13 10L3 20" />
      </g>
      <path
        data-part="numeral"
        d="M17 5V4l1-1h2.5l1 1v1.5L17 10h4.5"
        stroke={slot.accent}
        style={pivot("50% 50%")}
      />
    </>
  ),
})
