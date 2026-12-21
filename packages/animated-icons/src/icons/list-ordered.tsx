"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "list-ordered": "count" | "slide" | "race"
  }
}

/**
 * Rows on the same 6, 12, 18 rhythm as `list`. The numerals need more room than a bullet, so the
 * lines start at x 11, 2 clear of the numerals' right edge (x 7 plus its cap). Like Lucide, only the
 * first and last rows are numbered; the middle row's numeral would crowd them at 16px.
 */
const ROWS = [
  { part: "row-0", y: 6, numeral: "M3 3h2v6M3 9h4" },
  { part: "row-1", y: 12, numeral: undefined },
  { part: "row-2", y: 18, numeral: "M3 16l1-1h2l1 1v1l-4 4h4" },
] as const

/** 2 colors: lines (primary), numerals (accent). */
export const ListOrdered = createAnimatedIcon({
  name: "list-ordered",
  family: "list",
  category: "layout",
  keywords: ["ordered list", "numbered list", "numbers", "steps", "sequence", "ranking", "items"],
  slots: { primary: "lines", accent: "numerals" },
  defaultVariant: "count",
  variants: {
    // the numerals pop one after the other, counting down the list
    count: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all(
          ["numeral-0", "numeral-2"].map((part, i) =>
            animate(
              `[data-part=${part}]`,
              { scale: [1, 0.7, 1.2, 1] },
              {
                duration: seconds * 0.6,
                delay: seconds * 0.4 * i,
                times: [0, 0.3, 0.65, 1],
                ease: ["easeInOut", ease.out, "easeInOut"],
              },
            ),
          ),
        ),
    },
    // the rows fade out together, then slide back in from the left edge in order
    slide: {
      clip: true,
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all(
          ROWS.map(({ part }, i) => {
            const start = 0.25 + i * 0.17
            const end = start + 0.4
            return Promise.all([
              animate(
                `[data-part=${part}]`,
                { opacity: [1, 0, 0, 1] },
                { duration: seconds, times: [0, 0.15, start, end], ease: "easeOut" },
              ),
              animate(
                `[data-part=${part}]`,
                { x: [0, 0, -7, 0] },
                { duration: seconds, times: [0, start - 0.01, start, end], ease: ["linear", "linear", ease.out] },
              ),
            ])
          }),
        ),
    },
    // the lines race each other like a bar chart; the first row wins, and its 1 jumps for it
    race: {
      duration: 1250,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...[
            { scaleX: [1, 0.15, 0.4, 0.55, 1.08, 1], times: [0, 0.18, 0.34, 0.48, 0.66, 1] },
            { scaleX: [1, 0.15, 0.6, 0.7, 0.7, 1], times: [0, 0.18, 0.34, 0.5, 0.72, 1] },
            { scaleX: [1, 0.15, 0.25, 0.5, 0.5, 1], times: [0, 0.18, 0.34, 0.52, 0.78, 1] },
          ].map(({ scaleX, times }, i) =>
            animate(`[data-part=line-${i}]`, { scaleX }, { duration: seconds, times, ease: "easeInOut" }),
          ),
          animate(
            "[data-part=numeral-0]",
            { y: [0, 0, 0.5, -1.5, 0, 0], scaleY: [1, 1, 0.8, 1.1, 0.88, 1] },
            {
              duration: seconds,
              times: [0, 0.46, 0.56, 0.7, 0.84, 1],
              ease: ["linear", "easeOut", "easeOut", "easeIn", "easeOut"],
            },
          ),
          animate(
            "[data-part=numeral-2]",
            { rotate: [0, 0, -14, 0] },
            { duration: seconds, times: [0, 0.5, 0.7, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {ROWS.map(({ part, y, numeral }, i) => (
        <g key={part} data-part={part}>
          {numeral && (
            <path data-part={`numeral-${i}`} d={numeral} stroke={slot.accent} style={pivot("50% 50%")} />
          )}
          <path data-part={`line-${i}`} d={`M11 ${y}h9`} style={pivot("0% 50%")} />
        </g>
      ))}
    </>
  ),
})
