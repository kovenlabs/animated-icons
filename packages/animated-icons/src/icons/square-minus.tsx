"use client"

import type { Easing } from "motion/react"
import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "square-minus": "collapse" | "seesaw" | "slide"
  }
}

/** The box is a window: the bar is clipped to its inside, so it slides under the wall and never crosses it. */
function Drawing() {
  const clip = `square-minus-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the clip id), so it shapes its corners from context
  return useShapedDrawing(
    <>
      <clipPath id={clip}>
        <path d="M3.5 3.5h17v17h-17z" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <path data-part="minus" d="M8 12h8" stroke={slot.accent} style={pivot("50% 50%")} />
      </g>
      <path data-part="box" d="M3 3h18v18H3z" style={pivot("50% 50%")} />
    </>,
  )
}

/** 2 colors: box (primary), minus (accent). */
export const SquareMinus = createAnimatedIcon({
  name: "square-minus",
  family: "square",
  category: "actions",
  keywords: ["remove", "collapse", "subtract", "delete", "indeterminate", "less", "minus", "fold"],
  slots: { primary: "box", accent: "minus" },
  defaultVariant: "collapse",
  variants: {
    // the box folds down flat around its bar, like a collapsing section, then springs open again
    collapse: {
      duration: 1000,
      run: ({ animate, seconds }) => {
        const timing = {
          duration: seconds,
          times: [0, 0.32, 0.5, 0.74, 0.88, 1],
          ease: [ease.inOut, "linear", "easeOut", "easeInOut", "easeInOut"] as Easing[],
        }
        return Promise.all([
          animate(
            "[data-part=box]",
            { scaleY: [1, 0.42, 0.42, 1.08, 0.97, 1], scaleX: [1, 1.06, 1.06, 0.95, 1.01, 1] },
            timing,
          ),
          animate(
            "[data-part=minus]",
            { scaleX: [1, 1.35, 1.35, 0.8, 1.05, 1] },
            timing,
          ),
        ])
      },
    },
    // the bar tips like a seesaw, one end then the other, and the box leans against it
    seesaw: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=minus]", { rotate: [0, -32, 26, -14, 6, 0] }, { duration: seconds, ease: "easeInOut" }),
          animate("[data-part=box]", { rotate: [0, 7, -6, 3, -1, 0] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
    // the bar shoots out under the left wall, and another slides in from the right and brakes
    slide: {
      clip: false,
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=minus]",
            { x: [0, 1.5, -14, 14, -0.8, 0], scaleX: [1, 0.85, 1.2, 1.2, 0.95, 1] },
            {
              duration: seconds,
              times: [0, 0.18, 0.46, 0.47, 0.82, 1],
              ease: ["easeOut", ease.in, snap, "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=box]",
            { skewX: [0, -3, 7, 7, -3, 0] },
            { duration: seconds, times: [0, 0.18, 0.44, 0.52, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => <Drawing />,
})
