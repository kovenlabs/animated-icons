"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    mushroom: "grow" | "bounce" | "spores"
  }
}

const SPOTS = [
  { cx: 8, cy: 9 },
  { cx: 12.5, cy: 7 },
  { cx: 16.5, cy: 9.5 },
]

/** Spores drift out from under either side of the cap and sink away. */
const SPORES = [
  { x: 5, y: 15, to: { x: [0, -1, 0.5, -1], y: [0, 2, 4, 7] } },
  { x: 18, y: 15, to: { x: [0, 1, -0.5, 1], y: [0, 2, 4, 7] } },
  { x: 2, y: 14.5, to: { x: [0, 1, -0.5, 0.5], y: [0, 2, 4, 6] } },
  { x: 21, y: 14.5, to: { x: [0, -1, 0.5, -0.5], y: [0, 2, 4, 6] } },
]

/** 2 colors: cap and stalk (primary), spots and spores (accent). */
export const Mushroom = createAnimatedIcon({
  name: "mushroom",
  category: "food",
  keywords: ["fungus", "toadstool", "forest", "shroom", "champignon", "nature", "spores", "food"],
  slots: { primary: "cap + stalk", accent: "spots + spores" },
  defaultVariant: "grow",
  variants: {
    // sinks into the ground, then shoots up overnight: the stalk stretches, the closed cap rides up on it and
    // opens like an umbrella, and the spots pop out last
    grow: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=mushroom]",
            { scaleY: [1, 0.12, 1.08, 0.95, 1] },
            { duration: seconds, times: [0, 0.25, 0.55, 0.72, 0.88], ease: ["easeIn", ease.out, "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=cap]",
            { scaleX: [1, 0.5, 0.5, 1.12, 0.96, 1] },
            { duration: seconds, times: [0, 0.25, 0.38, 0.64, 0.82, 1], ease: ["easeIn", "linear", ease.out, "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=spot]",
            { scale: [1, 0, 0, 1.5, 1] },
            { duration: seconds * 0.86, times: [0, 0.2, 0.62, 0.84, 1], ease: ["easeIn", "linear", "easeOut", "easeInOut"], delay: stagger(seconds * 0.07) },
          ),
        ]),
    },
    // something lands on it: the cap gives like a trampoline, flattens onto a bulging stalk, and springs back
    bounce: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cap]",
            {
              y: [0, 3, -1.2, 1, 0, 0],
              scaleY: [1, 0.62, 1.1, 0.92, 1.03, 1],
              scaleX: [1, 1.06, 0.95, 1.02, 0.99, 1],
            },
            { duration: seconds, times: [0, 0.22, 0.44, 0.64, 0.82, 1], ease: [ease.in, ease.out, "easeInOut", "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=stalk]",
            { scaleY: [1, 0.67, 1.13, 0.89, 1, 1], scaleX: [1, 1.3, 0.88, 1.08, 0.98, 1] },
            { duration: seconds, times: [0, 0.22, 0.44, 0.64, 0.82, 1], ease: [ease.in, ease.out, "easeInOut", "easeInOut", "easeInOut"] },
          ),
        ]),
    },
    // the cap puffs twice, shaking spores loose; they drift down from its rim in the still air
    spores: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cap]",
            { scaleX: [1, 0.88, 1.05, 0.9, 1.05, 1, 1], scaleY: [1, 1.1, 0.88, 1.08, 0.9, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.22, 0.34, 0.44, 0.58, 1], ease: "easeInOut" },
          ),
          ...SPORES.map(({ to }, i) =>
            animate(
              `[data-part=spore]:nth-of-type(${i + 1})`,
              { ...to, opacity: [0, 1, 1, 0] },
              { duration: seconds * 0.6, delay: seconds * (0.16 + (i >> 1) * 0.2), ease: "easeInOut" },
            ),
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g fill={slot.accent} stroke="none">
        {SPORES.map(({ x, y }) => (
          <circle key={x} data-part="spore" cx={x} cy={y} r="1" style={flash()} />
        ))}
      </g>
      <g data-part="mushroom" style={pivot("50% 100%")}>
        <path data-part="stalk" d="M9 13v6l1 3h4l1-3v-6" style={pivot("50% 100%")} />
        {/* a faceted dome; it sits on the stalk, so it squashes onto its flat underside */}
        <g data-part="cap" style={pivot("50% 100%")}>
          <path d="M2 13l2-6 5-4h6l5 4 2 6Z" />
          <g fill={slot.accent} stroke="none">
            {SPOTS.map((spot) => (
              <circle key={spot.cx} data-part="spot" {...spot} r="1.5" style={pivot("50% 50%")} />
            ))}
          </g>
        </g>
      </g>
    </>
  ),
})
