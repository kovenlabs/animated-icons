"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "star-half": "rate" | "turn" | "tip"
  }
}

/** The five-pointed `star`. */
const STAR = "M12 3 15 9 21.5 9.5 17 14.5 18 21 12 18 6 21 7 14.5 2.5 9.5 9 9Z"

/** The fill is a plain block behind the outline, clipped to the star, so it can sweep across like a level. */
function Drawing() {
  const clip = `star-half-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the clip id), so it shapes its corners from context
  return useShapedDrawing(
    <g data-part="star" style={pivot("50% 55%")}>
      <clipPath id={clip}>
        <path d={STAR} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect
          data-part="fill"
          x="2.5"
          y="3"
          width="9.5"
          height="18"
          fill={slot.accent}
          stroke="none"
          style={pivot("0% 50%")}
        />
      </g>
      <path d={STAR} />
    </g>,
  )
}

/** 2 colors: outline (primary), left half (accent). */
export const StarHalf = createAnimatedIcon({
  name: "star-half",
  family: "star",
  category: "status",
  keywords: ["rating", "half star", "review", "score", "favorite", "half", "stars"],
  slots: { primary: "outline", accent: "left half" },
  defaultVariant: "rate",
  variants: {
    // the rating empties, floods right across to a full star, and drops back to the half mark
    rate: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=fill]",
            { scaleX: [1, 0, 2, 2, 0.85, 1] },
            { duration: seconds, times: [0, 0.2, 0.5, 0.62, 0.86, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=star]",
            { scale: [1, 0.9, 1.14, 1.08, 1, 1] },
            { duration: seconds, times: [0, 0.2, 0.5, 0.62, 0.86, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the star spins on its vertical axis, so the full half swaps sides and comes round again
    turn: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=star]",
          { scaleX: [1, -1, -1, 1], y: [0, -1.5, -1.5, 0] },
          { duration: seconds, times: [0, 0.38, 0.58, 1], ease: "easeInOut" },
        ),
    },
    // the full half is heavy: the star tips over to that side, swings back and rocks to a stop
    tip: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=star]",
          { rotate: [0, 6, -38, 16, -8, 0], y: [0, 0, 0.8, 0, 0, 0] },
          { duration: seconds, times: [0, 0.14, 0.4, 0.64, 0.83, 1], ease: ["easeOut", ease.inOut, "easeInOut", "easeInOut", "easeInOut"] },
        ),
    },
  },
  render: () => <Drawing />,
})
