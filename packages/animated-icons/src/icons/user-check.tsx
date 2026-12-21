"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot } from "../lib/motion"
import { badgeGlyph } from "../lib/parts"

declare module "../lib/types" {
  interface IconVariants {
    "user-check": "approve" | "cheer" | "flip"
  }
}

/** 2 colors: user (primary), check (accent). */
export const UserCheck = createAnimatedIcon({
  name: "user-check",
  family: "user",
  category: "users",
  keywords: ["verified user", "approved", "following", "accepted", "confirmed member", "attendance", "active account"],
  slots: { primary: "user", accent: "check" },
  defaultVariant: "approve",
  variants: {
    // the check is ticked again from its short leg and the user gives a deep, agreeing nod
    approve: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          // hidden while it's too short to read, so its cap never shows as a dot
          animate(
            "[data-part=check]",
            { opacity: [1, 0, 0, 1, 1, 1], pathLength: [1, 1, 0, 0.15, 1, 1], scale: [1, 1, 1, 1, 1.25, 1] },
            { duration: seconds, times: [0, 0.12, 0.2, 0.24, 0.55, 0.75], ease: "easeOut" },
          ),
          animate(
            "[data-part=head]",
            { y: [0, 0, 2, 0, 1.2, 0], scaleY: [1, 1, 0.8, 1.04, 0.9, 1] },
            { duration: seconds, times: [0, 0.35, 0.52, 0.68, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the user crouches and jumps for joy, and the check is tossed up and turns over as it lands
    cheer: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=user]",
            {
              y: [0, 0, -2, 0, 0, 0],
              scaleY: [1, 0.82, 1.06, 1, 0.86, 1],
              scaleX: [1, 1.05, 0.95, 1, 1.05, 1],
            },
            {
              duration: seconds,
              times: [0, 0.18, 0.4, 0.6, 0.7, 0.9],
              ease: ["easeOut", "easeOut", "easeIn", "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=check]",
            { rotate: [0, 0, -25, 20, 0], scale: [1, 0.8, 1.3, 1.1, 1] },
            { duration: seconds, times: [0, 0.18, 0.42, 0.68, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the check turns over twice like a tossed card while the user tilts its head to watch
    flip: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=check]",
            { scaleX: [1, -1.15, 1.15, -1, 1], y: [0, -0.5, -0.5, 0, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=head]",
            { rotate: [0, 15, 15, -4, 0] },
            { duration: seconds, times: [0, 0.25, 0.65, 0.85, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* user-plus's user, in the left 2..14 so the badge zone stays free */}
      <g data-part="user" style={pivot("50% 100%")}>
        <path data-part="head" d="M8 4l3 2v4l-3 2-3-2V6z" style={pivot("50% 100%")} />
        <path d="M2 21v-2l3-3h6l3 3v2" />
      </g>
      <path data-part="check" d={badgeGlyph.check()} stroke={slot.accent} style={pivot("50% 50%")} />
    </>
  ),
})
