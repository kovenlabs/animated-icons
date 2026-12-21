"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "list-checks": "check" | "stamp" | "clear"
  }
}

/** Item lines, exactly `list-todo`'s, 2 clear of the ticks on their left. */
const LINES = [
  { part: "line-0", d: "M13 6h8" },
  { part: "line-1", d: "M13 12h8" },
  { part: "line-2", d: "M13 18h8" },
] as const

/** `list-todo`'s tick, on the first and the last row. */
const TICKS = [
  { part: "tick-0", d: "M3 6l2 2 4-4", row: 0 },
  { part: "tick-1", d: "M3 18l2 2 4-4", row: 2 },
] as const

/** 2 colors: lines (primary), ticks (accent). */
export const ListChecks = createAnimatedIcon({
  name: "list-checks",
  family: "list",
  category: "layout",
  keywords: ["checklist", "tasks", "completed", "all done", "to-do list", "checks", "requirements", "verified"],
  slots: { primary: "lines", accent: "ticks" },
  defaultVariant: "check",
  variants: {
    // the ticks are wiped, then drawn again top to bottom; each one's item jumps as it is ticked off
    check: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all(
          TICKS.flatMap(({ part, row }, i) => {
            const start = 0.2 + i * 0.3
            return [
              // hidden until it has length: a square cap paints a dot at pathLength 0
              animate(
                `[data-part=${part}]`,
                { opacity: [1, 0, 0, 1, 1] },
                { duration: seconds, times: [0, 0.12, start, start + 0.01, 1] },
              ),
              animate(
                `[data-part=${part}]`,
                { pathLength: [1, 1, 0, 1, 1] },
                { duration: seconds, times: [0, start - 0.01, start, start + 0.22, 1], ease: "easeOut" },
              ),
              animate(
                `[data-part=${part}]`,
                { scale: [1, 1, 1.3, 1, 1] },
                {
                  duration: seconds,
                  times: [0, start + 0.12, start + 0.26, start + 0.42, 1],
                  ease: ["linear", ease.out, "easeInOut", "linear"],
                },
              ),
              animate(
                `[data-part=line-${row}]`,
                { x: [0, 0, 1.5, 0, 0], scaleX: [1, 0.7, 1, 1, 1], opacity: [1, 0.35, 1, 1, 1] },
                {
                  duration: seconds,
                  times: [0, start, start + 0.24, start + 0.42, 1],
                  ease: ["easeInOut", ease.out, "easeInOut", "linear"],
                },
              ),
            ]
          }),
        ),
    },
    // the ticks lift off the page toward you and are stamped down one after the other; the list jolts
    stamp: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part^=tick]",
            {
              scale: [1, 1.4, 1.4, 0.8, 1],
              rotate: [0, -16, -16, 3, 0],
              y: [0, -1, -1, 0, 0],
            },
            {
              duration: seconds * 0.7,
              times: [0, 0.35, 0.45, 0.65, 1],
              ease: ["easeOut", "linear", ease.in, ease.overshoot],
              delay: stagger(seconds * 0.26),
            },
          ),
          animate(
            "[data-part^=line]",
            { y: [0, 0, 1.5, -0.75, 0, 1.5, -0.5, 0] },
            { duration: seconds, times: [0, 0.44, 0.5, 0.58, 0.68, 0.76, 0.86, 1], ease: "easeOut" },
          ),
        ]),
    },
    // done and cleared: item by item the lines shoot out to the right, then a fresh list slides back in
    // and its ticks pop on
    clear: {
      duration: 1300,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...LINES.map(({ part }, i) => {
            const out = 0.22 + i * 0.07
            const back = 0.42 + i * 0.07
            return Promise.all([
              animate(
                `[data-part=${part}]`,
                { x: [0, 0, 12, 12, 0, 0] },
                {
                  duration: seconds,
                  times: [0, out - 0.18, out, back, back + 0.26, 1],
                  ease: ["linear", ease.in, "linear", ease.out, "linear"],
                },
              ),
              animate(
                `[data-part=${part}]`,
                { scaleX: [1, 1.2, 1.2, 1.2, 1, 1] },
                {
                  duration: seconds,
                  times: [0, out - 0.18, out, back, back + 0.26, 1],
                  ease: ["easeOut", "linear", "linear", ease.out, "linear"],
                },
              ),
            ])
          }),
          animate(
            "[data-part^=tick]",
            { scale: [1, 0, 0, 1.35, 1], rotate: [0, 40, -40, 0, 0] },
            {
              duration: seconds * 0.85,
              times: [0, 0.25, 0.5, 0.78, 1],
              ease: ["easeIn", snap, ease.out, "easeInOut"],
              delay: stagger(seconds * 0.12),
            },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {TICKS.map(({ part, d }) => (
        <path key={part} data-part={part} d={d} stroke={slot.accent} style={pivot("50% 50%")} />
      ))}
      {LINES.map(({ part, d }) => (
        <path key={part} data-part={part} d={d} style={pivot("0% 50%")} />
      ))}
    </>
  ),
})
