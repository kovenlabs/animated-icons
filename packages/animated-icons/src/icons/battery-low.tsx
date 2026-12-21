"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "battery-low": "drain" | "gasp" | "faint"
  }
}

/** 2 colors: shell + terminal (primary), last charge cell (accent). The cells it lost only exist in motion. */
export const BatteryLow = createAnimatedIcon({
  name: "battery-low",
  family: "battery",
  category: "devices",
  keywords: ["low power", "drained", "empty", "recharge", "dying", "power saving", "battery level"],
  slots: { primary: "shell + terminal", accent: "charge" },
  defaultVariant: "drain",
  variants: {
    // full again for a moment, it loses its cells one by one from the right, and the last one blinks for help
    drain: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=spent-2]",
            { opacity: [0, 1, 1, 0], scaleY: [0.4, 1, 1, 0] },
            { duration: seconds * 0.4, times: [0, 0.25, 0.6, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=spent-1]",
            { opacity: [0, 1, 1, 0], scaleY: [0.4, 1, 1, 0] },
            { duration: seconds * 0.55, times: [0, 0.18, 0.7, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=cell]",
            { opacity: [1, 1, 0.1, 1, 0.1, 1] },
            { duration: seconds, times: [0, 0.56, 0.66, 0.76, 0.86, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=battery]",
            { scale: [1, 1.04, 0.95, 1, 0.95, 1] },
            { duration: seconds, times: [0, 0.12, 0.66, 0.76, 0.86, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // short of breath: the last cell sinks to a sliver and claws its way back, twice, the shell heaving with it
    gasp: {
      duration: 1300,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.22, 0.4, 0.62, 0.8, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=cell]", { scaleY: [1, 0.2, 1.2, 0.2, 1.1, 1] }, timing),
          animate(
            "[data-part=battery]",
            { scaleY: [1, 0.84, 1.08, 0.84, 1.04, 1], scaleX: [1, 1.03, 0.98, 1.03, 0.99, 1] },
            timing,
          ),
        ])
      },
    },
    // out of juice: it sways, keels over onto its corner, and drops back flat with a thud
    faint: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=battery]",
            { x: [0, 0, 3, 3.3, 0, 0, 0], rotate: [0, 4, -16, -18, 0, 0, 0], scaleY: [1, 1, 1, 1, 0.8, 1.05, 1] },
            { duration: seconds, times: [0, 0.18, 0.45, 0.58, 0.72, 0.86, 1], ease: ["easeInOut", "easeInOut", "linear", ease.in, "easeOut", "easeInOut"] },
          ),
          animate(
            "[data-part=cell]",
            { opacity: [1, 1, 0.2, 0.2, 1] },
            { duration: seconds, times: [0, 0.2, 0.5, 0.72, 0.9], ease: "linear" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="battery" style={pivot("0% 100%")}>
      {/* the shell of `battery-charging`, closed */}
      <path d="M2 6h16v12H2Z" />
      <rect x="19" y="10" width="2" height="4" fill={slot.primary} stroke="none" />
      {/* one cell of the three in `battery-full` */}
      <g fill={slot.accent} stroke="none">
        <rect data-part="cell" x="5" y="9" width="2" height="6" style={pivot("50% 100%")} />
        <rect data-part="spent-1" x="9" y="9" width="2" height="6" style={flash("50% 100%")} />
        <rect data-part="spent-2" x="13" y="9" width="2" height="6" style={flash("50% 100%")} />
      </g>
    </g>
  ),
})
