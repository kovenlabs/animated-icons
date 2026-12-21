"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "hot-air-balloon": "drift" | "burn" | "fly-away"
  }
}

/** 2 colors: envelope and basket (primary), gore and burner flame (accent). */
export const HotAirBalloon = createAnimatedIcon({
  name: "hot-air-balloon",
  category: "transport",
  keywords: ["balloon", "flight", "float", "sky", "adventure", "travel", "aerostat", "ride"],
  slots: { primary: "envelope + basket", accent: "gore + flame" },
  defaultVariant: "drift",
  variants: {
    // carried on the breeze: it sways from side to side, the basket swinging late underneath like a pendulum
    drift: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=balloon]",
            { x: [0, -1.5, 1.5, -0.8, 0], y: [0, -0.8, 0, -0.8, 0], rotate: [0, -8, 8, -4, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate("[data-part=basket]", { rotate: [0, 9, -11, 7, 0] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
    // the burner roars twice: a flame leaps up from the basket and the envelope swells and lifts with the heat
    burn: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=flame]",
            { opacity: [0, 1, 1, 0, 0, 1, 1, 0], scaleY: [0.2, 1.1, 0.8, 0.2, 0.2, 1.2, 0.8, 0.2] },
            { duration: seconds, times: [0, 0.1, 0.25, 0.35, 0.45, 0.55, 0.72, 0.85], ease: "easeOut" },
          ),
          animate(
            "[data-part=envelope]",
            { scaleX: [1, 0.94, 1.07, 0.96, 1.08, 1], scaleY: [1, 0.96, 1.03, 0.97, 1.04, 1] },
            { duration: seconds, times: [0, 0.1, 0.35, 0.5, 0.78, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=gore]",
            { scaleX: [1, 0.75, 1.5, 0.9, 1.5, 1] },
            { duration: seconds, times: [0, 0.1, 0.35, 0.5, 0.78, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // cast off: it dips, floats away out of the top turning as it goes, and rises back in from below
    "fly-away": {
      clip: true,
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=balloon]",
            { y: [0, 1, -26, 26, 0], x: [0, 0, 2, -2, 0], rotate: [0, 0, 6, -6, 0] },
            { duration: seconds, times: [0, 0.14, 0.5, 0.501, 1], ease: ["easeOut", "easeIn", snap, ease.out] },
          ),
          animate(
            "[data-part=gore]",
            { scaleX: [1, 1, 2, 0.5, 1] },
            { duration: seconds, times: [0, 0.14, 0.42, 0.72, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="balloon" style={pivot("50% 40%")}>
      <g data-part="envelope" style={pivot("50% 100%")}>
        {/* the envelope is round, a true circle, with one gore bulging down its face */}
        <ellipse data-part="gore" cx="12" cy="8.5" rx="2.5" ry="6.5" stroke={slot.accent} style={pivot("50% 50%")} />
        <circle cx="12" cy="8.5" r="6.5" />
      </g>
      <path data-part="flame" d="M12 14.5l1.5 2v2h-3v-2Z" fill={slot.accent} stroke="none" style={flash("50% 100%")} />
      {/* ropes draw in from the envelope's sides to a small basket slung below it */}
      <g data-part="basket" style={pivot("50% 0%")}>
        <path d="M7.5 13.2 9.5 19M16.5 13.2l-2 5.8" />
        <path d="M9.5 19h5v3h-5Z" fill={slot.primary} />
      </g>
    </g>
  ),
})
