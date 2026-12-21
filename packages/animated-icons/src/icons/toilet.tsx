"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    toilet: "flush" | "lid" | "overflow"
  }
}

/** Drops leaping up out of the bowl, fanned across the top. */
const DROPS = [-3, 0, 3]

/** 2 colors: tank and bowl (primary), lid, flush button and water (accent). */
export const Toilet = createAnimatedIcon({
  name: "toilet",
  category: "home",
  keywords: ["bathroom", "restroom", "wc", "lavatory", "loo", "flush", "washroom", "plumbing"],
  slots: { primary: "tank + bowl", accent: "lid + button + water" },
  defaultVariant: "flush",
  variants: {
    // the button is pressed, the cistern shudders and the water in the bowl swirls away and wells back up
    flush: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=button]",
            { y: [0, 2, 2, 0, 0], scaleY: [1, 0.6, 0.6, 1.2, 1] },
            { duration: seconds, times: [0, 0.12, 0.24, 0.36, 0.46], ease: "easeOut" },
          ),
          animate(
            "[data-part=toilet]",
            { rotate: [0, 0, -2.5, 2.5, -2.5, 2, -1, 0], scaleY: [1, 0.95, 1.03, 0.98, 1.02, 0.99, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.26, 0.38, 0.5, 0.62, 0.74, 0.86], ease: "easeInOut" },
          ),
          animate(
            "[data-part=water]",
            { opacity: [0, 1, 1, 1, 1, 0], scaleX: [0.2, 1, -0.7, 0.4, 0.1, 0.1], y: [0, 0, 0.5, 1, 1.5, 1.5] },
            { duration: seconds * 0.75, delay: seconds * 0.15, ease: "easeInOut" },
          ),
          animate(
            "[data-part=lid]",
            { rotate: [0, 0, 9, -3, 5, 0] },
            { duration: seconds, times: [0, 0.2, 0.36, 0.52, 0.68, 0.9], ease: "easeInOut" },
          ),
        ]),
    },
    // the lid drops shut with a bang that squashes the bowl, rests there, and is lifted again
    lid: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=lid]",
            { rotate: [0, 80, 66, 80, 80, -4, 0] },
            {
              duration: seconds,
              times: [0, 0.28, 0.38, 0.48, 0.62, 0.88, 1],
              ease: [ease.in, "easeOut", "easeIn", "linear", "easeInOut", "easeOut"],
            },
          ),
          animate(
            "[data-part=toilet]",
            { scaleY: [1, 1, 0.92, 1.02, 1, 1] },
            { duration: seconds, times: [0, 0.27, 0.32, 0.42, 0.52, 1], ease: "easeOut" },
          ),
        ]),
    },
    // blocked: it gurgles and swells, then water spurts up out of the bowl and splashes back
    overflow: {
      clip: false,
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=toilet]",
            { scaleY: [1, 0.93, 0.96, 0.9, 1.05, 1], scaleX: [1, 1.03, 1.01, 1.05, 0.97, 1] },
            { duration: seconds, times: [0, 0.14, 0.24, 0.36, 0.5, 0.75], ease: "easeInOut" },
          ),
          ...DROPS.map((x, i) =>
            animate(
              `[data-part=drop]:nth-of-type(${i + 1})`,
              { opacity: [0, 1, 1, 0], y: [2, i === 1 ? -6 : -4, i === 1 ? -5 : -3, 2], x: [-x * 0.6, 0, 0, x * 0.2] },
              {
                duration: seconds * 0.48,
                delay: seconds * (0.38 + i * 0.05),
                times: [0, 0.4, 0.55, 1],
                ease: ["easeOut", "linear", "easeIn"],
              },
            ),
          ),
          animate(
            "[data-part=lid]",
            { rotate: [0, 6, 2, 8, -5, 0] },
            { duration: seconds, times: [0, 0.14, 0.24, 0.36, 0.5, 0.75], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g fill={slot.accent} stroke="none">
        {DROPS.map((x) => (
          <rect key={x} data-part="drop" x={17 + x} y="9" width="2" height="2" style={flash()} />
        ))}
      </g>
      <g data-part="toilet" style={pivot("50% 100%")}>
        {/* side view: the cistern at the back, a bowl raked in under its rim onto a foot */}
        <path d="M2.5 3H8v10H2.5Z" />
        <path d="M8 13h13.5v1l-2 3.5-4 1.5v2.5H7l1-4L6 13" />
        <path data-part="water" d="M11 16h5" stroke={slot.accent} style={flash()} />
        <rect data-part="button" x="4.25" y="6" width="2" height="2" fill={slot.accent} stroke="none" style={pivot("50% 0%")} />
        {/* the lid, up, hinged where the rim meets the cistern */}
        <path data-part="lid" d="M11.5 13l1-9" stroke={slot.accent} style={pivot("0% 100%")} />
      </g>
    </>
  ),
})
