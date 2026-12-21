"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    pretzel: "twist" | "salt" | "toss"
  }
}

/** Salt knocked off the dough: where each grain starts, just outside the rope, and where it flies. */
const SALT = [
  { x: 6, y: 4, to: { x: [0, -2, -4], y: [0, -3, 0] } },
  { x: 18, y: 4, to: { x: [0, 2, 4], y: [0, -3, 0] } },
  { x: 12, y: 8, to: { x: [0, 0.5, 1], y: [0, -6, -4] } },
  { x: 2.5, y: 14, to: { x: [0, -1, -1.5], y: [0, 1, 6] } },
  { x: 21.5, y: 14, to: { x: [0, 1, 1.5], y: [0, 1, 6] } },
]

/** 2 colors: rope of dough (primary), its two crossed ends and the salt (accent). */
export const Pretzel = createAnimatedIcon({
  name: "pretzel",
  category: "food",
  keywords: ["bretzel", "bakery", "snack", "salt", "bread", "german", "oktoberfest", "food"],
  slots: { primary: "loop", accent: "crossed ends + salt" },
  defaultVariant: "twist",
  variants: {
    // rolled and twisted by hand: the rope runs round into its two loops, then its ends fold down over the
    // front one after the other and are pressed in place
    twist: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          // hidden while too short to read, so its square caps never dot the counter
          animate(
            "[data-part=loop]",
            { opacity: [1, 0, 0, 1, 1], pathLength: [1, 1, 0, 0.05, 1] },
            { duration: seconds, times: [0, 0.1, 0.14, 0.17, 0.56], ease: ["easeOut", snap, "linear", "easeInOut"] },
          ),
          ...["l", "r"].map((side, i) =>
            animate(
              `[data-part=end-${side}]`,
              { opacity: [1, 0, 0, 1, 1], pathLength: [1, 1, 0, 0.15, 1] },
              {
                duration: seconds,
                times: [0, 0.1, 0.52 + i * 0.12, 0.54 + i * 0.12, 0.68 + i * 0.12],
                ease: ["easeOut", snap, "linear", "easeOut"],
              },
            ),
          ),
          animate(
            "[data-part=pretzel]",
            { scaleY: [1, 1, 0.9, 1.03, 1], scaleX: [1, 1, 1.05, 0.98, 1] },
            { duration: seconds, times: [0, 0.76, 0.84, 0.92, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // shaken by the ends: it shimmies hard and the grains of salt jump off all round
    salt: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=pretzel]",
            { rotate: [0, -10, 10, -10, 9, -5, 0], y: [0, -0.8, 0.4, -0.8, 0.4, 0, 0] },
            { duration: seconds, times: [0, 0.12, 0.26, 0.4, 0.54, 0.72, 1], ease: "easeInOut" },
          ),
          ...SALT.map(({ to }, i) =>
            animate(
              `[data-part=grain]:nth-of-type(${i + 1})`,
              { ...to, opacity: [0, 1, 0], rotate: [0, 90, 200] },
              { duration: seconds * 0.55, delay: seconds * (0.1 + (i % 3) * 0.12), ease: "easeOut" },
            ),
          ),
        ]),
    },
    // tossed like dough: it crouches, leaps, flips head over heels and slaps back down on its base
    toss: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=pretzel]",
            { y: [0, 0, -2.5, -2.5, 0, 0, 0], scaleY: [1, 0.8, 1.04, 1, 0.8, 1.05, 1], scaleX: [1, 1.08, 0.96, 1, 1.1, 0.98, 1] },
            {
              duration: seconds,
              times: [0, 0.15, 0.32, 0.58, 0.72, 0.86, 1],
              ease: ["easeOut", ease.out, "linear", ease.in, "easeOut", "easeInOut"] as Easing[],
            },
          ),
          animate(
            "[data-part=flip]",
            { scaleY: [1, 1, 0, -1, 0, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.2, 0.3, 0.41, 0.52, 0.64, 1],
              ease: ["linear", "easeIn", "easeOut", "easeIn", "easeOut", "linear"],
            },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="pretzel" style={pivot("50% 100%")}>
        <g data-part="flip" style={pivot("50% 50%")}>
          {/* the rope dips to the crossing between its two loops; the ends fold over its lower edge */}
          <path
            data-part="loop"
            d="M12 11.5L9.5 6 7 4H5L2 7.5V12l3 5.5L9 20h6l4-2.5 3-5.5V7.5L19 4h-2l-2.5 2L12 11.5"
          />
          <path data-part="end-l" d="M12 11.5L5 19.5" stroke={slot.accent} />
          <path data-part="end-r" d="M12 11.5l7 8" stroke={slot.accent} />
        </g>
      </g>
      <g fill={slot.accent} stroke="none">
        {SALT.map(({ x, y }) => (
          <rect key={`${x}-${y}`} data-part="grain" x={x - 1} y={y - 1} width="2" height="2" style={flash()} />
        ))}
      </g>
    </>
  ),
})
