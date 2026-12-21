"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "file-lock": "lock" | "tug" | "spin"
  }
}

/** 2 colors: page (primary), padlock (accent). */
export const FileLock = createAnimatedIcon({
  name: "file-lock",
  family: "file",
  category: "files",
  keywords: ["protected file", "encrypted document", "confidential", "private file", "read only", "secure", "password"],
  slots: { primary: "page", accent: "padlock" },
  defaultVariant: "lock",
  variants: {
    // the shackle springs open, hangs, then slams shut: the padlock squashes and the page flinches
    lock: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=shackle]",
            { y: [0, -2, -2, 0], rotate: [0, -14, -14, 0] },
            { duration: seconds * 0.7, times: [0, 0.3, 0.6, 1], ease: [ease.out, "linear", ease.in] },
          ),
          animate(
            "[data-part=padlock]",
            { scaleY: [1, 1, 0.78, 1.06, 1], scaleX: [1, 1, 1.08, 0.97, 1] },
            { duration: seconds, times: [0, 0.68, 0.76, 0.9, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=page]",
            { rotate: [0, -3, -3, 0, -2, 0] },
            { duration: seconds, times: [0, 0.25, 0.55, 0.7, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the page tugs away to be opened, twice, and the padlock yanks it back each time
    tug: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=page]",
            { x: [0, -1.5, 0, -1.5, 0, 0], rotate: [0, -6, 1, -6, 1.5, 0] },
            { duration: seconds, times: [0, 0.2, 0.36, 0.56, 0.74, 1], ease: ["easeOut", "easeIn", "easeOut", "easeIn", "easeInOut"] },
          ),
          animate(
            "[data-part=padlock]",
            { rotate: [0, -7, 6, -8, 7, 0] },
            { duration: seconds, times: [0, 0.22, 0.42, 0.6, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the padlock hops and spins a full turn on its upright axis, landing with a squash
    spin: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=padlock]",
            { y: [0, -1.5, -1.5, 0, 0, 0], scaleY: [1, 1.04, 1, 0.8, 1.05, 1] },
            { duration: seconds, times: [0, 0.2, 0.6, 0.72, 0.86, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=turn]",
            { scaleX: [1, -1, 1] },
            { duration: seconds * 0.55, delay: seconds * 0.08, ease: "easeInOut" },
          ),
          animate(
            "[data-part=page]",
            { scaleY: [1, 1.02, 1.02, 0.94, 1], rotate: [0, -3, -3, 0, 0] },
            { duration: seconds, times: [0, 0.25, 0.6, 0.74, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    // the page spans x 4..18: shifted 1 right so the family sits centred in the 24 grid
    <g transform="translate(1 0)">
      {/* file-search's page, its right edge cut a little higher so the shackle stands 2px clear */}
      <g data-part="page" style={pivot("0% 100%")}>
        <path d="M18 8V7l-5-5H4v20h6" />
        <path d="M13 2v5h5" />
      </g>
      {/* user-lock's padlock, standing on the page's bottom edge */}
      <g data-part="padlock" stroke={slot.accent} style={pivot("50% 100%")}>
        <g data-part="turn" style={pivot("50% 50%")}>
          <path data-part="shackle" d="M15.5 16v-3h4v3" style={pivot("0% 100%")} />
          <path d="M14 16h7v6h-7z" />
        </g>
      </g>
    </g>
  ),
})
