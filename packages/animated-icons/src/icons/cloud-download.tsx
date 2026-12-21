"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "cloud-download": "download" | "squeeze" | "plumb"
  }
}

/** 2 colors: cloud (primary), arrow (accent). */
export const CloudDownload = createAnimatedIcon({
  name: "cloud-download",
  family: "cloud",
  category: "actions",
  keywords: ["download", "cloud", "sync", "save offline", "restore", "import", "arrow down", "get"],
  slots: { primary: "cloud", accent: "arrow" },
  defaultVariant: "download",
  variants: {
    // the arrow drops out of the bottom of the frame and the cloud, let off its load, bobs up; a fresh arrow
    // forms inside it and comes down
    download: {
      clip: true,
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=arrow]",
            { y: [0, -1.5, 14, -3, 0.8, 0], opacity: [1, 1, 1, 0, 1, 1], scaleY: [1, 0.85, 1.15, 0.4, 1.1, 1] },
            {
              duration: seconds,
              times: [0, 0.16, 0.42, 0.5, 0.82, 1],
              ease: ["easeOut", ease.in, snap, "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=cloud]",
            { y: [0, 0.8, -2, 0.5, 0, 0], scaleY: [1, 0.94, 1.05, 0.97, 1, 1] },
            { duration: seconds, times: [0, 0.18, 0.42, 0.62, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the cloud is wrung like a sponge: it narrows and the arrow is squeezed out long, then both spring back
    squeeze: {
      duration: 950,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.32, 0.45, 0.68, 0.85, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate(
            "[data-part=cloud]",
            { scaleX: [1, 0.78, 0.78, 1.06, 0.98, 1], scaleY: [1, 1.08, 1.08, 0.92, 1.02, 1] },
            timing,
          ),
          animate(
            "[data-part=arrow]",
            { scaleY: [1, 1.12, 1.12, 0.72, 1.05, 1], scaleX: [1, 0.85, 0.85, 1.12, 0.98, 1] },
            timing,
          ),
        ])
      },
    },
    // the arrow swings under the cloud like a plumb line and tugs the cloud after it
    plumb: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=arrow]", { rotate: [0, 14, -12, 8, -4, 0] }, { duration: seconds, ease: "easeInOut" }),
          animate(
            "[data-part=cloud]",
            { x: [0, -0.6, 0.6, -0.4, 0.2, 0], skewX: [0, -8, 7, -4, 2, 0] },
            { duration: seconds, delay: seconds * 0.05, ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* the open-bottomed cloud of `cloud-upload`; the gap leaves room for the arrow */}
      <path
        data-part="cloud"
        d="M5 18l-3-3v-2l3-3h1l2-4 3-2h2l3 2 2 4h1l3 3v2l-3 3"
        style={pivot("50% 50%")}
      />
      <g data-part="arrow" stroke={slot.accent} style={pivot("50% 0%")}>
        <path d="M12 11v10" />
        <path d="M9 18l3 3 3-3" />
      </g>
    </>
  ),
})
