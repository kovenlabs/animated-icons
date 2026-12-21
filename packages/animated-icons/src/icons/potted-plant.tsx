"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "potted-plant": "sway" | "grow" | "water"
  }
}

/** 2 colors: pot (primary), leaves and water (accent). */
export const PottedPlant = createAnimatedIcon({
  name: "potted-plant",
  category: "home",
  keywords: ["houseplant", "plant", "pot", "leaves", "indoor", "garden", "greenery", "decor"],
  slots: { primary: "pot", accent: "leaves + water" },
  defaultVariant: "sway",
  variants: {
    // a breeze through the window: the tall leaf leads and the side leaves follow, each a little later
    sway: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=tall]", { rotate: [0, 13, -9, 6, 0] }, { duration: seconds * 0.9, ease: "easeInOut" }),
          animate(
            "[data-part=left]",
            { rotate: [0, 16, -10, 7, 0] },
            { duration: seconds * 0.9, delay: seconds * 0.05, ease: "easeInOut" },
          ),
          animate(
            "[data-part=right]",
            { rotate: [0, 10, -16, 7, 0] },
            { duration: seconds * 0.9, delay: seconds * 0.1, ease: "easeInOut" },
          ),
        ]),
    },
    // it grows from nothing: the pot jolts, the tall leaf shoots up, and the side leaves unfold after it
    grow: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=tall]",
            { scale: [0, 0, 1.12, 1], opacity: [0, 1, 1, 1] },
            { duration: seconds * 0.6, times: [0, 0.15, 0.7, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=left]",
            { scale: [0, 0, 1.12, 1], rotate: [50, 50, -6, 0], opacity: [0, 1, 1, 1] },
            { duration: seconds * 0.85, times: [0, 0.4, 0.8, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=right]",
            { scale: [0, 0, 1.12, 1], rotate: [-50, -50, 6, 0], opacity: [0, 1, 1, 1] },
            { duration: seconds, times: [0, 0.46, 0.82, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=pot]",
            { scaleY: [1, 0.88, 1.05, 1, 1], scaleX: [1, 1.06, 0.97, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.3, 0.45, 1], ease: "easeOut" },
          ),
        ]),
    },
    // thirsty, the leaves droop; drops fall on them, and they spring back up past where they were
    water: {
      clip: false,
      duration: 1400,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.25, 0.5, 0.75, 1] }
        return Promise.all([
          animate("[data-part=left]", { rotate: [0, -20, -20, 10, 0] }, { ...timing, ease: "easeInOut" }),
          animate("[data-part=right]", { rotate: [0, 20, 20, -10, 0] }, { ...timing, ease: "easeInOut" }),
          animate("[data-part=tall]", { scaleY: [1, 0.78, 0.78, 1.06, 1] }, { ...timing, ease: "easeInOut" }),
          ...[0, 1].map((i) =>
            animate(
              `[data-part=drop]:nth-of-type(${i + 1})`,
              { opacity: [0, 1, 1, 0], y: [0, 1, 6, 7], scaleY: [0.5, 1, 1.2, 0.5] },
              { duration: seconds * 0.3, delay: seconds * (0.22 + 0.12 * i), times: [0, 0.2, 0.9, 1], ease: "easeIn" },
            ),
          ),
        ])
      },
    },
  },
  render: () => (
    <>
      <g fill={slot.accent} stroke="none">
        <rect data-part="drop" x="5" y="1" width="2" height="2" style={flash()} />
        <rect data-part="drop" x="17" y="1" width="2" height="2" style={flash()} />
      </g>
      {/* three solid pointed leaves fanning out of the soil */}
      <g fill={slot.accent} stroke="none">
        <path data-part="tall" d="M12 14.5 9.2 7.5 12 1l2.8 6.5Z" style={pivot("50% 100%")} />
        <path data-part="left" d="M10.5 14.5 4 12 2 5l5.5 2.5Z" style={pivot("100% 100%")} />
        <path data-part="right" d="M13.5 14.5 20 12 22 5l-5.5 2.5Z" style={pivot("0% 100%")} />
      </g>
      {/* a tapered pot under a wide rim */}
      <path data-part="pot" d="M5 14h14v3h-1.5L16 22H8l-1.5-5H5Z" style={pivot("50% 100%")} />
    </>
  ),
})
