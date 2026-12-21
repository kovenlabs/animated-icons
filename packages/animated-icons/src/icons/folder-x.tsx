"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "folder-x": "deny" | "strike" | "flip"
  }
}

/** The cross, 5 wide like the badge's, centred where folder-plus has its plus. */
const STROKES = [
  { part: "stroke-a", d: "M9.5 10.5l5 5" },
  { part: "stroke-b", d: "M14.5 10.5l-5 5" },
] as const

/** 2 colors: folder (primary), cross (accent). */
export const FolderX = createAnimatedIcon({
  name: "folder-x",
  family: "folder",
  category: "files",
  keywords: ["delete folder", "remove directory", "folder error", "access denied", "missing folder", "not found", "cancel"],
  slots: { primary: "folder", accent: "cross" },
  defaultVariant: "deny",
  variants: {
    // no entry: the folder shakes hard on its base and the cross swells and twists the other way
    deny: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=folder]",
            { skewX: [0, 8, -8, 6, -3, 0], scaleX: [1, 0.92, 0.92, 0.94, 0.97, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=cross]",
            { scale: [1, 1.3, 1.3, 1.2, 1], rotate: [0, -18, 16, -8, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // the cross is slashed on again in two strokes, and each one knocks the folder down a little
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
            "[data-part=folder]",
            { scaleY: [1, 1, 0.84, 1, 0.8, 1.03, 1] },
            { duration: seconds, times: [0, 0.22, 0.36, 0.5, 0.64, 0.84, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the folder is turned right over to look behind it: an empty back, and the cross stamped on again in front
    flip: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=folder]",
            { scaleX: [1, 0, -1, 0, 1], skewY: [0, -6, 0, 6, 0] },
            { duration: seconds * 0.75, ease: ["easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
          animate(
            "[data-part=cross]",
            { opacity: [1, 1, 0, 0, 1, 1], scale: [1, 1, 0, 0, 1.4, 1], rotate: [0, 0, -90, -90, 0, 0] },
            { duration: seconds, times: [0, 0.18, 0.19, 0.62, 0.84, 1], ease: ["linear", "linear", "linear", ease.out, "easeInOut"] },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="folder" style={pivot("50% 100%")}>
      {/* folder-plus's folder */}
      <path d="M2 20V3h7l2 3h11v14z" />
      <g data-part="cross" stroke={slot.accent} style={pivot("50% 50%")}>
        {STROKES.map(({ part, d }) => (
          <path key={part} data-part={part} d={d} />
        ))}
      </g>
    </g>
  ),
})
