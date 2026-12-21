"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    flask: "bubble" | "swirl" | "fill"
  }
}

/** 2 colors: glass (primary), liquid + bubbles (accent). The bubbles only exist in motion. */
export const Flask = createAnimatedIcon({
  name: "flask",
  category: "education",
  keywords: ["lab", "chemistry", "science", "experiment", "beaker", "erlenmeyer", "physics", "laboratory"],
  slots: { primary: "glass", accent: "liquid + bubbles" },
  defaultVariant: "bubble",
  variants: {
    // the mixture boils: the liquid heaves, the flask shivers on its base and three fat bubbles rise into
    // the neck one after another, each one popping under the lip
    bubble: {
      clip: false,
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=liquid]",
            { scaleY: [1, 1.35, 0.85, 1.25, 0.9, 1] },
            { duration: seconds, times: [0, 0.2, 0.4, 0.6, 0.8, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=flask]",
            { rotate: [0, -2.5, 2.5, -2.5, 2.5, -1.5, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=bubble]",
            { opacity: [0, 1, 1, 0], y: [0, -3, -8.5, -8.5], scale: [0.8, 1.2, 1.2, 1.9] },
            {
              duration: seconds * 0.5,
              delay: stagger(seconds * 0.25),
              times: [0, 0.2, 0.8, 1],
              ease: ["easeOut", "easeInOut", ease.out],
            },
          ),
        ]),
    },
    // the flask is swirled on its base, the way a mixture is stirred
    swirl: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate("[data-part=flask]", { rotate: [0, -8, 6, -3, 0] }, { duration: seconds, ease: "easeInOut" }),
    },
    // the liquid drains away and is poured back in
    fill: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=liquid]",
          { scaleY: [1, 0, 0, 1] },
          { duration: seconds, times: [0, 0.4, 0.5, 1], ease: "easeInOut" },
        ),
    },
  },
  render: () => (
    <g data-part="flask" style={pivot("50% 100%")}>
      {/* a conical flask: a lipped neck, straight sloping shoulders and a short upright foot */}
      <path d="M7 2h10M9 2v6l-6 10v4h18v-4l-6-10V2" />
      {/* the liquid keeps 2px clear of the glass all round */}
      <path data-part="liquid" d="M9.5 13h5l3 5v1h-11v-1z" fill={slot.accent} stroke="none" style={pivot("50% 100%")} />
      {/* the bubbles wait just under the liquid's surface (accent on accent, so unseen) and rise from it,
          centred in the neck, clear of either wall */}
      {[0, 1, 2].map((i) => (
        <rect key={i} data-part="bubble" x="11" y="13.5" width="2" height="2" fill={slot.accent} stroke="none" style={flash()} />
      ))}
    </g>
  ),
})
