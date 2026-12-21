"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    indent: "tab" | "push" | "write"
  }
}

/** The paragraph, top to bottom: two full lines around the two indented ones. */
const LINES = [
  { part: "full", d: "M3 3h18" },
  { part: "short", d: "M12 9h9" },
  { part: "short", d: "M12 15h9" },
  { part: "full", d: "M3 21h18" },
] as const

/** 2 colors: text lines (primary), chevron (accent). */
export const Indent = createAnimatedIcon({
  name: "indent",
  category: "text",
  keywords: ["indent", "increase indent", "tab", "nest", "paragraph", "shift right", "format", "text"],
  slots: { primary: "text lines", accent: "chevron" },
  defaultVariant: "tab",
  variants: {
    // the chevron slips off and the paragraph falls back flush left; then the tab key hits: the lines jump
    // to their indent and the chevron shoots in behind them
    tab: {
      duration: 1200,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=chevron]",
            { x: [0, -9, -9, 1.5, 0], opacity: [1, 0, 0, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.18, 0.56, 0.78, 1],
              ease: ["easeIn", "linear", ease.out, "easeInOut"],
            },
          ),
          animate(
            "[data-part=short]",
            { scaleX: [1, 1, 2, 2, 0.86, 1] },
            {
              duration: seconds,
              times: [0, 0.12, 0.34, 0.5, 0.68, 1],
              ease: ["linear", "easeInOut", "linear", ease.out, "easeInOut"],
            },
          ),
        ]),
    },
    // the chevron winds back and shoves the two lines against the right margin; they spring back
    push: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=chevron]",
            { x: [0, -1.5, 3.5, 0], scaleX: [1, 0.8, 1.2, 1] },
            { duration: seconds, times: [0, 0.25, 0.5, 1], ease: ["easeOut", ease.in, "easeInOut"] },
          ),
          animate(
            "[data-part=short]",
            { scaleX: [1, 1, 0.6, 1.08, 1] },
            { duration: seconds, times: [0, 0.36, 0.52, 0.8, 1], ease: ["linear", "easeOut", "easeInOut", "easeInOut"] },
          ),
        ]),
    },
    // the paragraph is written again line by line, and the chevron pops in when the indent is reached.
    // Each line is hidden until it starts, since a square cap paints a dot at length 0
    write: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...LINES.map((_, i) => {
            const start = 0.14 + i * 0.18
            return Promise.all([
              animate(
                `[data-line="${i}"]`,
                { opacity: [1, 0, 0, 1, 1] },
                { duration: seconds, times: [0, 0.1, start, start + 0.01, 1] },
              ),
              animate(
                `[data-line="${i}"]`,
                { pathLength: [1, 1, 0, 1, 1] },
                { duration: seconds, times: [0, start - 0.01, start, start + 0.24, 1], ease: "easeOut" },
              ),
            ])
          }),
          animate(
            "[data-part=chevron]",
            { scale: [1, 0, 0, 1.3, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.1, 0.3, 0.46, 0.6, 1],
              ease: ["easeIn", "linear", ease.out, "easeInOut", "linear"],
            },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {LINES.map(({ part, d }, i) => (
        <path key={d} data-part={part} data-line={i} d={d} style={pivot("100% 50%")} />
      ))}
      <path data-part="chevron" d="M3 8l4 4-4 4" stroke={slot.accent} style={pivot("50% 50%")} />
    </>
  ),
})
