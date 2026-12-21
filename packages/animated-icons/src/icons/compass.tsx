"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    compass: "swing" | "spin" | "tilt"
  }
}

/** 3 colors: case (primary), south half of the needle (secondary), north half (accent). */
export const Compass = createAnimatedIcon({
  name: "compass",
  category: "navigation",
  keywords: ["direction", "north", "explore", "navigate", "orientation", "bearing", "discover"],
  slots: { primary: "case", secondary: "needle south", accent: "needle north" },
  defaultVariant: "swing",
  variants: {
    // the needle is knocked off north, swings back past it and settles
    swing: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        animate("[data-part=needle]", { rotate: [0, -25, 16, -8, 3, 0] }, { duration: seconds, ease: "easeInOut" }),
    },
    // spins a full turn, overshoots and finds north again
    spin: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=needle]",
          { rotate: [0, 390, 348, 366, 360] },
          { duration: seconds, times: [0, 0.45, 0.7, 0.85, 1], ease: "easeInOut" },
        ),
    },
    // laid flat in the hand: the case tips back into perspective, the needle floats round on it, and the
    // compass stands up again
    tilt: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=compass]",
            { scaleY: [1, 0.5, 0.5, 1], skewX: [0, -14, -14, 0], y: [0, 2, 2, 0] },
            { duration: seconds, times: [0, 0.25, 0.72, 1], ease: ["easeInOut", "linear", ease.overshoot] },
          ),
          animate(
            "[data-part=needle]",
            { rotate: [0, -20, 200, 160, 180, 360] },
            { duration: seconds, times: [0, 0.15, 0.45, 0.58, 0.7, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="compass" style={pivot("50% 50%")}>
      {/* the case is round, so it gets a true circle */}
      <circle cx="12" cy="12" r="10" />
      {/* the needle rests pointing north-east; it turns on the centre of the case */}
      <g transform="rotate(45 12 12)">
        <g data-part="needle" stroke="none" style={pivot("50% 50%")}>
          <path d="M12 4.5l3 7.5H9Z" fill={slot.accent} />
          <path d="M9 12h6l-3 7.5Z" fill={slot.secondary} />
        </g>
      </g>
    </g>
  ),
})
