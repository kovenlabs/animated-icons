"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "git-pull-request-closed": "close" | "bounce" | "turn"
  }
}

/** The badge zone's cross (`badgeGlyph.x`), one stroke at a time so each can strike on its own. */
const STROKES = [
  { part: "stroke-a", d: "M15.5 3.5l5 5" },
  { part: "stroke-b", d: "M20.5 3.5l-5 5" },
] as const

/** 2 colors: trunk and its head commit (primary), closed branch, its tip and cross (accent). */
export const GitPullRequestClosed = createAnimatedIcon({
  name: "git-pull-request-closed",
  family: "git",
  category: "development",
  keywords: ["closed pr", "pull request closed", "rejected", "declined", "abandoned", "git", "merge request closed"],
  slots: { primary: "trunk + head commit", accent: "closed branch + cross" },
  defaultVariant: "close",
  variants: {
    // the request is shut: the cross slashes on in two strokes, and each one drives the branch down
    // into its tip
    close: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...STROKES.map(({ part }, i) =>
            // hidden while it's too short to read, so its cap never shows as a dot
            animate(
              `[data-part=${part}]`,
              { opacity: [1, 0, 0, 1, 1, 1], pathLength: [1, 1, 0, 0.15, 1, 1] },
              { duration: seconds, times: [0, 0.1, 0.2 + i * 0.26, 0.22 + i * 0.26, 0.38 + i * 0.26, 1], ease: "easeOut" },
            ),
          ),
          animate(
            "[data-part=branch]",
            { scaleY: [1, 1.1, 0.78, 1, 0.72, 1.06, 1], scaleX: [1, 1, 1.12, 1, 1.15, 0.97, 1] },
            { duration: seconds, times: [0, 0.2, 0.36, 0.48, 0.63, 0.84, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the branch is thrown up at the cross, is knocked back down and lands with a squash; the cross
    // is spun a quarter by the hit (it looks the same at -90°, so it starts there unseen)
    bounce: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=branch]",
            { y: [0, 0, -1.5, 0, 0, 0], scaleY: [1, 0.78, 1.04, 1, 0.76, 1], scaleX: [1, 1.12, 0.94, 1, 1.12, 1] },
            {
              duration: seconds,
              times: [0, 0.2, 0.4, 0.6, 0.72, 1],
              ease: ["easeOut", "easeOut", "easeIn", "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=cross]",
            { y: [0, 0, -1.2, 0.4, 0], rotate: [-90, -90, -25, 8, 0], scale: [1, 1, 1.05, 1, 1] },
            { duration: seconds, times: [0, 0.36, 0.5, 0.8, 1], ease: ["linear", "easeOut", "easeInOut", "easeInOut"] },
          ),
        ]),
    },
    // the whole graph turns once about its vertical axis, and the cross whirls against it
    turn: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=graph]",
            { scaleX: [1, 0, -1, 0, 1], scaleY: [1, 1.08, 1, 1.08, 1] },
            { duration: seconds, ease: ["easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
          animate("[data-part=cross]", { rotate: [0, -360] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
  },
  render: () => (
    <g data-part="graph" style={pivot("50% 50%")}>
      {/* git-pull-request's trunk, topped by the head commit it would have merged into */}
      <path d="M6 9v12" />
      <circle cx="6" cy="6" r="3" />
      <g stroke={slot.accent}>
        {/* the branch stops 2px short of the cross that closes it */}
        <g data-part="branch" style={pivot("50% 100%")}>
          <path d="M18 15v-3" />
          <circle cx="18" cy="18" r="3" />
        </g>
        <g data-part="cross" style={pivot("50% 50%")}>
          {STROKES.map(({ part, d }) => (
            <path key={part} data-part={part} d={d} />
          ))}
        </g>
      </g>
    </g>
  ),
})
