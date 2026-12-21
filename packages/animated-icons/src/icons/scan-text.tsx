"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "scan-text": "read" | "lift" | "swing"
  }
}

/** The scan family's four corner brackets. */
const CORNERS = [
  { part: "tl", d: "M3 8V3h5" },
  { part: "tr", d: "M16 3h5v5" },
  { part: "br", d: "M21 16v5h-5" },
  { part: "bl", d: "M8 21H3v-5" },
] as const

/** Three lines of text, 2 apart and 2 clear of the brackets. */
const LINES = ["M7 8h10", "M7 12h10", "M7 16h6"]

/** 2 colors: viewfinder (primary), text and reading glow (accent). The glow only exists in motion. */
export const ScanText = createAnimatedIcon({
  name: "scan-text",
  family: "scan",
  category: "actions",
  keywords: ["ocr", "text recognition", "extract text", "document scan", "read", "digitize", "copy text"],
  slots: { primary: "viewfinder", accent: "text + glow" },
  defaultVariant: "read",
  variants: {
    // a glow steps down the page and types out each line as it reaches it, then the brackets snap in: got it
    read: {
      duration: 1400,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...LINES.map((_, i) => {
            const start = 0.06 + i * 0.2
            return Promise.all([
              animate(
                `[data-part=line]:nth-of-type(${i + 1})`,
                { pathLength: [0, 0, 1, 1], pathSpacing: [1, 1, 1, 1] },
                { duration: seconds, times: [0, start, start + 0.18, 1], ease: "easeOut" },
              ),
              animate(
                `[data-part=line]:nth-of-type(${i + 1})`,
                { opacity: [0, 0, 1, 1] },
                { duration: seconds, times: [0, start, start + 0.02, 1], ease: "linear" },
              ),
            ])
          }),
          animate(
            "[data-part=glow]",
            { y: [-4, -4, 0, 0, 4, 4], opacity: [0, 1, 1, 1, 1, 0] },
            { duration: seconds * 0.72, times: [0, 0.2, 0.36, 0.5, 0.64, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=brackets]",
            { scale: [1, 1, 0.88, 1.05, 1] },
            { duration: seconds, times: [0, 0.68, 0.8, 0.9, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the text peels off the page toward you line by line and drops back, while the viewfinder sinks behind it
    lift: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=line]",
            { y: [0, -1, -1, 0, 0], scaleX: [1, 1.18, 1.18, 0.94, 1] },
            { duration: seconds * 0.76, delay: stagger(seconds * 0.12), times: [0, 0.3, 0.5, 0.8, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=brackets]",
            { scale: [1, 0.96, 1.08, 1.08, 1], opacity: [1, 0.35, 0.35, 0.35, 1] },
            { duration: seconds, times: [0, 0.2, 0.4, 0.7, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the viewfinder swings round its vertical axis in perspective, one way then the other, and the text
    // floating inside it lags behind
    swing: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.3, 0.66, 1] }
        return Promise.all([
          animate(
            "[data-part=brackets]",
            { scaleX: [1, 0.76, 0.76, 1], skewY: [0, 9, -9, 0] },
            { ...timing, ease: ["easeInOut", "easeInOut", ease.overshoot] },
          ),
          animate(
            "[data-part=text]",
            { scaleX: [1, 0.55, 0.55, 1], skewY: [0, 18, -18, 0] },
            { ...timing, ease: ["easeInOut", "easeInOut", ease.overshoot] },
          ),
        ])
      },
    },
  },
  render: () => (
    <>
      <g data-part="brackets" style={pivot("50% 50%")}>
        {CORNERS.map(({ part, d }) => (
          <path key={part} data-part={part} d={d} />
        ))}
      </g>
      <rect data-part="glow" x="6" y="10" width="12" height="4" fill={slot.accent} fillOpacity={0.25} stroke="none" style={flash()} />
      <g data-part="text" stroke={slot.accent} style={pivot("50% 50%")}>
        {LINES.map((d) => (
          <path key={d} data-part="line" d={d} style={pivot("0% 50%")} />
        ))}
      </g>
    </>
  ),
})
