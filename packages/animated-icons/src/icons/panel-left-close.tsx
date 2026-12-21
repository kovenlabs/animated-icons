"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "panel-left-close": "close" | "nudge" | "flip"
  }
}

/** 3 colors: window frame (primary), panel edge (secondary), collapse chevron (accent). */
export const PanelLeftClose = createAnimatedIcon({
  name: "panel-left-close",
  family: "panel",
  category: "layout",
  keywords: ["collapse sidebar", "hide sidebar", "close panel", "side panel", "drawer", "navigation", "layout"],
  slots: { primary: "window frame", secondary: "panel edge", accent: "collapse chevron" },
  defaultVariant: "close",
  variants: {
    // the chevron leads the panel shut against the left edge, holds, then both slide back
    close: {
      duration: 1100,
      run: ({ animate, seconds }) => {
        const options = { duration: seconds, times: [0, 0.3, 0.6, 1], ease: ["easeInOut", "linear", ease.out] satisfies Easing[] }
        return Promise.all([
          animate("[data-part=edge]", { x: [0, -4, -4, 0] }, options),
          animate("[data-part=chevron]", { x: [0, -3, -3, 0] }, options),
        ])
      },
    },
    // the chevron taps left twice, pointing the way the panel will go
    nudge: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=chevron]",
          { x: [0, -2.5, 0, -2.5, 0] },
          { duration: seconds, times: [0, 0.25, 0.5, 0.75, 1], ease: "easeInOut" },
        ),
    },
    // the panel shuts and the chevron turns over in 3D to offer the way back, then both return
    flip: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=chevron]",
            { scaleX: [1, 0, -1.15, -1.15, 0, 1], scaleY: [1, 1.15, 1.15, 1.15, 1.15, 1] },
            {
              duration: seconds,
              times: [0, 0.18, 0.36, 0.56, 0.76, 1],
              ease: ["easeIn", "easeOut", "linear", "easeIn", "easeOut"],
            },
          ),
          animate(
            "[data-part=edge]",
            { x: [0, -3, -3, 0] },
            { duration: seconds, times: [0, 0.36, 0.56, 1], ease: ["easeInOut", "linear", "easeInOut"] },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <rect x="3" y="3" width="18" height="18" />
      <path data-part="edge" d="M9 4v16" stroke={slot.secondary} />
      {/* centred in the main area, pointing at the panel */}
      <path data-part="chevron" d="M16 9l-3 3 3 3" stroke={slot.accent} style={pivot("50% 50%")} />
    </>
  ),
})
