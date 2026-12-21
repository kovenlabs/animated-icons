"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "panel-right-open": "open" | "nudge" | "flip"
  }
}

/** 3 colors: window frame (primary), panel edge (secondary), expand chevron (accent). */
export const PanelRightOpen = createAnimatedIcon({
  name: "panel-right-open",
  family: "panel",
  category: "layout",
  keywords: ["expand sidebar", "show sidebar", "open panel", "side panel", "drawer", "navigation", "layout"],
  slots: { primary: "window frame", secondary: "panel edge", accent: "expand chevron" },
  defaultVariant: "open",
  variants: {
    // the panel tucks against the right edge, then sweeps open, pushing the chevron along to the left
    open: {
      duration: 1100,
      run: ({ animate, seconds }) => {
        const options = { duration: seconds, times: [0, 0.25, 0.4, 0.8, 1], ease: ["easeInOut", "linear", ease.out, "easeInOut"] satisfies Easing[] }
        return Promise.all([
          animate("[data-part=edge]", { x: [0, 4, 4, -1, 0] }, options),
          animate("[data-part=chevron]", { x: [0, 0, 0, -2, 0] }, options),
        ])
      },
    },
    // the chevron taps left twice, pointing the way the panel will open
    nudge: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=chevron]",
          { x: [0, -2, 0, -2, 0] },
          { duration: seconds, times: [0, 0.25, 0.5, 0.75, 1], ease: "easeInOut" },
        ),
    },
    // the chevron turns over in 3D to point back at the panel, which swells as it does, then both return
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
            { x: [0, -1, -1, 0] },
            { duration: seconds, times: [0, 0.36, 0.56, 1], ease: ["easeInOut", "linear", "easeInOut"] },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <rect x="3" y="3" width="18" height="18" />
      <path data-part="edge" d="M15 4v16" stroke={slot.secondary} />
      {/* in the main area, pointing away from the panel */}
      <path data-part="chevron" d="M10 9l-3 3 3 3" stroke={slot.accent} style={pivot("50% 50%")} />
    </>
  ),
})
