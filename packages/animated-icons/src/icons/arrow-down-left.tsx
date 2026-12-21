"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "arrow-down-left": "dash" | "through" | "draw"
  }
}

/** 1 color. */
export const ArrowDownLeft = createAnimatedIcon({
  name: "arrow-down-left",
  family: "arrow",
  category: "arrows",
  keywords: ["diagonal", "southwest", "down left", "incoming", "receive", "direction", "corner"],
  slots: { primary: "arrow" },
  defaultVariant: "dash",
  variants: {
    // a short push along its own diagonal that settles back
    dash: {
      duration: 550,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=arrow]",
          { x: [0, -2.5, 0.5, 0], y: [0, 2.5, -0.5, 0] },
          { duration: seconds, times: [0, 0.4, 0.75, 1], ease: "easeInOut" },
        ),
    },
    // exits bottom-left, re-enters from the top-right
    through: {
      clip: true,
      duration: 700,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=arrow]",
          { x: [0, -7, 7, 0], y: [0, 7, -7, 0], opacity: [1, 0, 0, 1] },
          { duration: seconds, times: [0, 0.45, 0.55, 1], ease: "easeInOut" },
        ),
    },
    // the arrow retracts into its tail and grows back out, head and shaft as one piece
    // (hidden at zero, so the square cap never leaves a stray dot)
    draw: {
      duration: 800,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=arrow]",
          { scale: [1, 0, 1], opacity: [1, 0, 1] },
          { duration: seconds, times: [0, 0.4, 1], ease: "easeInOut" },
        ),
    },
  },
  render: () => (
    // head and shaft move as one piece, so the shaft can never poke through the point
    <g data-part="arrow" style={pivot("100% 0%")}>
      <path d="M18.5 5.5 6.5 17.5" />
      {/* a right-angled head, its arms as long as arrow-right's: the miter makes the point */}
      <path d="M14.5 18.5h-9v-9" />
    </g>
  ),
})
