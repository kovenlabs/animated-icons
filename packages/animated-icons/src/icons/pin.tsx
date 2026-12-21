"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    pin: "push" | "wiggle" | "pop"
  }
}

/**
 * A push pin, all straight segments: a flat cap 2px wider than the shaft each side, the shaft flaring
 * out into a wide collar. The needle hangs from the collar's middle.
 */
const PIN_BODY = "M7 2h10v4h-2v5l4 3v3H5v-3l4-3V6H7Z"
const PIN_NEEDLE = "M12 17v5"

/** 2 colors: pin (primary), needle (accent). */
export const Pin = createAnimatedIcon({
  name: "pin",
  category: "actions",
  keywords: ["pinned", "attach", "stick", "keep", "favorite", "thumbtack", "save"],
  slots: { primary: "pin", accent: "needle" },
  defaultVariant: "push",
  variants: {
    // pulled out of the board and up, smaller as it draws away and tipping in the hand, then driven back in with a squash
    push: {
      duration: 700,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=pin]",
          {
            y: [0, -4, -4, 0, 0],
            rotate: [0, 9, 9, 0, 0],
            scaleX: [1, 0.86, 0.86, 1.1, 1],
            scaleY: [1, 0.86, 0.86, 0.86, 1],
          },
          { duration: seconds, times: [0, 0.35, 0.45, 0.65, 1], ease: ["easeOut", "linear", ease.in, "easeOut"] },
        ),
    },
    // stuck in the board, it wobbles on its needle tip and settles
    wiggle: {
      duration: 700,
      run: ({ animate, seconds }) =>
        animate("[data-part=pin]", { rotate: [0, -12, 9, -5, 2, 0] }, { duration: seconds, ease: "easeInOut" }),
    },
    // the head squashes wide on its collar, as if pressed by a thumb, and springs back tall; the needle stays put
    pop: {
      duration: 500,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=head]",
          { scaleX: [1, 1.18, 0.94, 1], scaleY: [1, 0.8, 1.04, 1] },
          { duration: seconds, times: [0, 0.4, 0.75, 1], ease: "easeOut" },
        ),
    },
  },
  render: () => (
    // pivots on the needle tip
    <g data-part="pin" style={pivot("50% 100%")}>
      <path data-part="head" d={PIN_BODY} style={pivot("50% 100%")} />
      <path d={PIN_NEEDLE} stroke={slot.accent} />
    </g>
  ),
})
