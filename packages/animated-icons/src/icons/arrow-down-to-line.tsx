"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "arrow-down-to-line": "dash" | "arrive" | "knock"
  }
}

/** 2 colors: line (primary), arrow (accent). */
export const ArrowDownToLine = createAnimatedIcon({
  name: "arrow-down-to-line",
  family: "arrow",
  category: "arrows",
  keywords: ["move to bottom", "to bottom", "scroll to bottom", "download", "align bottom", "send to back", "last"],
  slots: { primary: "line", accent: "arrow" },
  defaultVariant: "dash",
  variants: {
    // draws back, then dashes up to the line and settles; at its furthest the point stays clear of the
    // line's stroke. Head and shaft move as one piece.
    dash: {
      duration: 650,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=arrow]",
          { y: [0, -2.5, 1.5, 0] },
          { duration: seconds, times: [0, 0.35, 0.7, 1], ease: "easeInOut" },
        ),
    },
    // fades out, then slides in again from the top edge and lands against the line
    arrive: {
      clip: true,
      duration: 750,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=arrow]",
          { y: [0, 0, -7, 1, 0], opacity: [1, 0, 0, 1, 1] },
          { duration: seconds, times: [0, 0.2, 0.25, 0.8, 1], ease: "easeOut" },
        ),
    },
    // knocks on the line twice, the second time softer
    knock: {
      duration: 700,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=arrow]",
          { y: [0, 1.5, -1, 1, 0] },
          {
            duration: seconds,
            times: [0, 0.3, 0.55, 0.75, 1],
            ease: "easeInOut",
          },
        ),
    },
  },
  render: () => (
    <>
      <path d="M4 21h16" />
      <g data-part="arrow" stroke={slot.accent} style={pivot("50% 50%")}>
        <path d="M12 4v11.5" />
        {/* a right-angled chevron: its miter makes the point, 2.5px clear of the line */}
        <path d="M6 10l6 6 6-6" />
      </g>
    </>
  ),
})
