"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    shield: "shine" | "pulse" | "parry"
  }
}

/** 2 colors: shield (primary), the gleam on its face (accent). */
export const Shield = createAnimatedIcon({
  name: "shield",
  family: "shield",
  category: "security",
  keywords: ["protection", "secure", "safe", "guard", "defense", "security", "privacy"],
  slots: { primary: "shield", accent: "gleam" },
  defaultVariant: "shine",
  variants: {
    // light runs over the metal: the gleam slides across the face and thins out at the far edge, comes round
    // again from the near one, and the shield turns a touch to catch it
    shine: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=gleam]",
            { x: [0, 4.5, -1, 0], scaleX: [1, 0.3, 0.3, 1] },
            { duration: seconds, times: [0, 0.5, 0.6, 1], ease: ["easeInOut", snap, "easeOut"] },
          ),
          animate(
            "[data-part=gleam]",
            { opacity: [1, 1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.32, 0.5, 0.6, 0.72, 1], ease: "linear" },
          ),
          animate(
            "[data-part=guard]",
            { scaleX: [1, 0.86, 1.04, 1], skewY: [0, 4, -2, 0] },
            { duration: seconds, times: [0, 0.4, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // shield and gleam pulse together, like a heartbeat
    pulse: {
      duration: 700,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=guard]",
          { scale: [1, 1.08, 1, 1.04, 1] },
          { duration: seconds, times: [0, 0.25, 0.5, 0.7, 1], ease: "easeInOut" },
        ),
    },
    // the shield raises and turns to parry a blow, then settles upright
    parry: {
      duration: 800,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=guard]",
          { rotate: [0, -10, -10, 3, 0], y: [0, -1.5, -1.5, 0, 0] },
          { duration: seconds, times: [0, 0.3, 0.55, 0.8, 1], ease: "easeInOut" },
        ),
    },
  },
  render: () => (
    <g data-part="guard" style={pivot("50% 100%")}>
      {/* the shield family's faceted outline: flat shoulders, straight sides, three facets down to the point */}
      <path d="M12 2l8 3v7l-3 5-5 4-5-4-3-5V5z" />
      {/* a gleam following the near shoulder, 2px inside the rim */}
      <path data-part="gleam" d="M8 13V8l4-1.5" stroke={slot.accent} style={pivot("50% 50%")} />
    </g>
  ),
})
