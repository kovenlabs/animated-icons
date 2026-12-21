"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    snowflake: "spin" | "sparkle" | "fall"
  }
}

/** Six arms, 60° apart, each turned into place from the one pointing up. */
const ARMS = [0, 60, 120, 180, 240, 300]

/** 2 colors: arms (primary), branch tips (accent). */
export const Snowflake = createAnimatedIcon({
  name: "snowflake",
  category: "weather",
  keywords: ["snow", "winter", "cold", "frost", "freeze", "ice", "christmas", "air conditioning"],
  slots: { primary: "arms", accent: "branch tips" },
  defaultVariant: "spin",
  variants: {
    // a third of a turn, easing in and out. The flake has six-fold symmetry, so the frame snaps back
    // to rest unseen at the end
    spin: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=flake]",
          { rotate: [0, 120, 0] },
          { duration: seconds, times: [0, 0.999, 1], ease: ["easeInOut", snap] },
        ),
    },
    // the branch tips flare one after another, round the flake
    sparkle: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=tip]",
          { scale: [1, 1.5, 1], opacity: [1, 0.6, 1] },
          { duration: seconds * 0.5, delay: stagger(seconds * 0.1), ease: "easeInOut" },
        ),
    },
    // flutters down out of the frame, swaying and turning as it sinks, and the next one drifts in from
    // above and rocks to a stop
    fall: {
      clip: true,
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=drift]",
            { y: [0, 24, -24, 0] },
            { duration: seconds, times: [0, 0.4, 0.401, 1], ease: ["easeIn", snap, ease.out] },
          ),
          animate(
            "[data-part=drift]",
            { x: [0, 3, -3, 2.5, -1, 0] },
            { duration: seconds, times: [0, 0.2, 0.4, 0.62, 0.82, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=flake]",
            { rotate: [0, 50, -60, 16, -6, 0] },
            { duration: seconds, times: [0, 0.4, 0.401, 0.7, 0.86, 1], ease: ["easeIn", snap, "easeOut", "easeInOut", "easeInOut"] },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="drift">
      <g data-part="flake" style={pivot("50% 50%")}>
        {ARMS.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 12 12)`}>
            <path d="M12 12V3" />
            <path data-part="tip" d="M9.5 3.5 12 6l2.5-2.5" stroke={slot.accent} style={pivot("50% 100%")} />
          </g>
        ))}
      </g>
    </g>
  ),
})
