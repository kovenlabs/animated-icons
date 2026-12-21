"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "panel-bottom": "toggle" | "resize" | "flip"
  }
}

/** 2 colors: window frame (primary), panel edge (accent). `panel-right` turned on its side. */
export const PanelBottom = createAnimatedIcon({
  name: "panel-bottom",
  family: "panel",
  category: "layout",
  keywords: ["bottom panel", "drawer", "terminal", "console", "dock bottom", "split view", "layout"],
  slots: { primary: "window frame", accent: "panel edge" },
  defaultVariant: "toggle",
  variants: {
    // the panel slides shut against the bottom edge, holds, then slides back open
    toggle: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=edge]",
          { y: [0, 4, 4, 0] },
          { duration: seconds, times: [0, 0.3, 0.6, 1], ease: ["easeInOut", "linear", ease.out] },
        ),
    },
    // the panel edge is dragged taller, then springs back with a small give
    resize: {
      duration: 800,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=edge]",
          { y: [0, -4, 1, 0] },
          { duration: seconds, times: [0, 0.4, 0.75, 1], ease: "easeInOut" },
        ),
    },
    // the window tumbles over in 3D to show the panel docked at the top, then tumbles back
    flip: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=window]",
          { scaleY: [1, 0, -1, -1, 0, 1], skewX: [0, 6, 0, 0, -6, 0] },
          {
            duration: seconds,
            times: [0, 0.2, 0.4, 0.55, 0.75, 1],
            ease: ["easeIn", "easeOut", "linear", "easeIn", "easeOut"],
          },
        ),
    },
  },
  render: () => (
    <g data-part="window" style={pivot("50% 50%")}>
      <rect x="3" y="3" width="18" height="18" />
      <path data-part="edge" d="M4 15h16" stroke={slot.accent} />
    </g>
  ),
})
