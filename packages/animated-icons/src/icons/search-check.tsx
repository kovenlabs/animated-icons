"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"
import { badgeGlyph } from "../lib/parts"

declare module "../lib/types" {
  interface IconVariants {
    "search-check": "found" | "turn" | "magnify"
  }
}

/** 2 colors: lens and handle (primary), tick (accent). */
export const SearchCheck = createAnimatedIcon({
  name: "search-check",
  family: "search",
  category: "actions",
  keywords: ["found", "verified", "match", "result", "inspect", "approved", "seo", "audit"],
  slots: { primary: "lens + handle", accent: "tick" },
  defaultVariant: "found",
  variants: {
    // the empty glass circles, hunting, then stops dead: the tick draws in the lens and the glass gives a pop
    found: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=glass]",
            {
              x: [0, 1.8, 1.2, -1, 0, 0, 0],
              y: [0, -1, 1.4, 1, 0, 0, 0],
              rotate: [0, 10, 0, -10, 0, 0, 0],
              scale: [1, 1, 1, 1, 1, 1.1, 1],
            },
            { duration: seconds, times: [0, 0.14, 0.28, 0.42, 0.56, 0.78, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=tick]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.1, 0.56, 0.6, 1], ease: "linear" },
          ),
          animate(
            "[data-part=tick]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.56, 0.8, 1], ease: ["linear", snap, "easeOut", "linear"] },
          ),
        ]),
    },
    // the glass flips over around its handle, edge-on and back: the far side is blank, the tick comes with the front
    turn: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=flip]", { scaleY: [1, -1, 1] }, { duration: seconds * 0.8, ease: "easeInOut" }),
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
    // the glass is pulled back, then pushed right up to the tick, which swells in the lens
    magnify: {
      duration: 950,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.25, 0.55, 0.7, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=glass]", { scale: [1, 0.86, 1.1, 1.1, 1] }, timing),
          animate("[data-part=tick]", { scale: [1, 0.7, 1.4, 1.35, 1], rotate: [0, -12, 6, 0, 0] }, { ...timing, ease: ease.inOut }),
        ])
      },
    },
  },
  render: () => (
    <g data-part="glass" style={pivot("50% 50%")}>
      {/* turned so that `flip` lies along the handle: squashing it across that axis flips the glass over in place */}
      <g transform="rotate(45 10 10)">
        <g data-part="flip" style={pivot("50% 50%")}>
          <g transform="rotate(-45 10 10)">
            {/* a lens is round, so it gets a true circle */}
            <circle cx="10" cy="10" r="7" />
            <path d="M15 15l5.5 5.5" />
            <path data-part="tick" d={badgeGlyph.check(10, 10)} stroke={slot.accent} style={pivot("50% 50%")} />
          </g>
        </g>
      </g>
    </g>
  ),
})
