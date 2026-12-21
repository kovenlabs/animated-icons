"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "folder-open": "flap" | "hop" | "empty"
  }
}

/** Skew that stands the front flap upright: its slanted right edge (4 across over 10 down) turns vertical. */
const UPRIGHT = (Math.atan(4 / 10) * 180) / Math.PI

/** 2 colors: folder (primary), front flap (accent). */
export const FolderOpen = createAnimatedIcon({
  name: "folder-open",
  family: "folder",
  category: "files",
  keywords: ["open folder", "directory", "browse", "explore", "files", "documents", "project"],
  slots: { primary: "folder", accent: "front flap" },
  defaultVariant: "flap",
  variants: {
    // the front flap swings up to close the folder, holds, and falls open again; it shears about its
    // bottom edge, so the bottom never moves and no horizontal stroke gets squashed
    flap: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=front]",
          { skewX: [0, UPRIGHT, UPRIGHT, 0] },
          { duration: seconds, times: [0, 0.35, 0.6, 1], ease: "easeInOut" },
        ),
    },
    // the whole folder hops and lands with a small squash
    hop: {
      duration: 600,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=folder]",
          { y: [0, -2.5, 0, 0], scaleY: [1, 1.03, 0.96, 1] },
          { duration: seconds, times: [0, 0.4, 0.7, 1], ease: "easeInOut" },
        ),
    },
    // turned upside down and shaken to see if anything falls out, then turned back up. It shrinks a little
    // as it turns so its corners stay in the frame
    empty: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=turn]",
            { rotate: [0, 180, 180, 360] },
            { duration: seconds, times: [0, 0.32, 0.66, 1], ease: ["easeInOut", "linear", "easeInOut"] },
          ),
          animate(
            "[data-part=turn]",
            { scale: [1, 0.82, 0.82, 1] },
            { duration: seconds, times: [0, 0.14, 0.84, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=folder]",
            { y: [0, 0, 3, -2, 3, 0, 0] },
            { duration: seconds, times: [0, 0.32, 0.4, 0.48, 0.56, 0.66, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=front]",
            { skewX: [0, 0, 12, -4, 12, 0, 0] },
            { duration: seconds, times: [0, 0.32, 0.42, 0.5, 0.58, 0.68, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="turn" style={pivot("50% 50%")}>
      <g data-part="folder" style={pivot("50% 100%")}>
        {/* the folder icon's back panel and tab, cut off where the open flap's top edge crosses it */}
        <path d="M20 10V6h-9L9 3H2v17h16" />
        {/* the flap tips forward: its short left edge floats 4 clear of the back wall, its foot is the folder's corner */}
        <path data-part="front" d="M6 14l2-4h14l-4 10" stroke={slot.accent} style={pivot("50% 100%")} />
      </g>
    </g>
  ),
})
