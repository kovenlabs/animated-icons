"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    avocado: "pop" | "wobble" | "turn"
  }
}

/** A halved avocado, drawn upright: a narrow neck widening into a round belly. */
const BODY = "M10 1.5h4l2.5 3 .5 4 2.5 4V17l-3 4-3 1.5h-3L7.5 21l-3-4v-4.5L7 8.5l.5-4Z"

/** 2 colors: skin (primary), pit (accent). */
export const Avocado = createAnimatedIcon({
  name: "avocado",
  category: "food",
  keywords: ["guacamole", "fruit", "toast", "healthy", "vegan", "brunch", "pit", "food"],
  slots: { primary: "skin", accent: "pit" },
  defaultVariant: "pop",
  variants: {
    // squeezed at the waist until the pit pops up towards you, hangs there, and plops back into its hollow,
    // which sends a wobble through the flesh
    pop: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=avocado]",
            { scaleX: [1, 0.86, 1.06, 1, 1.12, 0.96, 1], scaleY: [1, 1.05, 0.97, 1, 0.88, 1.04, 1] },
            {
              duration: seconds,
              times: [0, 0.2, 0.32, 0.6, 0.7, 0.84, 1],
              ease: ["easeInOut", ease.out, "linear", "easeOut", "easeInOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=pit]",
            { scale: [1, 0.7, 1.42, 1.35, 0.8, 1.1, 1], y: [0, 0, -1.5, -1, 0, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.2, 0.38, 0.52, 0.66, 0.82, 1],
              ease: ["easeInOut", ease.out, "easeInOut", ease.in, "easeOut", "easeInOut"],
            },
          ),
        ]),
    },
    // a roly-poly: pushed over on its round belly it rocks back and forth, the loose pit sliding to the low side
    wobble: {
      duration: 1300,
      run: ({ animate, seconds }) => {
        const beat = { duration: seconds, times: [0, 0.18, 0.4, 0.6, 0.78, 0.9, 1], ease: "easeInOut" as Easing }
        return Promise.all([
          animate("[data-part=avocado]", { rotate: [0, -20, 12, -11, 6, -2, 0], x: [0, 0.5, -1, 0.5, 0, 0, 0] }, beat),
          animate("[data-part=pit]", { x: [0, -1.6, 1.6, -1.2, 0.6, 0, 0] }, { ...beat, delay: seconds * 0.04, duration: seconds * 0.96 }),
        ])
      },
    },
    // turned right round: the skin side has no pit, so it is gone while the back shows
    turn: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=avocado]",
            { scaleX: [1, 0, -1, -1, 0, 1.08, 1] },
            {
              duration: seconds,
              times: [0, 0.2, 0.38, 0.5, 0.68, 0.86, 1],
              ease: ["easeIn", "easeOut", "linear", "easeIn", "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=pit]",
            { opacity: [1, 1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.199, 0.2, 0.679, 0.68, 1], ease: ["linear", snap, "linear", snap, "linear"] },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="avocado" style={pivot("40% 100%")}>
      {/* leaning, the way a halved one rests on the board */}
      <g transform="rotate(30 12 12)">
        <path d={BODY} />
        <circle data-part="pit" cx="12" cy="14.5" r="3.5" fill={slot.accent} stroke="none" style={pivot("50% 50%")} />
      </g>
    </g>
  ),
})
