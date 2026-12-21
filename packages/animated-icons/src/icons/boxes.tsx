"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    boxes: "stack" | "seal" | "rock"
  }
}

/** 2 colors: boxes (primary), packing tape (accent). */
export const Boxes = createAnimatedIcon({
  name: "boxes",
  category: "commerce",
  keywords: ["inventory", "stock", "storage", "warehouse", "equipment", "supplies", "packages", "parcels"],
  slots: { primary: "boxes", accent: "packing tape" },
  defaultVariant: "stack",
  variants: {
    // the top box is lifted off the stack and set back down with a squash
    stack: {
      duration: 650,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=top]",
          { y: [0, -3, 0, 0], scaleY: [1, 1.03, 0.94, 1] },
          { duration: seconds, times: [0, 0.4, 0.7, 1], ease: "easeOut" },
        ),
    },
    // the tape comes off and is slapped back on, the bottom boxes first and then the top one: each box
    // squashes under the press, and the top box rides down on the two below it
    seal: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=low-tape]",
            { scaleY: [1, 0, 0, 1.4, 1], scaleX: [1, 1, 1, 1.4, 1] },
            { duration: seconds, times: [0, 0.12, 0.22, 0.38, 0.55], ease: ["easeIn", "linear", ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=low]",
            { scaleY: [1, 1, 0.84, 1.03, 1] },
            { duration: seconds, times: [0, 0.25, 0.36, 0.48, 0.58], ease: "easeOut" },
          ),
          // 16% of the lower boxes' 9 units, so the top box never leaves their lids
          animate(
            "[data-part=top]",
            { y: [0, 0, 1.44, -0.27, 0, 0], scaleY: [1, 1, 1, 1, 1, 0.84, 1.03, 1] },
            {
              duration: seconds,
              y: { duration: seconds, times: [0, 0.25, 0.36, 0.48, 0.58, 1], ease: "easeOut" },
              scaleY: { duration: seconds, times: [0, 0.25, 0.36, 0.48, 0.66, 0.77, 0.89, 1], ease: "easeOut" },
            },
          ),
          animate(
            "[data-part=top-tape]",
            { scaleY: [1, 0, 0, 1.4, 1], scaleX: [1, 1, 1, 1.4, 1] },
            { duration: seconds, times: [0, 0.12, 0.62, 0.8, 1], ease: ["easeIn", "linear", ease.out, "easeInOut"] },
          ),
        ]),
    },
    // the whole pile tips onto its bottom-left edge and drops back upright, with a smaller second tip
    rock: {
      duration: 800,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=pile]",
          { rotate: [0, -6, 0, -2, 0] },
          { duration: seconds, times: [0, 0.35, 0.65, 0.82, 1], ease: "easeInOut" },
        ),
    },
  },
  render: () => (
    <g data-part="pile" style={pivot("0% 100%")}>
      {/* a crate stack: two boxes side by side and a long one resting across both, set in 2px from their */}
      {/* outer walls. Every box is taped from the middle of its lid down its front; the lower boxes' tape */}
      {/* sits under the top box, 4px clear of its corners, and shows in full when it is lifted */}
      <g data-part="low" style={pivot("50% 100%")}>
        <path d="M2 13h10v9H2z" />
        <path d="M12 13h10v9H12z" />
        <path data-part="low-tape" d="M8 13v3" stroke={slot.accent} style={pivot("50% 0%")} />
        <path data-part="low-tape" d="M16 13v3" stroke={slot.accent} style={pivot("50% 0%")} />
      </g>
      <g data-part="top" style={pivot("50% 100%")}>
        <path d="M4 5h16v8H4z" />
        <path data-part="top-tape" d="M12 5v3" stroke={slot.accent} style={pivot("50% 0%")} />
      </g>
    </g>
  ),
})
