"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "square-plus": "stamp" | "tumble" | "assemble"
  }
}

/** The four arms of the plus, each its own stroke from the centre out, with the way it pulls apart. */
const ARMS = [
  { part: "arm-up", d: "M12 12V8", axis: "y", squeeze: "scaleY", out: -2.5 },
  { part: "arm-right", d: "M12 12h4", axis: "x", squeeze: "scaleX", out: 2.5 },
  { part: "arm-down", d: "M12 12v4", axis: "y", squeeze: "scaleY", out: 2.5 },
  { part: "arm-left", d: "M12 12H8", axis: "x", squeeze: "scaleX", out: -2.5 },
] as const

/** 2 colors: box (primary), plus (accent). */
export const SquarePlus = createAnimatedIcon({
  name: "square-plus",
  family: "square",
  category: "actions",
  keywords: ["add", "new", "create", "insert", "expand", "add box", "new item", "plus"],
  slots: { primary: "box", accent: "plus" },
  defaultVariant: "stamp",
  variants: {
    // the plus lifts off toward you, twists a quarter turn (its own pose again, so it snaps back unseen), and
    // stamps down: the box squashes under it and springs up
    stamp: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=plus]",
            { scale: [1, 1.55, 1.55, 0.85, 1, 1], rotate: [0, 60, 90, 90, 90, 0] },
            {
              duration: seconds,
              times: [0, 0.3, 0.42, 0.58, 0.999, 1],
              ease: ["easeOut", "easeOut", ease.in, "easeOut", snap],
            },
          ),
          animate(
            "[data-part=box]",
            { scale: [1, 0.96, 0.96, 0.84, 1.04, 1] },
            { duration: seconds, times: [0, 0.3, 0.5, 0.62, 0.82, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the box tumbles a quarter turn like a rolled block while its plus turns the other way
    tumble: {
      duration: 1000,
      run: ({ animate, seconds }) => {
        const timing = {
          duration: seconds,
          times: [0, 0.15, 0.6, 0.8, 0.999, 1],
          ease: ["easeOut", "easeInOut", "easeOut", "easeInOut", snap] as Easing[],
        }
        return Promise.all([
          animate(
            "[data-part=box]",
            { rotate: [0, -8, 96, 88, 90, 0], scale: [1, 0.92, 0.84, 1.02, 1, 1] },
            timing,
          ),
          animate(
            "[data-part=plus]",
            { rotate: [0, 8, -96, -88, -90, 0], scale: [1, 0.9, 1.15, 1, 1, 1] },
            timing,
          ),
        ])
      },
    },
    // the four arms break off and shrink away toward the walls, then snap together in the middle and the box jolts
    assemble: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...ARMS.map(({ part, axis, squeeze, out }) =>
            animate(
              `[data-part=${part}]`,
              { [axis]: [0, out, out, 0, 0], [squeeze]: [1, 0.4, 0.4, 1.15, 1] },
              { duration: seconds, times: [0, 0.3, 0.45, 0.62, 1], ease: ["easeOut", "linear", ease.in, "easeOut"] },
            ),
          ),
          animate(
            "[data-part=box]",
            { scale: [1, 1.05, 1.05, 0.9, 1.03, 1] },
            { duration: seconds, times: [0, 0.3, 0.5, 0.66, 0.84, 1], ease: "easeOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <path data-part="box" d="M3 3h18v18H3z" style={pivot("50% 50%")} />
      <g data-part="plus" stroke={slot.accent} style={pivot("50% 50%")}>
        {ARMS.map(({ part, d }) => (
          <path key={part} data-part={part} d={d} style={pivot("50% 50%")} />
        ))}
      </g>
    </>
  ),
})
