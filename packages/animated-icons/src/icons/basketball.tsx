"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    basketball: "dribble" | "spin" | "shoot"
  }
}

/**
 * The seams across the ball's face: the middle one and the two that curve in beside it. They repeat a
 * ball's width to the left, so the face can slide a whole period round and snap back to rest unseen.
 */
const PERIOD = 20
const SEAMS = [12, 12 - PERIOD].map(
  (x) => `M${x} 2v20M${x - 7.07} 4.93a10 10 0 0 1 0 14.14M${x + 7.07} 4.93a10 10 0 0 0 0 14.14`,
)

/** The seams slide behind a round window, the ball itself. Its own component, for the clip id. */
function Drawing() {
  const clip = `basketball-${useId().replace(/[^\w-]/g, "")}`
  return useShapedDrawing(
    <g data-part="ball" style={pivot("50% 100%")}>
      <clipPath id={clip}>
        <circle cx="12" cy="12" r="10" />
      </clipPath>
      <g data-part="turn" style={pivot("50% 50%")}>
        <g clipPath={`url(#${clip})`} stroke={slot.accent}>
          <path d="M2 12h20" />
          <g data-part="seams">
            {SEAMS.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </g>
        {/* a ball is round, so it gets a true circle */}
        <circle cx="12" cy="12" r="10" />
      </g>
    </g>,
  )
}

/** 2 colors: ball (primary), seams (accent). */
export const Basketball = createAnimatedIcon({
  name: "basketball",
  category: "sports",
  keywords: ["ball", "nba", "hoop", "dribble", "sport", "game", "court", "team"],
  slots: { primary: "ball", accent: "seams" },
  defaultVariant: "dribble",
  variants: {
    // pounded on the floor three times, flattening on every hit and springing back up a little lower
    dribble: {
      clip: true,
      duration: 1300,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=ball]",
          {
            y: [0, -7, 0, -5, 0, -3, 0, 0],
            scaleY: [1, 1.06, 0.76, 1.05, 0.82, 1.03, 0.9, 1],
            scaleX: [1, 0.95, 1.18, 0.96, 1.13, 0.98, 1.07, 1],
          },
          {
            duration: seconds,
            times: [0, 0.18, 0.34, 0.48, 0.62, 0.73, 0.84, 1],
            ease: ["easeOut", ease.in, "easeOut", ease.in, "easeOut", ease.in, ease.overshoot],
          },
        ),
    },
    // spun on a fingertip: the seams sweep round the ball's face, one full turn, while it leans and wobbles
    spin: {
      clip: false,
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=seams]",
            { x: [0, PERIOD, 0, PERIOD, 0] },
            { duration: seconds, times: [0, 0.449, 0.45, 0.999, 1], ease: ["easeIn", snap, "easeOut", snap] },
          ),
          animate("[data-part=ball]", { rotate: [0, -7, 6, -4, 0] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
    // a shot: it crouches, sails out of the top with backspin, then drops back in and thumps down
    shoot: {
      clip: true,
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ball]",
            {
              y: [0, 0, -26, -26, 0, -3, 0, 0],
              scaleY: [1, 0.8, 1.12, 1.1, 0.78, 1.03, 0.94, 1],
              scaleX: [1, 1.14, 0.92, 0.94, 1.16, 0.98, 1.04, 1],
            },
            {
              duration: seconds,
              times: [0, 0.14, 0.4, 0.46, 0.68, 0.8, 0.9, 1],
              ease: ["easeOut", "easeOut", "linear", "easeIn", "easeOut", "easeIn", "easeOut"],
            },
          ),
          animate(
            "[data-part=turn]",
            { rotate: [0, 0, -360] },
            { duration: seconds * 0.68, times: [0, 0.2, 1], ease: "linear" },
          ),
        ]),
    },
  },
  render: () => <Drawing />,
})
