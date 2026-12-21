"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    home: "open" | "puff" | "bounce"
  }
}

/** Each puff starts inside the chimney, hidden behind it, and swells as it drifts up and away. */
const puff = { opacity: [0, 1, 1, 0], scale: [0.6, 1, 1.3, 1.5], x: [0, 0.5, 1.5, 2.5], y: [3, 0, -2, -3.5] }

/** 2 colors: house (primary), door and smoke (accent). */
export const Home = createAnimatedIcon({
  name: "home",
  category: "navigation",
  keywords: ["house", "start", "main", "dashboard", "homepage", "back home"],
  slots: { primary: "house", accent: "door + smoke" },
  defaultVariant: "open",
  variants: {
    // the door swings wide on its left hinge in perspective, holds a beat, then slams and the house jolts
    open: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=door]",
            { scaleX: [1, 0.25, 0.25, 1, 1], skewY: [0, 16, 16, 0, 0] },
            { duration: seconds, times: [0, 0.32, 0.5, 0.64, 1], ease: ["easeInOut", "linear", ease.in, "linear"] },
          ),
          animate(
            "[data-part=house]",
            { scaleY: [1, 1, 0.9, 1.03, 1], scaleX: [1, 1, 1.04, 0.98, 1] },
            { duration: seconds, times: [0, 0.62, 0.72, 0.86, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the house huffs like a steam engine: it squashes down three times, each one pushing a puff of smoke
    // out of the chimney
    puff: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=smoke]", puff, {
            duration: seconds * 0.45,
            delay: stagger(seconds * 0.24, { startDelay: seconds * 0.07 }),
            ease: "easeOut",
          }),
          animate(
            "[data-part=house]",
            { scaleY: [1, 0.82, 0.95, 0.82, 0.95, 0.82, 1.02, 1], scaleX: [1, 1.03, 1, 1.03, 1, 1.03, 0.99, 1] },
            { duration: seconds, times: [0, 0.12, 0.26, 0.36, 0.5, 0.6, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // a small hop that lands with a squash
    bounce: {
      duration: 650,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=house]",
          { y: [0, -2.5, 0, 0], scaleY: [1, 1.03, 0.95, 1] },
          { duration: seconds, times: [0, 0.4, 0.7, 1], ease: "easeOut" },
        ),
    },
  },
  render: () => (
    <>
      <g fill={slot.accent} stroke="none">
        {[0, 1, 2].map((i) => (
          <rect key={i} data-part="smoke" x="16" y="4" width="3" height="3" style={flash()} />
        ))}
      </g>
      <g data-part="house" style={pivot("50% 100%")}>
        {/* chimney: its foot follows the roof's slope */}
        <path d="M16 4h3v6l-3-3z" fill={slot.primary} stroke="none" />
        <path d="M3 12l9-9 9 9" />
        {/* the walls start inside the roof stroke so their square caps never poke through */}
        <path d="M5 11v10h14V11" />
        <rect data-part="door" x="10" y="14" width="4" height="6" fill={slot.accent} stroke="none" style={pivot("0% 50%")} />
      </g>
    </>
  ),
})
