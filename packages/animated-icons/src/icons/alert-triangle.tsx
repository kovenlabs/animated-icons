"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "alert-triangle": "shake" | "pop" | "flash"
  }
}

/** The sign, a mitered triangle on a crisp, pixel-aligned base. */
const SIGN = "M12 3l9.5 17h-19z"

/** 2 colors: triangle (primary), exclamation mark and warning light (accent). */
export const AlertTriangle = createAnimatedIcon({
  name: "alert-triangle",
  category: "status",
  keywords: ["warning", "caution", "danger", "error", "attention", "hazard"],
  slots: { primary: "triangle", accent: "exclamation mark + warning light" },
  defaultVariant: "shake",
  variants: {
    // the sign rocks on its base
    shake: {
      duration: 600,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=alert]",
          { rotate: [0, -8, 7, -5, 3, 0] },
          { duration: seconds, ease: "easeInOut" },
        ),
    },
    // ducks down on its base, then pops up tall with the mark punching out of it
    pop: {
      duration: 700,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.25, 0.55, 1], ease: ["easeOut", ease.out, "easeInOut"] as const }
        return Promise.all([
          animate("[data-part=alert]", { scaleY: [1, 0.82, 1.1, 1], scaleX: [1, 1.06, 1, 1] }, { ...timing, ease: [...timing.ease] }),
          animate("[data-part=mark]", { scale: [1, 0.8, 1.2, 1] }, { ...timing, ease: [...timing.ease] }),
        ])
      },
    },
    // a hazard light behind the sign flashes twice: the whole face lights up, swallowing the mark
    flash: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=light]",
          { opacity: [0, 1, 1, 0, 0, 1, 1, 0] },
          { duration: seconds, times: [0, 0.1, 0.28, 0.42, 0.52, 0.62, 0.8, 1], ease: "easeInOut" },
        ),
    },
  },
  render: () => (
    <g data-part="alert" style={pivot("50% 100%")}>
      <g data-part="mark" style={pivot("50% 50%")}>
        <path d="M12 10v3" stroke={slot.accent} />
        <rect x="11" y="16" width="2" height="2" fill={slot.accent} stroke="none" />
      </g>
      <path data-part="light" d={SIGN} fill={slot.accent} stroke="none" style={flash()} />
      <path d={SIGN} />
    </g>
  ),
})
