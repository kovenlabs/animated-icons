"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "user-cog": "spin" | "ratchet" | "roll"
  }
}

/** calendar-cog's six teeth, centred on (17, 17): from the ring's outer edge (r 4) to r 5. */
const TEETH = "M17 13v-1M20.46 15l.87-.5M20.46 19l.87.5M17 21v1M13.54 19l-.87.5M13.54 15l-.87-.5"

/** 2 colors: user (primary), cog (accent). */
export const UserCog = createAnimatedIcon({
  name: "user-cog",
  family: "user",
  category: "users",
  keywords: ["account settings", "profile settings", "manage user", "admin", "preferences", "user role", "configure"],
  slots: { primary: "user", accent: "cog" },
  defaultVariant: "spin",
  variants: {
    // the cog winds back and whips round a full turn; the head is dragged after it and springs upright
    spin: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cog]",
            { rotate: [0, -35, 375, 360] },
            { duration: seconds, times: [0, 0.2, 0.8, 1], ease: ["easeOut", ease.inOut, "easeOut"] },
          ),
          animate(
            "[data-part=head]",
            { rotate: [0, -10, 16, -5, 0] },
            { duration: seconds, times: [0, 0.2, 0.55, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the cog clicks round three notches and the head ticks down a little on every click. Six teeth
    // make the half turn look like rest, so it snaps back unseen
    ratchet: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cog]",
            { rotate: [0, 60, 60, 120, 120, 180, 180, 0] },
            {
              duration: seconds,
              times: [0, 0.18, 0.32, 0.5, 0.64, 0.82, 0.999, 1],
              ease: [ease.overshoot, "linear", ease.overshoot, "linear", ease.overshoot, "linear", snap],
            },
          ),
          animate(
            "[data-part=head]",
            { y: [0, 1.5, 0, 1.5, 0, 1.5, 0], scaleY: [1, 0.86, 1, 0.86, 1, 0.86, 1] },
            { duration: seconds, times: [0, 0.12, 0.3, 0.44, 0.62, 0.76, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the cog rolls away out of the frame and back in along the floor, and the user turns to follow it
    roll: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=slide]",
            { x: [0, 13, 13, 0] },
            { duration: seconds, times: [0, 0.38, 0.48, 1], ease: ["easeIn", "linear", ease.out] },
          ),
          animate(
            "[data-part=cog]",
            { rotate: [0, 180, 180, 0] },
            { duration: seconds, times: [0, 0.38, 0.48, 1], ease: ["easeIn", "linear", ease.out] },
          ),
          animate(
            "[data-part=head]",
            { rotate: [0, 16, 16, -7, 0], x: [0, 1, 1, 0, 0] },
            { duration: seconds, times: [0, 0.35, 0.5, 0.75, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* user-lock's user: its far shoulder stops 2px clear of the cog's teeth, even as they turn */}
      <path data-part="head" d="M8 4l3 2v4l-3 2-3-2V6z" style={pivot("50% 100%")} />
      <path d="M2 21v-2l3-3h3" />
      <g data-part="slide">
        {/* the cog's body is round, so it gets a true circle, as in calendar-cog */}
        <g data-part="cog" stroke={slot.accent} style={pivot("50% 50%")}>
          <circle cx="17" cy="17" r="3" />
          <path d={TEETH} />
        </g>
      </g>
    </>
  ),
})
