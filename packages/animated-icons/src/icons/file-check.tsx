"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "file-check": "tick" | "turn" | "bounce"
  }
}

/** 2 colors: page (primary), check (accent). */
export const FileCheck = createAnimatedIcon({
  name: "file-check",
  family: "file",
  category: "files",
  keywords: ["approved document", "verified file", "completed", "signed", "validated", "saved", "accepted"],
  slots: { primary: "page", accent: "check" },
  defaultVariant: "tick",
  variants: {
    // the check is ticked again from its short leg, and the page gives under the pen and springs back
    tick: {
      duration: 950,
      run: ({ animate, seconds }) =>
        Promise.all([
          // hidden while it's too short to read, so its cap never shows as a dot
          animate(
            "[data-part=check]",
            { opacity: [1, 0, 0, 1, 1, 1], pathLength: [1, 1, 0, 0.15, 1, 1], scale: [1, 1, 1, 1, 1.2, 1] },
            { duration: seconds, times: [0, 0.12, 0.22, 0.26, 0.6, 0.82], ease: "easeOut" },
          ),
          animate(
            "[data-part=file]",
            { rotate: [0, 0, 5, -4, 0], scaleY: [1, 1, 0.93, 1.02, 1] },
            { duration: seconds, times: [0, 0.22, 0.42, 0.68, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the page turns right over on its upright axis: blank on the way round, checked when it faces you again
    turn: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=file]",
            { scaleX: [1, 0, -1, 0, 1], skewY: [0, -7, 0, 7, 0] },
            { duration: seconds * 0.8, ease: ["easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
          animate(
            "[data-part=check]",
            { opacity: [1, 1, 0, 0, 1, 1], scale: [1, 1, 0, 0, 1.3, 1] },
            { duration: seconds, times: [0, 0.19, 0.2, 0.62, 0.84, 1], ease: ["linear", "linear", "linear", ease.out, "easeInOut"] },
          ),
        ]),
    },
    // the page crouches, hops and lands with a squash; the check is jolted a beat behind it
    bounce: {
      duration: 950,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=file]",
            {
              y: [0, 0, -1, 0, 0, 0],
              scaleY: [1, 0.8, 1, 1, 0.8, 1],
              scaleX: [1, 1.06, 0.96, 1, 1.08, 1],
            },
            {
              duration: seconds,
              times: [0, 0.18, 0.42, 0.62, 0.74, 1],
              ease: ["easeOut", "easeOut", "easeIn", "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=check]",
            { y: [0, 0, 1, -2, 0], rotate: [0, 0, 8, -12, 0] },
            { duration: seconds, times: [0, 0.2, 0.5, 0.78, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    // the page spans x 4..18: shifted 1 right so the family sits centred in the 24 grid
    <g transform="translate(1 0)">
      <g data-part="file" style={pivot("50% 100%")}>
        {/* the file page, as in `file` */}
        <path d="M18 7v15H4V2h9z" />
        <path d="M13 2v5h5" />
        <path data-part="check" d="M8 14.5l2.25 2.25L14 12" stroke={slot.accent} style={pivot("50% 50%")} />
      </g>
    </g>
  ),
})
