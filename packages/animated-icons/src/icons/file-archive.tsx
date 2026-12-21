"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "file-archive": "zip" | "tug" | "compress"
  }
}

/** Zipper teeth: 2×2 squares alternating either side of x 8.5, down from under the page's top edge. */
const TEETH = [
  { part: "tooth-1", x: 8.5, y: 5 },
  { part: "tooth-2", x: 6.5, y: 7 },
  { part: "tooth-3", x: 8.5, y: 9 },
] as const

/** 2 colors: page (primary), zipper + clasp (accent). */
export const FileArchive = createAnimatedIcon({
  name: "file-archive",
  family: "file",
  category: "files",
  keywords: ["zip", "archive", "compressed file", "rar", "bundle", "backup", "package"],
  slots: { primary: "page", accent: "zipper + clasp" },
  defaultVariant: "zip",
  variants: {
    // the clasp runs up the page, undoing each tooth as it reaches it, then runs back down and closes
    // them behind it
    zip: {
      duration: 1200,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=clasp]",
            { y: [0, -8, -8, 0.8, 0] },
            { duration: seconds, times: [0, 0.38, 0.5, 0.88, 1], ease: "easeInOut" },
          ),
          // the lowest tooth goes first and comes back last
          ...TEETH.map(({ part }, i) => {
            const [undone, done] = [0.22 - i * 0.04, 0.67 + i * 0.04]
            return animate(
              `[data-part=${part}]`,
              { opacity: [1, 1, 0, 0, 1, 1], scale: [1, 1, 0.4, 0.4, 1.3, 1] },
              { duration: seconds, times: [0, undone - 0.04, undone, done, done + 0.05, 1], ease: "linear" },
            )
          }),
        ]),
    },
    // the clasp is stuck: two hard tugs drag the whole page down with it, and it springs back up
    tug: {
      duration: 800,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=clasp]",
            { y: [0, 1, -0.5, 1, 0], scaleY: [1, 1.15, 0.95, 1.15, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=file]",
            { scaleY: [1, 0.9, 1.02, 0.9, 1], rotate: [0, -2, 0, 2, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // the page is squashed down to a smaller size, held while it is packed, and pops back out
    compress: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=file]",
          { scaleY: [1, 0.62, 0.68, 0.62, 1.04, 1], scaleX: [1, 1.08, 1.04, 1.08, 0.97, 1] },
          { duration: seconds, times: [0, 0.3, 0.42, 0.55, 0.8, 1], ease: "easeInOut" },
        ),
    },
  },
  render: () => (
    // the page spans x 4..18: shifted 1 right so the family sits centred in the 24 grid
    <g transform="translate(1 0)">
      <g data-part="file" style={pivot("50% 100%")}>
        {/* the file page, as in `file` */}
        <path d="M18 7v15H4V2h9z" />
        <path d="M13 2v5h5" />
        <g fill={slot.accent} stroke="none">
          {TEETH.map(({ part, x, y }) => (
            <rect key={part} data-part={part} x={x} y={y} width="2" height="2" style={pivot("50% 50%")} />
          ))}
        </g>
        {/* the clasp hangs 2 below the last tooth and 2 above the page's bottom edge */}
        <path data-part="clasp" d="M6.5 14h4v4h-4z" stroke={slot.accent} style={pivot("50% 0%")} />
      </g>
    </g>
  ),
})
