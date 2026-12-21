"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "user-pen": "write" | "tap" | "twirl"
  }
}

/** 2 colors: user (primary), pen (accent). */
export const UserPen = createAnimatedIcon({
  name: "user-pen",
  family: "user",
  category: "users",
  keywords: ["edit profile", "edit user", "rename", "update account", "author", "writer", "change details"],
  slots: { primary: "user", accent: "pen" },
  defaultVariant: "write",
  variants: {
    // the pen scribbles, rocking on its nib, and the user looks down to follow it
    write: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=pen]",
            { rotate: [0, 8, -5, 8, -5, 6, 0], x: [0, 0, 0.5, 0, 0.5, 0, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=head]",
            { rotate: [0, 14, 11, 14, 0], y: [0, 1, 0.6, 1, 0] },
            { duration: seconds, times: [0, 0.2, 0.45, 0.75, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the pen lifts and stabs down twice to dot the page, squashing on its nib, and the head bobs on each beat
    tap: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=pen]",
            { y: [0, -3, 0, -2, 0, 0], x: [0, 0.8, 0, 0.5, 0, 0], scale: [1, 1, 0.88, 1, 0.92, 1] },
            {
              duration: seconds,
              times: [0, 0.25, 0.42, 0.6, 0.75, 1],
              ease: ["easeOut", "easeIn", "easeOut", "easeIn", "easeOut"],
            },
          ),
          animate(
            "[data-part=head]",
            { y: [0, -0.5, 1.8, 0, 1.2, 0], scaleY: [1, 1.03, 0.82, 1, 0.9, 1] },
            { duration: seconds, times: [0, 0.25, 0.45, 0.6, 0.78, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // twirled between the fingers: the pen draws back a little, spins a full turn and settles with a flick
    twirl: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=twirl]",
            { rotate: [0, -20, 372, 360], scale: [1, 0.68, 0.68, 1] },
            { duration: seconds, times: [0, 0.22, 0.75, 1], ease: ["easeOut", ease.inOut, "easeOut"] },
          ),
          animate(
            "[data-part=head]",
            { rotate: [0, -10, 12, 0] },
            { duration: seconds, times: [0, 0.22, 0.65, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* user-lock's user: its far shoulder stops 2px clear of the pen */}
      <path data-part="head" d="M8 4l3 2v4l-3 2-3-2V6z" style={pivot("50% 100%")} />
      <path d="M2 21v-2l3-3h3" />
      {/* clipboard-pen's pen, in the lower right corner. It pivots on the nib */}
      <g data-part="twirl" style={pivot("50% 50%")}>
        <g data-part="pen" stroke={slot.accent} style={pivot("0% 100%")}>
          <path d="M13 17l6-6 3 3-6 6z" />
          <path d="M16 14l3 3" />
          <path d="M13 17l-1 4 4-1" />
        </g>
      </g>
    </>
  ),
})
