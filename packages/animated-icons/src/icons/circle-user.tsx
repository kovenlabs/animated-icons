"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot } from "../lib/motion"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "circle-user": "arrive" | "look" | "turn"
  }
}

/** The ring is a porthole: the person is clipped to it, so they can rise into it without crossing the rim. */
function Drawing() {
  const clip = `circle-user-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the clip id), so it shapes its corners from context
  return useShapedDrawing(
    <g data-part="badge" style={pivot("50% 50%")}>
      <clipPath id={clip}>
        <circle cx="12" cy="12" r="10" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {/* the `user`, sized for the ring: a pointy-top hexagon head over chamfered shoulders that end on the rim */}
        <g data-part="person">
          <path data-part="shoulders" d="M6 20v-1l3-3h6l3 3v1" style={pivot("50% 100%")} />
          <path
            data-part="head"
            d="M12 6l2.5 1.5v3L12 12l-2.5-1.5v-3z"
            stroke={slot.accent}
            style={pivot("50% 100%")}
          />
        </g>
      </g>
      {/* a ring is round, so it gets a true circle */}
      <circle data-part="ring" cx="12" cy="12" r="10" style={pivot("50% 50%")} />
    </g>,
  )
}

/** 2 colors: ring and shoulders (primary), head (accent). */
export const CircleUser = createAnimatedIcon({
  name: "circle-user",
  family: "circle",
  category: "users",
  keywords: ["account", "profile", "avatar", "person", "my account", "member", "profile picture"],
  slots: { primary: "ring + shoulders", accent: "head" },
  defaultVariant: "arrive",
  variants: {
    // the person ducks out of the bottom of the ring and pops back up, the head stretching off the shoulders
    arrive: {
      clip: false,
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=person]",
            { y: [0, 17, 17, 0, 0] },
            { duration: seconds, times: [0, 0.28, 0.38, 0.66, 1], ease: ["easeIn", "linear", "easeOut", "linear"] },
          ),
          animate(
            "[data-part=head]",
            { y: [0, 0, -1.2, 0.4, 0], scaleY: [1, 1, 1.12, 0.92, 1] },
            { duration: seconds, times: [0, 0.5, 0.68, 0.84, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=ring]",
            { scale: [1, 0.93, 0.93, 1.04, 1] },
            { duration: seconds, times: [0, 0.28, 0.4, 0.68, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the head turns to look left, then right, narrowing as it turns; the shoulders lean after it
    look: {
      duration: 1300,
      run: ({ animate, seconds }) => {
        const times = [0, 0.18, 0.4, 0.58, 0.8, 1]
        return Promise.all([
          animate(
            "[data-part=head]",
            { x: [0, -2.5, -2.5, 2.5, 2.5, 0], scaleX: [1, 0.75, 0.75, 0.75, 0.75, 1] },
            { duration: seconds, times, ease: "easeInOut" },
          ),
          animate(
            "[data-part=shoulders]",
            { skewX: [0, 14, 14, -14, -14, 0] },
            { duration: seconds, times, ease: "easeInOut" },
          ),
        ])
      },
    },
    // the badge spins on its vertical axis like a coin, a full turn, and settles with a wobble
    turn: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=badge]",
          { scaleX: [1, -1, 1, 0.82, 1], scaleY: [1, 0.94, 1, 1, 1] },
          { duration: seconds, times: [0, 0.35, 0.68, 0.84, 1], ease: "easeInOut" },
        ),
    },
  },
  render: () => <Drawing />,
})
