"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "external-link": "nudge" | "launch" | "draw"
  }
}

/** 2 colors: box (primary), arrow (accent). */
export const ExternalLink = createAnimatedIcon({
  name: "external-link",
  category: "navigation",
  keywords: ["open in new tab", "new window", "link out", "external", "leave site", "popout"],
  slots: { primary: "box", accent: "arrow" },
  defaultVariant: "nudge",
  variants: {
    // a short push out of the open corner that settles back; it only ever moves away from the box
    nudge: {
      duration: 600,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=arrow]",
          { x: [0, 2, -0.5, 0], y: [0, -2, 0.5, 0] },
          { duration: seconds, times: [0, 0.4, 0.75, 1], ease: "easeInOut" },
        ),
    },
    // flies out through the top-right edge, then grows back out of its tail inside the box. It never
    // re-enters from the bottom-left: that path would cross the box stroke.
    launch: {
      clip: true,
      duration: 850,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=arrow]",
          { x: [0, 7, 0, 0], y: [0, -7, 0, 0], scale: [1, 1, 0, 1], opacity: [1, 0, 0, 1] },
          { duration: seconds, times: [0, 0.4, 0.45, 1], ease: "easeInOut" },
        ),
    },
    // the box crouches as the arrow folds away, then the shaft shoots out through the open corner, the head
    // snaps open on its point and the box kicks back up
    draw: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=shaft]",
            { pathLength: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.25, 0.4, 0.66, 1], ease: ["easeIn", "linear", ease.out, "linear"] },
          ),
          // hidden while too short to read: the cap would leave a dot
          animate(
            "[data-part=shaft]",
            { opacity: [1, 1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.18, 0.23, 0.41, 0.43, 1], ease: "linear" },
          ),
          animate(
            "[data-part=head]",
            { scale: [1, 0, 0, 1.15, 1], opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.18, 0.5, 0.74, 1], ease: ["easeIn", "linear", ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=box]",
            { scale: [1, 0.82, 0.82, 1.04, 1] },
            { duration: seconds, times: [0, 0.3, 0.42, 0.7, 1], ease: ["easeInOut", "linear", ease.out, "easeInOut"] },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* the top-right corner stays open for the arrow to leave through */}
      <path data-part="box" d="M10 6H3v15h15v-7" style={pivot("0% 100%")} />
      {/* pivots on its tail, inside the box */}
      <g data-part="arrow" stroke={slot.accent} style={pivot("0% 100%")}>
        <path data-part="shaft" d="M10 14 20 4" />
        <path data-part="head" d="M14 3h7v7" style={pivot("100% 0%")} />
      </g>
    </>
  ),
})
