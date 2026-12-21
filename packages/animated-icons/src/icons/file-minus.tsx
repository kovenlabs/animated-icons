"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "file-minus": "trim" | "discard" | "turn"
  }
}

/** 2 colors: page (primary), minus (accent). */
export const FileMinus = createAnimatedIcon({
  name: "file-minus",
  family: "file",
  category: "files",
  keywords: ["remove file", "delete document", "discard", "exclude", "subtract", "delete page", "removed"],
  slots: { primary: "page", accent: "minus" },
  defaultVariant: "trim",
  variants: {
    // the minus pinches in and snaps wide, and the page is cut down short under it before springing back up
    trim: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=minus]",
            { scaleX: [1, 0.3, 1.25, 1] },
            { duration: seconds * 0.75, times: [0, 0.35, 0.65, 1], ease: ["easeInOut", ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=file]",
            { scaleY: [1, 1, 0.68, 1.04, 1], scaleX: [1, 1, 1.08, 0.98, 1] },
            { duration: seconds, times: [0, 0.25, 0.48, 0.78, 1], ease: ["linear", "easeOut", "easeInOut", "easeInOut"] },
          ),
        ]),
    },
    // the page slips off the bottom, tumbling as it goes, and the next one drops in from the top
    discard: {
      duration: 1200,
      clip: true,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=file]",
          { y: [0, -1, 27, -27, 0, 0], rotate: [0, -4, 28, 0, 0, 0], scaleY: [1, 1, 1, 1, 0.92, 1] },
          {
            duration: seconds,
            times: [0, 0.15, 0.5, 0.501, 0.85, 1],
            ease: ["easeOut", "easeIn", snap, ease.out, "easeInOut"],
          },
        ),
    },
    // the minus winds back and whirls a full turn, and the page twists a little against it
    turn: {
      duration: 950,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=minus]",
            { rotate: [0, -30, 375, 360] },
            { duration: seconds, times: [0, 0.2, 0.8, 1], ease: ["easeOut", ease.inOut, "easeOut"] },
          ),
          animate(
            "[data-part=file]",
            { rotate: [0, 4, -7, 2, 0] },
            { duration: seconds, times: [0, 0.2, 0.55, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    // the page spans x 4..18: shifted 1 right so the family sits centred in the 24 grid
    <g transform="translate(1 0)">
      <g data-part="file" style={pivot("50% 100%")}>
        {/* the file page, as in `file`, with file-plus's bar */}
        <path d="M18 7v15H4V2h9z" />
        <path d="M13 2v5h5" />
        <path data-part="minus" d="M8 14h6" stroke={slot.accent} style={pivot("50% 50%")} />
      </g>
    </g>
  ),
})
