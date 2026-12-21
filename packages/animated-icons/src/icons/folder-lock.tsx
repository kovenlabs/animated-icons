"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "folder-lock": "lock" | "clamp" | "rattle"
  }
}

/** 2 colors: folder (primary), padlock (accent). */
export const FolderLock = createAnimatedIcon({
  name: "folder-lock",
  family: "folder",
  category: "files",
  keywords: ["private folder", "protected directory", "encrypted", "secure folder", "restricted", "confidential", "vault"],
  slots: { primary: "folder", accent: "padlock" },
  defaultVariant: "lock",
  variants: {
    // the shackle springs up and swings open on one leg, then slams shut and the folder jumps at the click
    lock: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=shackle]",
            { y: [0, -1.5, -1.5, 0], rotate: [0, -16, -16, 0] },
            { duration: seconds * 0.7, times: [0, 0.35, 0.6, 1], ease: [ease.out, "linear", ease.in] },
          ),
          animate(
            "[data-part=padlock]",
            { scaleY: [1, 1, 0.78, 1.06, 1], scaleX: [1, 1, 1.06, 0.97, 1] },
            { duration: seconds, times: [0, 0.68, 0.76, 0.9, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=folder]",
            { scaleY: [1, 1.03, 1.03, 0.9, 1] },
            { duration: seconds, times: [0, 0.3, 0.64, 0.78, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the padlock is pulled off to the side and slams back on, knocking the folder over to the left
    clamp: {
      duration: 1100,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=padlock]",
            { x: [0, 11, 11, 0, 0], rotate: [0, 14, 14, 0, 0], scaleX: [1, 1, 1, 0.8, 1] },
            { duration: seconds, times: [0, 0.3, 0.42, 0.6, 0.78], ease: ["easeIn", "linear", "easeIn", ease.out] },
          ),
          animate(
            "[data-part=folder]",
            { skewX: [0, 0, 10, -4, 0], scaleX: [1, 1, 0.9, 1, 1] },
            { duration: seconds, times: [0, 0.56, 0.68, 0.85, 1], ease: ["linear", "easeOut", "easeInOut", "easeInOut"] },
          ),
        ]),
    },
    // someone tries the lock: it rattles on its shackle and the folder trembles, but it holds
    rattle: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=padlock]",
            { rotate: [0, -9, 9, -8, 7, -3, 0], y: [0, -0.8, 0, -0.8, 0, 0, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=folder]",
            { rotate: [0, 1.5, -2.5, 1.5, -2, 0.8, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* folder-plus's folder, opened round the bottom-right corner: both ends stop 2px clear of the padlock */}
      <path data-part="folder" d="M22 8V6H11L9 3H2v17h9" style={pivot("50% 100%")} />
      {/* user-lock's padlock, on the corner */}
      <g data-part="padlock" stroke={slot.accent} style={pivot("50% 100%")}>
        <path data-part="shackle" d="M16.5 15v-3h4v3" style={pivot("0% 100%")} />
        <path d="M15 15h7v6h-7z" />
      </g>
    </>
  ),
})
