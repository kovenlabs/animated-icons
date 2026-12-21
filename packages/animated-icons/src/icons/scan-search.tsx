"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "scan-search": "hunt" | "zoom" | "flip"
  }
}

/** The scan family's four corner brackets. */
const CORNERS = [
  { part: "tl", d: "M3 8V3h5" },
  { part: "tr", d: "M16 3h5v5" },
  { part: "br", d: "M21 16v5h-5" },
  { part: "bl", d: "M8 21H3v-5" },
] as const

/** 2 colors: viewfinder (primary), magnifier (accent). */
export const ScanSearch = createAnimatedIcon({
  name: "scan-search",
  family: "scan",
  category: "actions",
  keywords: ["visual search", "image search", "inspect", "find", "magnifier", "lens", "detect", "analyze"],
  slots: { primary: "viewfinder", accent: "magnifier" },
  defaultVariant: "hunt",
  variants: {
    // the magnifier roams the window in a loop, tilting as it goes, and the viewfinder drifts the other way
    // for depth; then it swells on what it found
    hunt: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.16, 0.34, 0.52, 0.7, 0.86, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate(
            "[data-part=glass]",
            {
              x: [0, 2.5, 2, -1.5, 0, 0, 0],
              y: [0, -1.5, 2, 2, 0, 0, 0],
              rotate: [0, 10, 0, -14, 0, 0, 0],
              scale: [1, 0.8, 0.8, 0.8, 0.9, 1.15, 1],
            },
            timing,
          ),
          animate(
            "[data-part=brackets]",
            { x: [0, -1, -0.8, 0.8, 0, 0, 0], y: [0, 0.8, -0.8, -0.8, 0, 0, 0], scale: [1, 1, 1, 1, 1, 1.06, 1] },
            timing,
          ),
        ])
      },
    },
    // the glass pulls back, then lunges at you as the brackets are thrown wide, and light flashes in the lens
    zoom: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=glass]",
            { scale: [1, 0.6, 1.2, 1.2, 1] },
            { duration: seconds, times: [0, 0.28, 0.5, 0.66, 1], ease: ["easeInOut", ease.in, "linear", "easeInOut"] },
          ),
          animate(
            "[data-part=brackets]",
            { scale: [1, 0.86, 1.1, 1.1, 1] },
            { duration: seconds, times: [0, 0.28, 0.5, 0.66, 1], ease: ["easeInOut", ease.in, "linear", "easeInOut"] },
          ),
          animate(
            "[data-part=glint]",
            { opacity: [0, 0, 1, 0] },
            { duration: seconds, times: [0, 0.4, 0.56, 0.95], ease: "easeInOut" },
          ),
        ]),
    },
    // the magnifier turns over like a coin on its handle's axis while the viewfinder closes in on it
    flip: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=glass]",
            { scaleX: [1, 0, -1, 0, 1], scale: [1, 0.9, 0.85, 1, 1] },
            { duration: seconds * 0.8, ease: ["easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
          animate(
            "[data-part=brackets]",
            { scale: [1, 0.9, 0.9, 1.06, 1], rotate: [0, 0, 0, 0, 0] },
            { duration: seconds, times: [0, 0.3, 0.55, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="brackets" style={pivot("50% 50%")}>
        {CORNERS.map(({ part, d }) => (
          <path key={part} data-part={part} d={d} />
        ))}
      </g>
      <g data-part="glass" style={pivot("50% 50%")}>
        {/* a lens is round, so it gets a true circle */}
        <circle data-part="glint" cx="11" cy="11" r="3" fill={slot.accent} fillOpacity={0.4} stroke="none" style={flash()} />
        <circle cx="11" cy="11" r="4" stroke={slot.accent} />
        <path d="M14 14l3 3" stroke={slot.accent} />
      </g>
    </>
  ),
})
