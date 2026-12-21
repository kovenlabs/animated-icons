"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "search-x": "miss" | "cross" | "slump"
  }
}

/** The two strokes of the cross, in the order they strike. */
const STROKES = [
  { part: "stroke-1", d: "M7.5 7.5l5 5" },
  { part: "stroke-2", d: "M12.5 7.5l-5 5" },
] as const

/** 2 colors: lens and handle (primary), cross (accent). */
export const SearchX = createAnimatedIcon({
  name: "search-x",
  family: "search",
  category: "actions",
  keywords: ["no results", "not found", "clear search", "empty", "no match", "zero results", "cancel search"],
  slots: { primary: "lens + handle", accent: "cross" },
  defaultVariant: "miss",
  variants: {
    // the glass shakes its head, no, no, no, turning side to side while the cross swells in protest
    miss: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=glass]",
            { x: [0, -1.5, 2, -1.5, 1, 0], rotate: [0, -16, 14, -10, 5, 0], scaleX: [1, 0.9, 0.9, 0.93, 0.97, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=cross]",
            { scale: [1, 1.25, 1.25, 1.1, 1] },
            { duration: seconds, times: [0, 0.25, 0.55, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the empty glass sweeps across and back, then the cross strikes in the lens, one stroke after the
    // other, each knocking the glass
    cross: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...STROKES.map(({ part }, i) => {
            const start = 0.5 + i * 0.18
            return Promise.all([
              animate(
                `[data-part=${part}]`,
                { opacity: [1, 0, 0, 1, 1] },
                { duration: seconds, times: [0, 0.1, start, start + 0.02, 1], ease: "linear" },
              ),
              animate(
                `[data-part=${part}]`,
                { pathLength: [1, 1, 0, 1, 1] },
                { duration: seconds, times: [0, start - 0.01, start, start + 0.14, 1], ease: ["linear", snap, "easeOut", "linear"] },
              ),
            ])
          }),
          animate(
            "[data-part=glass]",
            { x: [0, 2.5, -1.5, 0, 0, 0, 0], rotate: [0, 10, -10, 0, 6, -6, 0] },
            { duration: seconds, times: [0, 0.18, 0.38, 0.5, 0.62, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // found nothing: the glass keels over and hangs its head, sways there, and pulls itself back up
    slump: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=glass]",
            { rotate: [0, 8, -72, -58, -66, 6, 0], scale: [1, 1, 0.86, 0.86, 0.86, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.12, 0.34, 0.44, 0.56, 0.82, 1],
              ease: ["easeOut", ease.in, "easeOut", "easeInOut", "easeInOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=cross]",
            { scale: [1, 1, 0.7, 0.7, 1.2, 1] },
            { duration: seconds, times: [0, 0.12, 0.4, 0.56, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="glass" style={pivot("50% 50%")}>
      {/* a lens is round, so it gets a true circle */}
      <circle cx="10" cy="10" r="7" />
      <path d="M15 15l5.5 5.5" />
      <g data-part="cross" stroke={slot.accent} style={pivot("50% 50%")}>
        {STROKES.map(({ part, d }) => (
          <path key={part} data-part={part} d={d} />
        ))}
      </g>
    </g>
  ),
})
