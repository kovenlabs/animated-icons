"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "file-image": "rise" | "develop" | "flip"
  }
}

/** 3 colors: page (primary), mountains (secondary), sun (accent). */
export const FileImage = createAnimatedIcon({
  name: "file-image",
  family: "file",
  category: "files",
  keywords: ["picture", "photo", "image file", "png", "jpg", "graphic", "artwork"],
  slots: { primary: "page", secondary: "mountains", accent: "sun" },
  defaultVariant: "rise",
  variants: {
    // the sun sinks behind the hills and fades, then rises again with a glow; the page tips after it, one way
    // then the other
    rise: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=sun]",
            { y: [0, 4.5, 4.5, 0, 0], opacity: [1, 0, 0, 1, 1], scale: [1, 0.8, 0.8, 1.3, 1] },
            { duration: seconds, times: [0, 0.32, 0.42, 0.8, 1], ease: ["easeIn", "linear", ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=mountains]",
            { scaleY: [1, 1.2, 1.2, 0.85, 1] },
            { duration: seconds, times: [0, 0.32, 0.42, 0.75, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=file]",
            { rotate: [0, -6, -6, 5, 0] },
            { duration: seconds, times: [0, 0.32, 0.42, 0.75, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the picture develops on the page: the hills push up from the bottom, then the sun pops out over them
    develop: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=mountains]",
            { scaleY: [1, 0, 0, 1.15, 1], opacity: [1, 0, 1, 1, 1] },
            { duration: seconds, times: [0, 0.2, 0.3, 0.58, 0.72], ease: ["easeIn", "linear", "easeOut", "easeInOut"] },
          ),
          animate(
            "[data-part=sun]",
            { scale: [1, 0, 0, 1.3, 1], opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.15, 0.55, 0.82, 1], ease: ["easeIn", "linear", ease.out, "easeInOut"] },
          ),
        ]),
    },
    // the page is turned over like a print to check its back, dipping towards you at the edge
    flip: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=file]",
            { scaleX: [1, 0, -1, 0, 1], skewY: [0, 7, 0, -7, 0] },
            { duration: seconds, ease: ["easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
          // the back of the print is blank
          animate(
            "[data-part=picture]",
            { opacity: [1, 1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.24, 0.25, 0.75, 0.76, 1], ease: "linear" },
          ),
        ]),
    },
  },
  render: () => (
    // the page spans x 4..18: shifted 1 right so the family sits centred in the 24 grid
    <g transform="translate(1 0)">
      <g data-part="file" style={pivot("50% 50%")}>
        {/* the file page, as in `file` */}
        <path d="M18 7v15H4V2h9z" />
        <path d="M13 2v5h5" />
        <g data-part="picture" stroke="none">
          {/* the sun is round; it sits behind the hills so it can set */}
          <circle data-part="sun" cx="9" cy="11.5" r="2" fill={slot.accent} style={pivot("50% 50%")} />
          <path
            data-part="mountains"
            d="M7 19v-1l2-2 1.5 1.5 2.5-4 2 3V19z"
            fill={slot.secondary}
            style={pivot("50% 100%")}
          />
        </g>
      </g>
    </g>
  ),
})
