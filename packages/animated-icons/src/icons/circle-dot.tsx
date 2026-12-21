"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "circle-dot": "select" | "press" | "pulse"
  }
}

/** 2 colors: ring (primary), dot (accent). */
export const CircleDot = createAnimatedIcon({
  name: "circle-dot",
  family: "circle",
  category: "actions",
  keywords: ["radio", "selected", "option", "choice", "checked", "target", "record"],
  slots: { primary: "ring", accent: "dot" },
  defaultVariant: "select",
  variants: {
    // the dot pops in from nothing and lands with a little overshoot, like a radio being picked
    select: {
      duration: 550,
      run: ({ animate, seconds }) =>
        animate("[data-part=dot]", { scale: [0, 1] }, { duration: seconds, ease: ease.overshoot }),
    },
    // pressed like a button: the whole radio dips in and springs back
    press: {
      duration: 500,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=radio]",
          { scale: [1, 0.88, 1.03, 1] },
          { duration: seconds, times: [0, 0.35, 0.7, 1], ease: "easeInOut" },
        ),
    },
    // the dot beats twice, each beat sending a ripple out to the ring, which gives as it arrives
    pulse: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=dot]",
            { scale: [1, 1.25, 0.7, 1.25, 0.7, 1] },
            { duration: seconds, times: [0, 0.12, 0.34, 0.5, 0.72, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=ripple]",
            { opacity: [0, 0, 1, 0, 0, 1, 0, 0], scale: [0.85, 0.85, 0.95, 1.1, 0.85, 0.95, 1.1, 1.1] },
            { duration: seconds, times: [0, 0.1, 0.24, 0.42, 0.48, 0.62, 0.8, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=ring]",
            { scale: [1, 1, 1.05, 1, 1.05, 1] },
            { duration: seconds, times: [0, 0.26, 0.4, 0.62, 0.78, 1], ease: "easeOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="radio" style={pivot("50% 50%")}>
      {/* a ring is round, so it gets a true circle */}
      <circle data-part="ring" cx="12" cy="12" r="10" style={pivot("50% 50%")} />
      {/* only there while it pulses: it runs from the dot to the ring without touching either */}
      <circle data-part="ripple" cx="12" cy="12" r="6.25" stroke={slot.accent} style={flash()} />
      {/* a solid square dot, well clear of the ring even at its widest pulse: the corners round it at render */}
      <rect data-part="dot" x="9" y="9" width="6" height="6" fill={slot.accent} stroke="none" style={pivot("50% 50%")} />
    </g>
  ),
})
