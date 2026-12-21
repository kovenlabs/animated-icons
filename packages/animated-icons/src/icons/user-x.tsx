"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "user-x": "reject" | "knock" | "whirl"
  }
}

/** The badge zone's cross (`badgeGlyph.x`), one stroke at a time so each can strike on its own. */
const STROKES = [
  { part: "stroke-a", d: "M15.5 3.5l5 5" },
  { part: "stroke-b", d: "M20.5 3.5l-5 5" },
] as const

/** 2 colors: user (primary), cross (accent). */
export const UserX = createAnimatedIcon({
  name: "user-x",
  family: "user",
  category: "users",
  keywords: ["ban user", "block user", "reject", "remove member", "deny access", "delete user", "suspended"],
  slots: { primary: "user", accent: "cross" },
  defaultVariant: "reject",
  variants: {
    // the cross strikes again, one stroke after the other, while the user shakes its head: it narrows
    // as it turns to each side
    reject: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...STROKES.map(({ part }, i) =>
            // hidden while it's too short to read, so its cap never shows as a dot
            animate(
              `[data-part=${part}]`,
              { opacity: [1, 0, 0, 1, 1, 1], pathLength: [1, 1, 0, 0.15, 1, 1] },
              { duration: seconds, times: [0, 0.1, 0.18 + i * 0.2, 0.2 + i * 0.2, 0.38 + i * 0.2, 1], ease: "easeOut" },
            ),
          ),
          animate(
            "[data-part=head]",
            { x: [0, -1.8, 1.4, -1.4, 0.8, 0], scaleX: [1, 0.75, 0.8, 0.8, 0.9, 1] },
            { duration: seconds, times: [0, 0.2, 0.4, 0.6, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the cross winds up and lunges at the user, who is knocked back on its heels and rocks upright
    knock: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cross]",
            { x: [0, 1, -1, 0], y: [0, -0.5, 0.5, 0], rotate: [0, 35, -20, 0], scale: [1, 0.8, 1, 1] },
            { duration: seconds * 0.75, times: [0, 0.3, 0.5, 1], ease: ["easeOut", ease.in, "easeOut"] },
          ),
          animate(
            "[data-part=user]",
            { rotate: [0, 0, -9, 4, -1.5, 0] },
            { duration: seconds, times: [0, 0.35, 0.5, 0.7, 0.86, 1], ease: ["linear", "easeOut", "easeInOut", "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=head]",
            { rotate: [0, 0, -16, 6, 0] },
            { duration: seconds, times: [0, 0.35, 0.52, 0.76, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the cross whirls in from nothing, half a turn, and the user ducks under it with its shoulders up
    whirl: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cross]",
            { scale: [1, 0, 1.25, 1], rotate: [0, 90, 380, 360] },
            { duration: seconds, times: [0, 0.25, 0.75, 1], ease: ["easeIn", ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=head]",
            { y: [0, 1.5, 1.5, 0], scaleY: [1, 0.78, 0.78, 1] },
            { duration: seconds, times: [0, 0.35, 0.6, 1], ease: "easeInOut" },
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
      <g data-part="cross" stroke={slot.accent} style={pivot("50% 50%")}>
        {STROKES.map(({ part, d }) => (
          <path key={part} data-part={part} d={d} />
        ))}
      </g>
    </>
  ),
})
