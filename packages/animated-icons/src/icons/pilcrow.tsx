"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    pilcrow: "write" | "tap" | "turn"
  }
}

/** The mark's strokes in writing order: the top bar running round into the bowl, then the two stems. */
const STROKES = [
  { part: "bowl", d: "M20 4H8L5 7v3l3 3h5", start: 0.16, end: 0.5 },
  { part: "stem-1", d: "M13 4v16", start: 0.44, end: 0.66 },
  { part: "stem-2", d: "M18 4v16", start: 0.6, end: 0.84 },
] as const

/** 1 color. */
export const Pilcrow = createAnimatedIcon({
  name: "pilcrow",
  category: "text",
  keywords: ["pilcrow", "paragraph", "paragraph mark", "formatting marks", "text block", "line break", "typography"],
  slots: { primary: "mark" },
  defaultVariant: "write",
  variants: {
    // fades and is written again: along the bar and round the bowl, then the two stems ruled down.
    // Each stroke is hidden until it starts, since a square cap paints a dot at length 0
    write: {
      duration: 1150,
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
                { duration: seconds, times: [0, start - 0.01, start, end, 1], ease: "easeInOut" },
              ),
            ]),
          ),
        ),
    },
    // a big head on two legs: it tap-dances, lifting one stem and then the other as the head rocks
    tap: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=stem-1]",
            { scaleY: [1, 0.72, 1, 1, 0.72, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.25, 0.5, 0.62, 0.75, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=stem-2]",
            { scaleY: [1, 1, 0.72, 1, 1, 0.72, 1] },
            { duration: seconds, times: [0, 0.25, 0.37, 0.5, 0.75, 0.87, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=mark]",
            { rotate: [0, 7, -7, 7, -7, 0], y: [0, -1, -1, -1, -1, 0] },
            { duration: seconds, times: [0, 0.12, 0.37, 0.62, 0.87, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // crouches, leaps and turns right round in the air in 3D, then lands with a squash
    turn: {
      duration: 1150,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=mark]",
            { y: [0, 0, -2, -2, 0, 0], scaleY: [1, 0.86, 1.05, 1.05, 0.86, 1] },
            {
              duration: seconds,
              times: [0, 0.16, 0.36, 0.56, 0.8, 1],
              ease: ["easeOut", "easeOut", "linear", ease.in, ease.overshoot],
            },
          ),
          animate(
            "[data-part=mark]",
            { scaleX: [1, 1.08, 0, -1, 0, 1.1, 1], skewY: [0, 0, 8, 0, -8, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.16, 0.33, 0.48, 0.63, 0.8, 1],
              ease: ["easeOut", "easeIn", "easeOut", "easeIn", "easeOut", "easeInOut"],
            },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="mark" style={pivot("50% 100%")}>
      {STROKES.map(({ part, d }) => (
        <path key={part} data-part={part} d={d} style={pivot("50% 0%")} />
      ))}
    </g>
  ),
})
