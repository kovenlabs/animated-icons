"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    gauge: "sweep" | "redline" | "wobble"
  }
}

/**
 * A dial is round, so it gets true arcs: r 9 around the hub (12, 14), open at the bottom from 30°
 * to 150°. The scale runs from 150° clockwise over the top to 315°; the red zone covers 340°–30°,
 * 25° on from it so their caps stay 2 clear.
 */
const SCALE = "M4.206 18.5A9 9 0 0 1 18.364 7.636"
const ZONE = "M20.457 10.922A9 9 0 0 1 19.794 18.5"

/** 3 colors: dial (primary), red zone (secondary), needle + hub (accent). */
export const Gauge = createAnimatedIcon({
  name: "gauge",
  category: "charts",
  keywords: ["speedometer", "meter", "dashboard", "performance", "speed", "level", "dial", "kpi"],
  slots: { primary: "dial", secondary: "red zone", accent: "needle + hub" },
  defaultVariant: "sweep",
  variants: {
    // the reading drops to zero, taking the scale down with it, then the needle sweeps up drawing the scale
    // back behind it, bumps the red zone and settles
    sweep: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=needle]",
            { rotate: [0, -145, 50, -6, 0] },
            { duration: seconds, times: [0, 0.3, 0.68, 0.86, 1], ease: ["easeInOut", "easeInOut", "easeOut", "easeInOut"] },
          ),
          // the scale runs 165° up to the needle's rest, so it follows the needle until it is whole again
          animate(
            "[data-part=scale]",
            { pathLength: [1, 0.12, 1, 1] },
            { duration: seconds, times: [0, 0.3, 0.58, 1], ease: ["easeInOut", "easeIn", "linear"] },
          ),
          animate(
            "[data-part=zone]",
            { x: [0, 0, 1, 0], scaleY: [1, 1, 1.12, 1] },
            { duration: seconds, times: [0, 0.58, 0.7, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the needle pegs into the red zone and shudders there while the zone flashes, then falls back
    redline: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=needle]",
            { rotate: [0, 45, 37, 45, 39, 45, 0] },
            { duration: seconds, times: [0, 0.25, 0.37, 0.49, 0.6, 0.72, 1], ease: [ease.out, "easeInOut", "easeInOut", "easeInOut", "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=zone]",
            { opacity: [1, 1, 0.3, 1, 0.3, 1, 1] },
            { duration: seconds, times: [0, 0.25, 0.37, 0.49, 0.6, 0.72, 1], ease: "linear" },
          ),
        ]),
    },
    // a nervous reading: the needle flicks wide either side of its value while the dial rattles against it,
    // and both calm down
    wobble: {
      duration: 800,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=needle]", { rotate: [0, -60, 42, -28, 14, 0] }, { duration: seconds, ease: "easeInOut" }),
          animate("[data-part=dial]", { rotate: [0, 9, -8, 5, -2, 0] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
  },
  render: () => (
    <>
      {/* the dial's box runs from y 5 to 18.5, so the hub sits two thirds of the way down it */}
      <g data-part="dial" style={pivot("50% 66.7%")}>
        <path data-part="scale" d={SCALE} />
        <path data-part="zone" d={ZONE} stroke={slot.secondary} style={pivot("50% 50%")} />
      </g>
      {/* turns on its foot, the hub; short enough to clear the dial by 2 at every angle */}
      <path data-part="needle" d="M12 14l3.5-3.5" stroke={slot.accent} style={pivot("0% 100%")} />
      <rect x="10" y="12" width="4" height="4" fill={slot.accent} stroke="none" />
    </>
  ),
})
