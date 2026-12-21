"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "case-sensitive": "shift" | "type" | "flip"
  }
}

/** 2 colors: capital A (primary), lowercase a (accent). */
export const CaseSensitive = createAnimatedIcon({
  name: "case-sensitive",
  category: "text",
  keywords: ["case sensitive", "match case", "uppercase", "lowercase", "capital letters", "aa", "font size", "search"],
  slots: { primary: "capital A", accent: "lowercase a" },
  defaultVariant: "shift",
  variants: {
    // the letters trade cases: the capital sinks to a small letter as the small one grows tall, and back
    shift: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=capital]",
            { scale: [1, 0.57, 0.57, 1.06, 1] },
            {
              duration: seconds,
              times: [0, 0.32, 0.52, 0.8, 1],
              ease: ["easeInOut", "linear", ease.out, "easeInOut"],
            },
          ),
          animate(
            "[data-part=small]",
            { scaleX: [1, 1.4, 1.4, 0.94, 1], scaleY: [1, 1.7, 1.7, 0.9, 1] },
            {
              duration: seconds,
              times: [0, 0.32, 0.52, 0.8, 1],
              ease: ["easeInOut", "linear", ease.out, "easeInOut"],
            },
          ),
        ]),
    },
    // typed one after the other: each letter is squashed by the keystroke, springs up tall and settles
    type: {
      duration: 1050,
      run: ({ animate, seconds }) =>
        Promise.all(
          ["capital", "small"].map((part, i) =>
            animate(
              `[data-part=${part}]`,
              { scaleY: [1, 0.35, 1.14, 0.95, 1], scaleX: [1, 1.08, 0.94, 1.03, 1] },
              {
                duration: seconds * 0.65,
                delay: seconds * 0.35 * i,
                times: [0, 0.28, 0.58, 0.8, 1],
                ease: ["easeIn", ease.out, "easeInOut", "easeInOut"],
              },
            ),
          ),
        ),
    },
    // the two letters turn over in 3D in opposite directions, like tiles on a word game's board
    flip: {
      duration: 1150,
      run: ({ animate, seconds }) =>
        Promise.all(
          ["capital", "small"].map((part, i) =>
            animate(
              `[data-part=${part}]`,
              { scaleX: [1, 0, -1, 0, 1], skewY: i ? [0, -10, 0, 10, 0] : [0, 10, 0, -10, 0], y: [0, -1.5, -2, -1.5, 0] },
              {
                duration: seconds * 0.8,
                delay: seconds * 0.2 * i,
                times: [0, 0.25, 0.5, 0.75, 1],
                ease: ["easeIn", "easeOut", "easeIn", "easeOut"],
              },
            ),
          ),
        ),
    },
  },
  render: () => (
    <>
      {/* both stand on one baseline, the small letter just over half the capital's height */}
      <g data-part="capital" style={pivot("50% 100%")}>
        <path d="M2 19L6.5 5 11 19M3.6 14h5.8" />
      </g>
      <g data-part="small" stroke={slot.accent} style={pivot("50% 100%")}>
        <path d="M21 13l-2-2h-2l-2 2v4l2 2h2l2-2" />
        <path d="M21 11v8" />
      </g>
    </>
  ),
})
