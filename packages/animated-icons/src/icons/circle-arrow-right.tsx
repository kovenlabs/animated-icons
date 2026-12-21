"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "circle-arrow-right": "through" | "roll" | "shove"
  }
}

/** The ring is a porthole: the arrow is clipped to its inside, so it slides under the rim and never crosses it. */
function Drawing() {
  const clip = `circle-arrow-right-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the clip id), so it shapes its corners from context
  return useShapedDrawing(
    <g data-part="badge" style={pivot("50% 50%")}>
      <clipPath id={clip}>
        <circle cx="12" cy="12" r="9.5" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <g data-part="arrow" stroke={slot.accent} style={pivot("50% 50%")}>
          <path d="M7.5 12h9" />
          <path d="M12.5 8l4 4-4 4" />
        </g>
      </g>
      {/* a ring is round, so it gets a true circle */}
      <circle data-part="ring" cx="12" cy="12" r="10" style={pivot("50% 50%")} />
    </g>,
  )
}

/** 2 colors: ring (primary), arrow (accent). */
export const CircleArrowRight = createAnimatedIcon({
  name: "circle-arrow-right",
  family: "circle",
  category: "arrows",
  keywords: ["next", "forward", "continue", "go", "proceed", "right", "submit", "advance"],
  slots: { primary: "ring", accent: "arrow" },
  defaultVariant: "through",
  variants: {
    // the arrow winds back, shoots out under the rim, and a new one slides in from the far side
    through: {
      clip: false,
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=arrow]",
            { x: [0, -1.5, 16, -16, 0.8, 0], scaleX: [1, 0.85, 1.15, 1.15, 0.95, 1] },
            {
              duration: seconds,
              times: [0, 0.18, 0.46, 0.47, 0.82, 1],
              ease: ["easeOut", ease.in, snap, "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=ring]",
            { scaleX: [1, 1, 1.05, 0.97, 1], scaleY: [1, 1, 0.94, 1.03, 1] },
            { duration: seconds, times: [0, 0.3, 0.46, 0.75, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the badge rolls off to the right like a wheel and rolls back in from the left
    roll: {
      clip: true,
      duration: 1300,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=badge]",
          { x: [0, 25, -25, 0], rotate: [0, 143, -143, 0] },
          { duration: seconds, times: [0, 0.47, 0.48, 1], ease: ["easeIn", snap, ease.out] },
        ),
    },
    // the arrow butts the inside of the ring twice, and the ring bulges forward with each shove
    shove: {
      duration: 900,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.18, 0.32, 0.5, 0.66, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate(
            "[data-part=arrow]",
            { x: [0, -2, 2, -1, 1.5, 0], scaleX: [1, 0.8, 1.15, 0.9, 1.1, 1] },
            timing,
          ),
          animate(
            "[data-part=badge]",
            { skewX: [0, 6, -10, 3, -6, 0], scaleY: [1, 0.98, 0.93, 1, 0.96, 1] },
            timing,
          ),
        ])
      },
    },
  },
  render: () => <Drawing />,
})
