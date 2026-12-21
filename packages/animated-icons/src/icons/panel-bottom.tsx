"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "panel-bottom": "toggle" | "resize" | "swap"
  }
}

/** 2 colors: window frame (primary), docked panel (accent). */
export const PanelBottom = createAnimatedIcon({
  name: "panel-bottom",
  family: "panel",
  category: "layout",
  keywords: ["bottom panel", "drawer", "terminal", "console", "dock bottom", "split view", "layout"],
  slots: { primary: "window frame", accent: "docked panel" },
  defaultVariant: "toggle",
  variants: {
    // the panel folds shut against the bottom edge, waits, and springs back out
    toggle: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=panel]",
          { scaleY: [1, 0, 0, 1.25, 1] },
          { duration: seconds, times: [0, 0.28, 0.45, 0.78, 1], ease: ["easeIn", "linear", ease.out, "easeInOut"] },
        ),
    },
    // the panel's edge is dragged out to twice its size, let go, and settles back
    resize: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=panel]",
          { scaleY: [1, 2, 2, 0.8, 1] },
          { duration: seconds, times: [0, 0.35, 0.5, 0.8, 1], ease: ["easeInOut", "linear", ease.inOut, "easeOut"] },
        ),
    },
    // the panel is undocked, carried across to the top side, and brought back, rocking the window each time it lands
    swap: {
      clip: false,
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=panel]",
            { y: [0, -8, -8, 0] },
            { duration: seconds, times: [0, 0.36, 0.56, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=window]",
            { y: [0, 0, -1.5, 0, 0, 1.5, 0] },
            { duration: seconds, times: [0, 0.3, 0.38, 0.5, 0.82, 0.9, 1], ease: "easeOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="window" style={pivot("50% 50%")}>
      <rect x="3" y="3" width="18" height="18" />
      <rect data-part="panel" x="6" y="14" width="12" height="4" fill={slot.accent} stroke="none" style={pivot("50% 100%")} />
    </g>
  ),
})
