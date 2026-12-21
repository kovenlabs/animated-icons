"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    split: "part" | "grow" | "spin"
  }
}

/** 2 colors: stem + left arrow (primary), the arrow that splits off to the right (accent). */
export const Split = createAnimatedIcon({
  name: "split",
  category: "arrows",
  keywords: ["fork", "diverge", "branch", "separate", "divide", "two ways", "a/b test", "route"],
  slots: { primary: "stem + left arrow", accent: "right arrow" },
  defaultVariant: "part",
  variants: {
    // the two arrows swing together into a single one pointing straight up, hold, then spring apart
    part: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all(
          (["left", "right"] as const).map((side) => {
            const turn = side === "left" ? 45 : -45
            return animate(
              `[data-part=${side}]`,
              { rotate: [0, turn, turn, 0], scale: [1, 0.72, 0.72, 1] },
              { duration: seconds, times: [0, 0.35, 0.5, 1], ease: ["easeInOut", "linear", ease.overshoot] },
            )
          }),
        ),
    },
    // pulls back down into its root, then the stem shoots up and throws out one arrow after the other
    grow: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=stem]",
            { scaleY: [1, 1, 0, 0, 1, 1], opacity: [1, 1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.2, 0.32, 0.36, 0.52, 1], ease: "easeOut" },
          ),
          ...(["left", "right"] as const).map((side, i) =>
            animate(
              `[data-part=${side}]`,
              { scale: [1, 0, 0, 1], opacity: [1, 0, 0, 1] },
              {
                duration: seconds,
                times: [0, 0.22, 0.5 + 0.15 * i, 0.85 + 0.15 * i],
                ease: ["easeIn", "linear", ease.overshoot],
              },
            ),
          ),
        ]),
    },
    // the fork spins half a turn about its stem like a signpost, so the arrows trade sides, then on round to rest
    spin: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=fork]",
          { scaleX: [1, -1, -1, 1] },
          { duration: seconds, times: [0, 0.42, 0.55, 1], ease: "easeInOut" },
        ),
    },
  },
  render: () => (
    <>
      <path data-part="stem" d="M12 21v-9" style={pivot("50% 100%")} />
      <g data-part="fork" style={pivot("50% 50%")}>
        {/* each arrow turns about the joint at (12, 12), the inner corner of its own box; */}
        {/* head and shaft move as one piece, so the shaft can never poke through the point */}
        <g data-part="left" style={pivot("100% 100%")}>
          <path d="M12 12 4 4" />
          <path d="M3 9V3h6" />
        </g>
        <g data-part="right" stroke={slot.accent} style={pivot("0% 100%")}>
          <path d="M12 12 20 4" />
          <path d="M21 9V3h-6" />
        </g>
      </g>
    </>
  ),
})
