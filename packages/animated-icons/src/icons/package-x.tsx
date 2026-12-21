"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "package-x": "damage" | "refuse" | "cancel"
  }
}

/** The cross, 5 wide like the badge's, in the box's open corner. */
const STROKES = [
  { part: "stroke-a", d: "M16.5 16.5l5 5" },
  { part: "stroke-b", d: "M21.5 16.5l-5 5" },
] as const

/** 2 colors: box and its tape (primary), cross (accent). */
export const PackageX = createAnimatedIcon({
  name: "package-x",
  family: "package",
  category: "commerce",
  keywords: ["order cancelled", "delivery failed", "return", "out of stock", "lost parcel", "damaged box", "refused"],
  slots: { primary: "box + tape", accent: "cross" },
  defaultVariant: "damage",
  variants: {
    // the box is crushed from above, buckling to one side; as it springs back the cross
    // slashes on in two strokes
    damage: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=box]",
            { scaleY: [1, 1.02, 0.7, 0.74, 1.02, 1], skewX: [0, 0, 7, -4, 0, 0] },
            { duration: seconds, times: [0, 0.1, 0.26, 0.38, 0.6, 0.72], ease: ["easeOut", "easeIn", "easeInOut", ease.out, "easeInOut"] },
          ),
          ...STROKES.map(({ part }, i) =>
            // hidden while it's too short to read, so its cap never shows as a dot
            animate(
              `[data-part=${part}]`,
              { opacity: [1, 0, 0, 1, 1, 1], pathLength: [1, 1, 0, 0.15, 1, 1] },
              { duration: seconds, times: [0, 0.1, 0.46 + i * 0.22, 0.48 + i * 0.22, 0.66 + i * 0.22, 1], ease: "easeOut" },
            ),
          ),
        ]),
    },
    // the door is shut on it: the parcel edges in, is shoved back and rocks on its corner, the cross pushing it off
    refuse: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cross]",
            { x: [0, 0.8, -0.2, 0], scale: [1, 0.75, 1.1, 1], rotate: [0, 30, -20, 0] },
            { duration: seconds * 0.7, times: [0, 0.35, 0.6, 1], ease: ["easeOut", ease.in, "easeOut"] },
          ),
          animate(
            "[data-part=box]",
            { rotate: [0, 1, -9, 5, -2, 0] },
            { duration: seconds, times: [0, 0.3, 0.52, 0.72, 0.88, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the order is called off: the box dwindles away into the distance and the cross whirls round, then it's back
    cancel: {
      clip: false,
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=box]",
            { scale: [1, 0.5, 0.5, 1.02, 1], x: [0, -3, -3, 0, 0], y: [0, -6, -6, 0, 0], opacity: [1, 0.3, 0.3, 1, 1] },
            { duration: seconds, times: [0, 0.35, 0.5, 0.85, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=cross]",
            { rotate: [0, -30, 375, 360] },
            { duration: seconds, times: [0, 0.2, 0.75, 1], ease: ["easeOut", ease.inOut, "easeOut"] },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* package's box, open at the lower right: its near side stops 2px clear of the cross */}
      <g data-part="box" style={pivot("50% 100%")}>
        <path d="M3 7l9-5 9 5" />
        <path d="M3 7v10l9 5M21 7v5" />
        <path d="M3 7l9 5M21 7l-9 5M12 12v10" />
        <path d="M7.5 4.5l9 5" />
      </g>
      <g data-part="cross" stroke={slot.accent} style={pivot("50% 50%")}>
        {STROKES.map(({ part, d }) => (
          <path key={part} data-part={part} d={d} />
        ))}
      </g>
    </>
  ),
})
