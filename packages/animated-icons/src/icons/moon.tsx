"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    moon: "rock" | "twinkle" | "rise"
  }
}

/**
 * A crescent from two true arcs (a moon is round): three quarters of a circle round (12, 12), then
 * back through the bite, a circle round (15, 9) through the same two horns.
 */
const CRESCENT = "M12 3A9 9 0 1 0 21 12A6.708 6.708 0 1 1 12 3Z"

/** Two four-pointed stars, one in the bite and a smaller one above it, clear of both horns. They only come out in `twinkle`. */
const STARS = ["M15.5 5.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z", "M20 2.5l.75 1.75 1.75.75-1.75.75L20 7.5l-.75-1.75L17.5 5l1.75-.75z"]

/** 2 colors: moon (primary), the stars that come out as it twinkles (accent). */
export const Moon = createAnimatedIcon({
  name: "moon",
  category: "weather",
  keywords: ["night", "dark mode", "crescent", "sleep", "evening", "theme", "lunar"],
  slots: { primary: "moon", accent: "stars" },
  defaultVariant: "rock",
  variants: {
    // the crescent rocks on its centre like a cradle
    rock: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate("[data-part=moon]", { rotate: [0, -18, 14, -7, 0] }, { duration: seconds, ease: "easeInOut" }),
    },
    // the stars come out: one after the other they flare open in the bite, turning, and go out again,
    // while the moon draws back from their light
    twinkle: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=star]",
            { scale: [0, 1.2, 1, 0], rotate: [-90, 0, 0, 45], opacity: [0, 1, 1, 0] },
            { duration: seconds * 0.75, times: [0, 0.4, 0.65, 1], delay: stagger(seconds * 0.25), ease: "easeInOut" },
          ),
          animate(
            "[data-part=moon]",
            { scale: [1, 0.92, 0.92, 1], x: [0, -0.5, -0.5, 0], y: [0, 0.5, 0.5, 0] },
            { duration: seconds, times: [0, 0.35, 0.65, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the moon lifts 2px and settles back with a soft landing
    rise: {
      duration: 800,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=moon]",
          { y: [0, -2, 0] },
          { duration: seconds, times: [0, 0.45, 1], ease: ["easeOut", ease.overshoot] },
        ),
    },
  },
  render: () => (
    <>
      <path data-part="moon" d={CRESCENT} style={pivot("50% 50%")} />
      <g fill={slot.accent} stroke="none">
        {STARS.map((d) => (
          <path key={d} data-part="star" d={d} style={flash()} />
        ))}
      </g>
    </>
  ),
})
