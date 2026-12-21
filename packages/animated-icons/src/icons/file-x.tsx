"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "file-x": "strike" | "crumple" | "spin"
  }
}

/** The cross, 5 wide like the badge's, centred where file-plus has its plus. */
const STROKES = [
  { part: "stroke-a", d: "M8.5 11.5l5 5" },
  { part: "stroke-b", d: "M13.5 11.5l-5 5" },
] as const

/** 2 colors: page (primary), cross (accent). */
export const FileX = createAnimatedIcon({
  name: "file-x",
  family: "file",
  category: "files",
  keywords: ["delete file", "remove document", "corrupt file", "rejected", "invalid file", "upload failed", "cancel"],
  slots: { primary: "page", accent: "cross" },
  defaultVariant: "strike",
  variants: {
    // the page is crossed out again in two slashes, and recoils from each one to its own side
    strike: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...STROKES.map(({ part }, i) =>
            // hidden while it's too short to read, so its cap never shows as a dot
            animate(
              `[data-part=${part}]`,
              { opacity: [1, 0, 0, 1, 1, 1], pathLength: [1, 1, 0, 0.15, 1, 1] },
              { duration: seconds, times: [0, 0.1, 0.2 + i * 0.28, 0.22 + i * 0.28, 0.38 + i * 0.28, 1], ease: "easeOut" },
            ),
          ),
          animate(
            "[data-part=file]",
            { rotate: [0, 0, 7, 0, -7, 2, 0] },
            { duration: seconds, times: [0, 0.22, 0.36, 0.5, 0.66, 0.84, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the page is crumpled up small, twisting as it's squeezed, then springs open again
    crumple: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=file]",
          {
            scaleX: [1, 0.6, 0.45, 1.08, 1],
            scaleY: [1, 0.7, 0.45, 1.05, 1],
            rotate: [0, -14, 16, -3, 0],
            skewX: [0, 14, -14, 0, 0],
          },
          { duration: seconds, times: [0, 0.25, 0.5, 0.8, 1], ease: ["easeInOut", "easeInOut", ease.out, "easeInOut"] },
        ),
    },
    // the cross spins shut to nothing and whirls back out, and the page is stamped down as it lands
    spin: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cross]",
            { scale: [1, 0, 1.2, 1], rotate: [0, 120, 375, 360] },
            { duration: seconds, times: [0, 0.3, 0.72, 0.9], ease: ["easeIn", ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=file]",
            { scaleY: [1, 1.03, 0.86, 1.02, 1], scaleX: [1, 1, 1.06, 1, 1] },
            { duration: seconds, times: [0, 0.32, 0.55, 0.8, 1], ease: "easeInOut" },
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
        <g data-part="cross" stroke={slot.accent} style={pivot("50% 50%")}>
          {STROKES.map(({ part, d }) => (
            <path key={part} data-part={part} d={d} />
          ))}
        </g>
      </g>
    </g>
  ),
})
