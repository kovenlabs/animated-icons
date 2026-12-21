"use client"

import { stagger, type Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    cheese: "holes" | "scurry" | "melt"
  }
}

const HOLES = [
  { cx: 6, cy: 16 },
  { cx: 13.5, cy: 14.5 },
  { cx: 18, cy: 16.5 },
]

/** 2 colors: wedge (primary), holes (accent). */
export const Cheese = createAnimatedIcon({
  name: "cheese",
  category: "food",
  keywords: ["wedge", "swiss", "cheddar", "dairy", "mouse", "emmental", "gouda", "food"],
  slots: { primary: "wedge", accent: "holes" },
  defaultVariant: "holes",
  variants: {
    // ripening: the wedge swells like dough as bubbles grow inside, and the holes pop open one after another,
    // each with a little kick
    holes: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=hole]",
            { scale: [1, 0, 0, 1.75, 0.85, 1] },
            {
              duration: seconds * 0.76,
              times: [0, 0.16, 0.36, 0.62, 0.8, 1],
              ease: ["easeIn", "linear", ease.out, "easeInOut", "easeInOut"],
              delay: stagger(seconds * 0.12),
            },
          ),
          animate(
            "[data-part=cheese]",
            { scaleY: [1, 0.9, 1.03, 0.97, 1.04, 0.97, 1.03, 0.99, 1], scaleX: [1, 1.03, 0.98, 1.01, 0.98, 1.01, 0.98, 1, 1] },
            { duration: seconds, times: [0, 0.16, 0.36, 0.44, 0.52, 0.6, 0.7, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // stolen by a mouse: two tugs, and it scurries out of the frame bouncing along, then is pushed back in from
    // the other side and skids to a stop
    scurry: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cheese]",
            { x: [0, 1.5, 0, 2, 26, -26, 1.5, 0] },
            {
              duration: seconds,
              times: [0, 0.08, 0.14, 0.22, 0.46, 0.461, 0.84, 1],
              ease: ["easeOut", "easeInOut", "easeOut", "easeIn", snap, "easeOut", "easeInOut"] as Easing[],
            },
          ),
          animate(
            "[data-part=cheese]",
            { skewX: [0, -8, 0, -10, -14, -14, 12, -4, 0], y: [0, 0, 0, 0, -1.5, 0, 0, 0, 0] },
            { duration: seconds, times: [0, 0.08, 0.14, 0.22, 0.34, 0.6, 0.8, 0.9, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // left in the sun: the wedge sags and spreads, a drip runs down its side and drops off, then it pulls
    // itself together
    melt: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cheese]",
            { scaleY: [1, 0.76, 0.74, 1.05, 0.98, 1], scaleX: [1, 1.05, 1.05, 0.97, 1.01, 1] },
            { duration: seconds, times: [0, 0.36, 0.62, 0.78, 0.9, 1], ease: ["easeInOut", "linear", ease.out, "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=hole]",
            { y: [0, 0.4, 0.5, -0.4, 0, 0], scaleY: [1, 1.5, 1.6, 0.9, 1, 1], scaleX: [1, 0.9, 0.85, 1.1, 1, 1] },
            { duration: seconds, times: [0, 0.36, 0.62, 0.78, 0.9, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=drip]",
            { scaleY: [0, 1, 1, 0], opacity: [1, 1, 1, 0] },
            { duration: seconds * 0.7, delay: seconds * 0.1, times: [0, 0.6, 0.72, 0.9], ease: ["easeIn", "linear", "easeOut"] },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="cheese" style={pivot("50% 100%")}>
      {/* a wedge seen from its cut side: the sloping top above, the thick face below */}
      <path d="M2 11l13-7 7 7v9H2Z" />
      <path d="M3 11h18" />
      {/* the drip runs from the top edge down the face, between two holes */}
      <path data-part="drip" d="M8.75 11h2v5l-1 1.5-1-1.5Z" fill={slot.primary} stroke="none" style={flash("50% 0%")} />
      <g fill={slot.accent} stroke="none">
        {HOLES.map((hole) => (
          <circle key={hole.cx} data-part="hole" {...hole} r="1.5" style={pivot("50% 50%")} />
        ))}
      </g>
    </g>
  ),
})
