"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "circle-minus": "subtract" | "propeller" | "flip"
  }
}

/** 2 colors: ring (primary), minus (accent). */
export const CircleMinus = createAnimatedIcon({
  name: "circle-minus",
  family: "circle",
  category: "actions",
  keywords: ["remove", "subtract", "delete", "decrease", "less", "minus", "zoom out", "exclude"],
  slots: { primary: "ring", accent: "minus" },
  defaultVariant: "subtract",
  variants: {
    // an upright grows out of the bar to make a plus, then is slammed flat: the bar splays wide and the ring flinches
    subtract: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=upright]",
            { scaleY: [0, 1.1, 1, 0], opacity: [0, 1, 1, 0] },
            { duration: seconds * 0.6, times: [0, 0.45, 0.7, 1], ease: ["easeOut", "easeInOut", ease.in] },
          ),
          animate(
            "[data-part=minus]",
            { scaleX: [1, 0.8, 0.8, 1.3, 0.92, 1] },
            { duration: seconds, times: [0, 0.27, 0.55, 0.68, 0.84, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=ring]",
            { scaleX: [1, 0.96, 0.96, 1.05, 0.98, 1], scaleY: [1, 1.04, 1.04, 0.86, 1.03, 1] },
            { duration: seconds, times: [0, 0.27, 0.55, 0.68, 0.84, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the bar whirls like a propeller, a turn and a half, and coasts to a stop; the ring swells with the draught
    propeller: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=minus]",
            { rotate: [0, -25, 740, 720], scaleX: [1, 0.9, 1.1, 1] },
            { duration: seconds, times: [0, 0.18, 0.85, 1], ease: ["easeOut", "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=ring]",
            { scale: [1, 0.9, 1.05, 1] },
            { duration: seconds, times: [0, 0.2, 0.6, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the whole badge turns head over heels like a tossed coin, edge-on twice
    flip: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=badge]",
          { scaleY: [1, -1, 1.08, 1], scaleX: [1, 0.92, 0.98, 1] },
          { duration: seconds, times: [0, 0.42, 0.82, 1], ease: "easeInOut" },
        ),
    },
  },
  render: () => (
    <g data-part="badge" style={pivot("50% 50%")}>
      {/* a ring is round, so it gets a true circle */}
      <circle data-part="ring" cx="12" cy="12" r="10" style={pivot("50% 50%")} />
      <g stroke={slot.accent}>
        <path data-part="upright" d="M12 8v8" style={flash()} />
        <path data-part="minus" d="M8 12h8" style={pivot("50% 50%")} />
      </g>
    </g>
  ),
})
