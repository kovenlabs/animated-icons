"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "folder-search": "scan" | "zoom" | "flip"
  }
}

/** 2 colors: folder (primary), lens (accent). */
export const FolderSearch = createAnimatedIcon({
  name: "folder-search",
  family: "folder",
  category: "files",
  keywords: ["find in folder", "browse directory", "search files", "explore", "lookup", "locate", "magnifier"],
  slots: { primary: "folder", accent: "lens" },
  defaultVariant: "scan",
  variants: {
    // the lens slides in through the open corner, hunts across the inside of the folder and comes back out
    scan: {
      duration: 1400,
      clip: false,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=lens]",
          { x: [0, -4, -8, -5, 0], y: [0, -2.5, -2, -3.5, 0], rotate: [0, -8, 6, 10, 0] },
          { duration: seconds, times: [0, 0.25, 0.5, 0.72, 1], ease: "easeInOut" },
        ),
    },
    // the lens leans in towards you while the folder drops back, then both settle
    zoom: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=lens]",
            { scale: [1, 0.8, 1.15, 1.15, 1] },
            { duration: seconds, times: [0, 0.18, 0.45, 0.65, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=folder]",
            { scale: [1, 1.03, 0.9, 0.9, 1] },
            { duration: seconds, times: [0, 0.18, 0.45, 0.65, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the lens is twirled by its handle, a full turn on its own axis, and the folder tips to be looked at
    flip: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=twirl]",
            { scaleX: [1, 0, -1, 0, 1] },
            { duration: seconds * 0.8, ease: ["easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
          animate(
            "[data-part=folder]",
            { rotate: [0, -7, -7, 2, 0] },
            { duration: seconds, times: [0, 0.3, 0.6, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* folder-plus's folder, opened round the bottom-right corner: both ends stop 2px clear of the lens */}
      <path data-part="folder" d="M22 10V6H11L9 3H2v17h8" style={pivot("50% 50%")} />
      <g data-part="lens" stroke={slot.accent} style={pivot("40% 40%")}>
        {/* turned so the handle runs along x: the twirl is about the handle's own line */}
        <g transform="rotate(-45 17 16)">
          <g data-part="twirl" style={pivot("50% 50%")}>
            <circle cx="17" cy="16" r="3" />
            <path d="M17 19.5V23" />
          </g>
        </g>
      </g>
    </>
  ),
})
