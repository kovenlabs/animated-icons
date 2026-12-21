"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"
import { SLASH } from "../lib/parts"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "star-off": "unstar" | "fall" | "fizzle"
  }
}

/**
 * The `star`, cut 2px clear of the slash: a 6px band along the slash masks it out. The band is a `slash`
 * part too, so it draws on with the slash, and the star only ever moves behind it.
 */
function Drawing() {
  const mask = `star-off-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the mask id), so it shapes its corners from context
  return useShapedDrawing(
    <>
      <mask id={mask} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
        <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
        <path data-part="slash" d={SLASH} stroke="#000" strokeWidth={6} style={pivot("50% 50%")} />
      </mask>
      <g mask={`url(#${mask})`}>
        <path
          data-part="star"
          d="M12 3 15 9 21.5 9.5 17 14.5 18 21 12 18 6 21 7 14.5 2.5 9.5 9 9Z"
          style={pivot("50% 55%")}
        />
      </g>
      <path data-part="slash" d={SLASH} stroke={slot.accent} style={pivot("50% 50%")} />
    </>,
  )
}

/** 2 colors: star (primary), slash (accent). */
export const StarOff = createAnimatedIcon({
  name: "star-off",
  family: "star",
  category: "status",
  keywords: ["unstar", "remove favorite", "unfavorite", "no rating", "not featured", "remove star"],
  slots: { primary: "star", accent: "slash" },
  defaultVariant: "unstar",
  variants: {
    // the slash lifts and the star spins up bright; the slash strikes across again and knocks it back
    unstar: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=slash]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.4, 0.44, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=slash]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.16, 0.64, 1], ease: ["linear", "linear", ease.inOut, "linear"] },
          ),
          animate(
            "[data-part=star]",
            { scale: [1, 1.15, 1.1, 0.82, 1.03, 1], rotate: [0, 26, 30, -10, 4, 0] },
            { duration: seconds, times: [0, 0.26, 0.42, 0.64, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the star drops out of the sky behind the slash, and another sinks in from above to take its place
    fall: {
      clip: true,
      duration: 1200,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=star]",
          { y: [0, -1.5, 23, -23, 1, 0], rotate: [0, -8, 60, -40, 5, 0] },
          {
            duration: seconds,
            times: [0, 0.14, 0.45, 0.46, 0.82, 1],
            ease: ["easeOut", "easeIn", snap, "easeOut", "easeInOut"],
          },
        ),
    },
    // the star sputters like a dying light, shrinking with each flicker, while the slash buzzes over it
    fizzle: {
      duration: 1200,
      run: ({ animate, seconds }) => {
        const times = [0, 0.12, 0.22, 0.36, 0.46, 0.72, 1]
        return Promise.all([
          animate(
            "[data-part=star]",
            { opacity: [1, 0.25, 1, 0.15, 0.7, 0.1, 1], scale: [1, 0.9, 0.95, 0.75, 0.82, 0.55, 1] },
            { duration: seconds, times, ease: "easeInOut" },
          ),
          animate("[data-part=slash]", { rotate: [0, -5, 4, -5, 4, -2, 0] }, { duration: seconds, times, ease: "easeInOut" }),
        ])
      },
    },
  },
  render: () => <Drawing />,
})
