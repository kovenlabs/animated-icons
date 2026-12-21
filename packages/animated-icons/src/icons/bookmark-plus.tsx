"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "bookmark-plus": "add" | "unroll" | "whirl"
  }
}

/** 2 colors: ribbon (primary), plus (accent). */
export const BookmarkPlus = createAnimatedIcon({
  name: "bookmark-plus",
  family: "bookmark",
  category: "actions",
  keywords: ["save", "add bookmark", "favorite", "read later", "keep", "add to list", "new bookmark"],
  slots: { primary: "ribbon", accent: "plus" },
  defaultVariant: "add",
  variants: {
    // the ribbon is pulled up out of the page and slipped back in from above, dipping as it lands; the plus lands last
    add: {
      clip: true,
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=bookmark]",
            { y: [0, 1, -23, -23, 1.2, 0], scaleY: [1, 0.94, 1.08, 1.08, 0.95, 1] },
            {
              duration: seconds,
              times: [0, 0.1, 0.32, 0.36, 0.66, 0.82],
              ease: ["easeOut", "easeIn", "linear", "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=plus]",
            { scale: [1, 1, 0, 0, 1.35, 1], rotate: [0, 0, 0, -90, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.32, 0.34, 0.58, 0.82, 1],
              ease: ["linear", snap, snap, "easeOut", "easeInOut"],
            },
          ),
        ]),
    },
    // the ribbon rolls up to its top edge and drops open again with a stretch; the plus blooms as it opens
    unroll: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=bookmark]",
            { scaleY: [1, 0.18, 0.18, 1.1, 0.95, 1], scaleX: [1, 1.08, 1.08, 0.96, 1.02, 1] },
            {
              duration: seconds,
              times: [0, 0.3, 0.4, 0.66, 0.83, 1],
              ease: [ease.inOut, "linear", "easeOut", "easeInOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=plus]",
            { scale: [1, 0, 0, 1.3, 1], opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.18, 0.5, 0.78, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the plus whirls a full turn and drags the hanging ribbon into a sway
    whirl: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=plus]",
            { rotate: [0, -30, 380, 360], scale: [1, 0.85, 1.2, 1] },
            { duration: seconds, times: [0, 0.18, 0.7, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=bookmark]",
            { skewX: [0, 5, -11, 7, -3, 0] },
            { duration: seconds, times: [0, 0.18, 0.45, 0.68, 0.85, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="bookmark" style={pivot("50% 0%")}>
      {/* the `bookmark` ribbon, a V notch cut into its tail */}
      <path d="M6 3h12v18l-6-5-6 5z" />
      <path data-part="plus" d="M12 7v5M9.5 9.5h5" stroke={slot.accent} style={pivot("50% 50%")} />
    </g>
  ),
})
