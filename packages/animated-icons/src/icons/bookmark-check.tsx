"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "bookmark-check": "saved" | "turn" | "stamp"
  }
}

/** 2 colors: ribbon (primary), tick (accent). */
export const BookmarkCheck = createAnimatedIcon({
  name: "bookmark-check",
  family: "bookmark",
  category: "actions",
  keywords: ["saved", "bookmarked", "done", "added", "read", "kept", "favorite", "tick"],
  slots: { primary: "ribbon", accent: "tick" },
  defaultVariant: "saved",
  variants: {
    // the ribbon is tugged down long, the tick draws itself on the recoil
    saved: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=bookmark]",
            { scaleY: [1, 1.08, 0.84, 1.06, 0.98, 1], scaleX: [1, 0.92, 1.08, 0.97, 1.01, 1] },
            { duration: seconds, times: [0, 0.2, 0.4, 0.62, 0.82, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=tick]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.15, 0.4, 0.46, 1], ease: "linear" },
          ),
          animate(
            "[data-part=tick]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.2, 0.22, 0.78, 1], ease: ["linear", snap, "easeInOut", "linear"] },
          ),
        ]),
    },
    // the ribbon turns right round on its cord: the back is blank, and the tick comes round with the front
    turn: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=bookmark]",
            { scaleX: [1, -1, 1], skewY: [0, 5, 0] },
            { duration: seconds * 0.8, ease: "easeInOut" },
          ),
          animate(
            "[data-part=tick]",
            { opacity: [1, 0, 1, 1] },
            { duration: seconds * 0.8, times: [0, 0.25, 0.75, 1], ease: [snap, snap, "linear"] },
          ),
          animate(
            "[data-part=tick]",
            { scale: [1, 1, 1.35, 1] },
            { duration: seconds, times: [0, 0.6, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the tick lifts off toward you and is stamped down hard, buckling the ribbon
    stamp: {
      duration: 850,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=tick]",
            { scale: [1, 1.5, 1.5, 0.85, 1], rotate: [0, -18, -18, 0, 0] },
            { duration: seconds, times: [0, 0.3, 0.42, 0.56, 1], ease: ["easeOut", "linear", ease.in, "easeOut"] },
          ),
          animate(
            "[data-part=bookmark]",
            { scaleY: [1, 1, 0.82, 1.06, 1], rotate: [0, 0, 5, -3, 0] },
            { duration: seconds, times: [0, 0.48, 0.6, 0.8, 1], ease: "easeOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="bookmark" style={pivot("50% 0%")}>
      {/* the `bookmark` ribbon, a V notch cut into its tail */}
      <path d="M6 3h12v18l-6-5-6 5z" />
      <path data-part="tick" d="M9.5 9.5l1.75 1.75L14.5 7.5" stroke={slot.accent} style={pivot("50% 50%")} />
    </g>
  ),
})
