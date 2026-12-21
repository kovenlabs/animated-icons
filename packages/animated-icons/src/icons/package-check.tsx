"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "package-check": "confirm" | "deliver" | "seal"
  }
}

/** 2 colors: box and its tape (primary), check (accent). */
export const PackageCheck = createAnimatedIcon({
  name: "package-check",
  family: "package",
  category: "commerce",
  keywords: ["delivered", "order complete", "shipped", "parcel received", "in stock", "fulfilled", "box"],
  slots: { primary: "box + tape", accent: "check" },
  defaultVariant: "confirm",
  variants: {
    // the box hops and thumps down with a squash, and the impact ticks the check
    confirm: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=box]",
            { y: [0, 0, -1, 0, 0, 0], scaleY: [1, 0.88, 1.02, 1, 0.84, 1], scaleX: [1, 1.04, 0.97, 1, 1.05, 1] },
            {
              duration: seconds * 0.75,
              times: [0, 0.2, 0.42, 0.62, 0.74, 1],
              ease: ["easeOut", "easeOut", "easeIn", "easeOut", "easeInOut"],
            },
          ),
          // hidden while it's too short to read, so its cap never shows as a dot
          animate(
            "[data-part=check]",
            { opacity: [1, 0, 0, 1, 1, 1], pathLength: [1, 1, 0, 0.15, 1, 1], scale: [1, 1, 1, 1, 1.15, 1] },
            { duration: seconds, times: [0, 0.12, 0.5, 0.54, 0.8, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the parcel is carried off to the left; the next one slides in, tips forward as it stops, and is checked off
    deliver: {
      duration: 1300,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=box]",
            { x: [0, -25, -25, 0, 0, 0], skewX: [0, 10, -10, -10, 7, 0] },
            { duration: seconds, times: [0, 0.28, 0.32, 0.62, 0.74, 0.88], ease: ["easeIn", "linear", "easeOut", "easeOut", "easeInOut"] },
          ),
          animate(
            "[data-part=check]",
            { scale: [1, 0, 0, 1.2, 1], rotate: [0, -60, -60, 8, 0] },
            { duration: seconds, times: [0, 0.18, 0.68, 0.88, 1], ease: ["easeIn", "linear", ease.out, "easeInOut"] },
          ),
        ]),
    },
    // the tape is peeled off the lid and pressed back down along it, then the check turns over like a stamped tag
    seal: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=tape]",
            { opacity: [1, 0, 0, 1, 1, 1], pathLength: [1, 1, 0, 0.15, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.18, 0.22, 0.5, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=box]",
            { scaleY: [1, 1.02, 0.94, 1.01, 1] },
            { duration: seconds, times: [0, 0.18, 0.45, 0.7, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=check]",
            { scaleX: [1, 1, -1, 1], scaleY: [1, 1, 1.25, 1] },
            { duration: seconds, times: [0, 0.35, 0.68, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* package's box, open at the lower right: its near side stops 2px clear of the check */}
      <g data-part="box" style={pivot("50% 100%")}>
        <path d="M3 7l9-5 9 5" />
        <path d="M3 7v10l9 5M21 7v5" />
        <path d="M3 7l9 5M21 7l-9 5M12 12v10" />
        <path data-part="tape" d="M7.5 4.5l9 5" />
      </g>
      <path data-part="check" d="M16 18.5l2 2 3.5-4" stroke={slot.accent} style={pivot("50% 50%")} />
    </>
  ),
})
