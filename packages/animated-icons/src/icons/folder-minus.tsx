"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "folder-minus": "collapse" | "swipe" | "turn"
  }
}

/** 2 colors: folder (primary), minus (accent). */
export const FolderMinus = createAnimatedIcon({
  name: "folder-minus",
  family: "folder",
  category: "files",
  keywords: ["remove folder", "delete directory", "collapse", "archive", "exclude folder", "subtract", "discard"],
  slots: { primary: "folder", accent: "minus" },
  defaultVariant: "collapse",
  variants: {
    // the minus presses down and the folder is flattened under it, then pops back up to full height
    collapse: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=folder]",
            { scaleY: [1, 1.05, 0.35, 0.35, 1.06, 1], scaleX: [1, 0.98, 1.05, 1.05, 0.98, 1] },
            {
              duration: seconds,
              times: [0, 0.15, 0.38, 0.5, 0.78, 1],
              ease: ["easeOut", "easeIn", "linear", ease.out, "easeInOut"],
            },
          ),
          animate(
            "[data-part=minus]",
            { scaleX: [1, 0.6, 1.5, 1.5, 1] },
            { duration: seconds, times: [0, 0.15, 0.38, 0.5, 0.85], ease: "easeInOut" },
          ),
        ]),
    },
    // swiped off the list to the left, leaning into it; the next folder slides in from the right
    swipe: {
      duration: 1100,
      clip: true,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=folder]",
          { x: [0, 1.5, -27, 27, 0, 0], skewX: [0, -4, 12, 12, -5, 0] },
          {
            duration: seconds,
            times: [0, 0.15, 0.45, 0.451, 0.82, 1],
            ease: ["easeOut", "easeIn", snap, ease.out, "easeInOut"],
          },
        ),
    },
    // the minus winds back and whirls a full turn, and the folder rocks against it
    turn: {
      duration: 950,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=minus]",
            { rotate: [0, -30, 375, 360], scale: [1, 0.9, 1.1, 1] },
            { duration: seconds, times: [0, 0.2, 0.8, 1], ease: ["easeOut", ease.inOut, "easeOut"] },
          ),
          animate(
            "[data-part=folder]",
            { rotate: [0, 2, -4, 2, 0] },
            { duration: seconds, times: [0, 0.2, 0.55, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="folder" style={pivot("50% 100%")}>
      {/* folder-plus's folder and the bar of its plus */}
      <path d="M2 20V3h7l2 3h11v14z" />
      <path data-part="minus" d="M9 13h6" stroke={slot.accent} style={pivot("50% 50%")} />
    </g>
  ),
})
