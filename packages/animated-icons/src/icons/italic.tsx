"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    italic: "lean" | "write" | "dash"
  }
}

/** How far the stem leans: 5 across over 16 down. Skewing the letter back by this much stands it upright. */
const SLANT = (Math.atan(5 / 16) * 180) / Math.PI

/** The letter's strokes in writing order: head serif, stem, foot serif. */
const STROKES = [
  { part: "head", d: "M10 4h9", start: 0.16, end: 0.38 },
  { part: "stem", d: "M14.5 4l-5 16", start: 0.38, end: 0.64 },
  { part: "foot", d: "M5 20h9", start: 0.64, end: 0.86 },
] as const

/** 1 color. */
export const Italic = createAnimatedIcon({
  name: "italic",
  category: "text",
  keywords: ["italic", "slanted", "oblique", "emphasis", "text style", "format", "typography", "font"],
  slots: { primary: "letter" },
  defaultVariant: "lean",
  variants: {
    // the letter stands up straight like a roman I, holds, then falls into its slant, past it and back
    lean: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=letter]",
          { skewX: [0, SLANT, SLANT, -14, 5, 0], scaleY: [1, 1.06, 1.06, 0.94, 1.02, 1] },
          {
            duration: seconds,
            times: [0, 0.28, 0.45, 0.68, 0.85, 1],
            ease: ["easeInOut", "linear", ease.in, "easeInOut", "easeInOut"],
          },
        ),
    },
    // fades and is written again: the head serif, the slanting stem, the foot. Each stroke is hidden
    // until it starts, since a square cap paints a dot at length 0
    write: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all(
          STROKES.map(({ part, start, end }) =>
            Promise.all([
              animate(
                `[data-part=${part}]`,
                { opacity: [1, 0, 0, 1, 1] },
                { duration: seconds, times: [0, 0.12, start, start + 0.01, 1] },
              ),
              animate(
                `[data-part=${part}]`,
                { pathLength: [1, 1, 0, 1, 1] },
                { duration: seconds, times: [0, start - 0.01, start, end, 1], ease: "easeOut" },
              ),
            ]),
          ),
        ),
    },
    // winds back, races off to the right leaning hard, and brakes back in from the left
    dash: {
      duration: 1100,
      clip: true,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=letter]",
          { x: [0, -2.5, 24, -24, 1, 0], skewX: [0, 14, -22, -22, 10, 0] },
          {
            duration: seconds,
            times: [0, 0.2, 0.46, 0.461, 0.78, 1],
            ease: ["easeOut", ease.in, snap, ease.out, "easeInOut"],
          },
        ),
    },
  },
  render: () => (
    <g data-part="letter" style={pivot("50% 50%")}>
      {STROKES.map(({ part, d }) => (
        <path key={part} data-part={part} d={d} />
      ))}
    </g>
  ),
})
