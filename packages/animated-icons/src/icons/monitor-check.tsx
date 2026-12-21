"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "monitor-check": "confirm" | "stamp" | "swivel"
  }
}

/** 2 colors: screen + stand (primary), tick and screen glow (accent). The glow only exists in motion. */
export const MonitorCheck = createAnimatedIcon({
  name: "monitor-check",
  family: "monitor",
  category: "devices",
  keywords: ["online", "system ok", "device verified", "setup complete", "display", "computer", "compatible", "healthy"],
  slots: { primary: "screen + stand", accent: "tick + glow" },
  defaultVariant: "confirm",
  variants: {
    // the tick draws itself across the screen, which lights up behind it, and the monitor bounces on its stand
    confirm: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=tick]",
            { pathLength: [0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.45, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=tick]",
            { opacity: [0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.17, 1], ease: "linear" },
          ),
          animate(
            "[data-part=glow]",
            { opacity: [0, 0, 1, 0] },
            { duration: seconds, times: [0, 0.35, 0.55, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=monitor]",
            { scaleY: [1, 1, 0.86, 1.04, 1], scaleX: [1, 1, 1.03, 0.98, 1] },
            { duration: seconds, times: [0, 0.4, 0.55, 0.75, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the tick is stamped onto the screen from in front of you, and the monitor rocks back from the blow
    stamp: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=tick]",
            { scale: [1.9, 0.8, 1.08, 1, 1], opacity: [0, 1, 1, 1, 1], rotate: [-18, 0, 0, 0, 0] },
            { duration: seconds, times: [0, 0.3, 0.46, 0.6, 1], ease: ["easeIn", "easeOut", "easeInOut", "linear"] },
          ),
          animate(
            "[data-part=screen]",
            { scale: [1, 1, 0.84, 1.03, 1], skewX: [0, 0, 5, -2, 0] },
            { duration: seconds, times: [0, 0.27, 0.4, 0.62, 0.85], ease: ["linear", "easeOut", "easeInOut", "easeInOut"] },
          ),
        ]),
    },
    // the screen swivels on its stand in perspective, one way then the other, to show everyone its tick
    swivel: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.28, 0.4, 0.7, 1] }
        return Promise.all([
          animate(
            "[data-part=screen]",
            { scaleX: [1, 0.6, 0.6, 0.6, 1], skewY: [0, 8, 8, -8, 0] },
            { ...timing, ease: ["easeInOut", "linear", "easeInOut", ease.overshoot] },
          ),
          // the tick floats a little in front of the glass
          animate("[data-part=tick]", { x: [0, -2, -2, 2, 0] }, { ...timing, ease: "easeInOut" }),
        ])
      },
    },
  },
  render: () => (
    <g data-part="monitor" style={pivot("50% 100%")}>
      {/* the two-legged neck and flat foot of `monitor` */}
      <path d="M10 16v5M14 16v5M7 21h10" />
      <g data-part="screen" style={pivot("50% 100%")}>
        <rect data-part="glow" x="3" y="4" width="18" height="11" fill={slot.accent} fillOpacity={0.25} stroke="none" style={flash()} />
        <path d="M2 3h20v13H2Z" />
        <path data-part="tick" d="M8 9.5l3 3L16 7" stroke={slot.accent} style={pivot("50% 50%")} />
      </g>
    </g>
  ),
})
