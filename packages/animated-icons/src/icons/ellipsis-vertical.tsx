"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "ellipsis-vertical": "menu" | "swivel" | "knock"
  }
}

/** The three 2×2 dots of `ellipsis`, stood on end: 7 apart down the middle. */
const DOTS = [
  { part: "dot-a", row: "row-a", y: 4 },
  { part: "dot-b", row: "row-b", y: 11 },
  { part: "dot-c", row: "row-c", y: 18 },
] as const

/** 1 color. */
export const EllipsisVertical = createAnimatedIcon({
  name: "ellipsis-vertical",
  family: "ellipsis",
  category: "navigation",
  keywords: ["more", "options", "menu", "kebab menu", "overflow", "actions", "vertical dots", "three dots"],
  slots: { primary: "dots" },
  defaultVariant: "menu",
  variants: {
    // the menu opens: each dot shoots out into a row in turn, top to bottom, holds, and gathers back into a dot
    menu: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all(
          DOTS.flatMap(({ part, row }, i) => {
            const timing = { duration: seconds * 0.8, delay: seconds * 0.1 * i }
            return [
              animate(
                `[data-part=${part}]`,
                { scale: [1, 0.5, 0.5, 1.25, 1] },
                { ...timing, times: [0, 0.12, 0.62, 0.8, 1], ease: "easeOut" },
              ),
              animate(
                `[data-part=${row}]`,
                { scaleX: [0.1, 0.1, 1, 0.94, 0.1], opacity: [0, 1, 1, 1, 0] },
                { ...timing, times: [0, 0.08, 0.32, 0.5, 0.68], ease: ["linear", ease.out, "linear", "easeIn"] },
              ),
            ]
          }),
        ),
    },
    // the column swings down to lie flat as an `ellipsis`, holds, and whips on round to stand up again
    swivel: {
      duration: 1100,
      run: ({ animate, seconds }) => {
        const easing: Easing[] = ["easeOut", ease.inOut, "linear", ease.inOut, "easeInOut"]
        return animate(
          "[data-part=dots]",
          { rotate: [0, -14, 90, 90, 372, 360], scale: [1, 1, 1, 1, 0.94, 1] },
          { duration: seconds, times: [0, 0.12, 0.38, 0.48, 0.85, 1], ease: easing },
        )
      },
    },
    // the top dot winds up and drops onto the middle one: the knock runs down the column, kicks the last dot
    // out, and comes back up
    knock: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=dot-a]",
            { y: [0, -2, 2.5, 0, 0, -1.6, 0], scaleY: [1, 1.15, 0.8, 1, 1, 1.1, 1] },
            {
              duration: seconds,
              times: [0, 0.18, 0.32, 0.46, 0.66, 0.82, 1],
              ease: ["easeOut", "easeIn", "easeOut", "linear", "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=dot-b]",
            { y: [0, 0, 2.4, 0, -2.4, 0], scaleY: [1, 1, 0.75, 1, 0.75, 1] },
            { duration: seconds, times: [0, 0.3, 0.4, 0.54, 0.68, 0.86], ease: "easeOut" },
          ),
          animate(
            "[data-part=dot-c]",
            { y: [0, 0, 2, -2.5, 0], scaleY: [1, 1, 1.15, 0.8, 1] },
            { duration: seconds, times: [0, 0.36, 0.48, 0.64, 0.8], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {DOTS.map(({ row, y }) => (
        <path key={row} data-part={row} d={`M4 ${y + 1}h16`} style={flash()} />
      ))}
      <g data-part="dots" style={pivot("50% 50%")}>
        {DOTS.map(({ part, y }) => (
          <rect key={part} data-part={part} x="11" y={y} width="2" height="2" style={pivot("50% 50%")} />
        ))}
      </g>
    </>
  ),
})
