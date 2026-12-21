"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "corner-up-left": "turn" | "through" | "swing"
  }
}

/** 1 color: an arrow that runs up from its tail, turns the corner and points left. */
export const CornerUpLeft = createAnimatedIcon({
  name: "corner-up-left",
  family: "corner",
  category: "arrows",
  keywords: ["back", "return", "undo", "go back", "reply", "turn left", "arrow"],
  slots: { primary: "arrow" },
  defaultVariant: "turn",
  variants: {
    // fades out, then a small arrow sets off up from the tail with the line drawing on behind it; its head
    // dips out of sight in the corner, comes round pointing left and grows to full size as it runs out
    turn: {
      duration: 1100,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=arrow]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.18, 0.24, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=line]",
            { pathLength: [1, 1, 0.12, 0.35, 0.47, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.15, 0.16, 0.38, 0.46, 0.85, 1],
              ease: ["linear", "linear", "linear", "linear", "easeOut", "linear"],
            },
          ),
          animate(
            "[data-part=head]",
            {
              x: [0, 0, 16, 16, 16, 14, 0, 0],
              y: [0, 0, 8, 2, 0, 0, 0, 0],
              rotate: [0, 0, 90, 90, 90, 0, 0, 0],
              scale: [1, 1, 0.5, 0.5, 0, 0, 1, 1],
            },
            {
              duration: seconds,
              times: [0, 0.15, 0.16, 0.38, 0.46, 0.461, 0.85, 1],
              ease: ["linear", "linear", "linear", "linear", "linear", "easeOut", "linear"],
            },
          ),
        ]),
    },
    // shoots out left the way it points, then comes back in the way its tail does, up from the bottom
    through: {
      clip: true,
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=arrow]",
            { x: [0, 2, -22, 0, 0] },
            { duration: seconds, times: [0, 0.15, 0.45, 0.451, 1], ease: ["easeOut", "easeIn", snap, "linear"] },
          ),
          animate(
            "[data-part=arrow]",
            { y: [0, 0, 22, 0] },
            { duration: seconds, times: [0, 0.45, 0.451, 1], ease: ["linear", snap, ease.out] },
          ),
        ]),
    },
    // rocks on the end of its tail like a sign on a hook, each swing smaller than the last
    swing: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=arrow]",
          { rotate: [0, -14, 8, -5, 2, 0] },
          { duration: seconds, times: [0, 0.22, 0.45, 0.66, 0.84, 1], ease: "easeInOut" },
        ),
    },
  },
  render: () => (
    <g data-part="arrow" style={pivot("100% 100%")}>
      {/* authored from the tail so it draws on toward the head */}
      <path data-part="line" d="M20 20.5V9H4.5" />
      {/* a right-angled chevron: its miter makes the point, which is also where the head turns */}
      <path data-part="head" d="M9.5 14.5 4 9l5.5-5.5" style={pivot("0% 50%")} />
    </g>
  ),
})
