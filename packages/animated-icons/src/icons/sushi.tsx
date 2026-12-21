"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    sushi: "drape" | "conveyor" | "jiggle"
  }
}

/** 2 colors: rice (primary), slice of salmon (accent). */
export const Sushi = createAnimatedIcon({
  name: "sushi",
  category: "food",
  keywords: ["nigiri", "salmon", "japanese", "fish", "rice", "sashimi", "restaurant", "seafood"],
  slots: { primary: "rice", accent: "salmon" },
  defaultVariant: "drape",
  variants: {
    // the chef whips the slice of salmon off, flaps it out in the air and drapes it back: it lands on the rice,
    // hugs it, and the rice gives under it
    drape: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=fish]",
            { y: [0, 0.8, -3, -3, 1.4, 0, 0], rotate: [0, 0, -10, 9, 0, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.1, 0.32, 0.52, 0.68, 0.82, 1],
              ease: ["easeInOut", ease.out, "easeInOut", ease.in, "easeOut", "linear"],
            },
          ),
          animate(
            "[data-part=slice]",
            { scaleY: [1, 0.86, 1, 0.45, 1, 0.78, 1.06, 1], scaleX: [1, 1.03, 0.9, 1.05, 0.9, 1.06, 0.98, 1] },
            { duration: seconds, times: [0, 0.1, 0.26, 0.4, 0.54, 0.7, 0.84, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=rice]",
            { scaleY: [1, 0.9, 1.06, 1, 0.72, 1.06, 1], scaleX: [1, 1.03, 0.98, 1, 1.07, 0.98, 1] },
            { duration: seconds, times: [0, 0.1, 0.28, 0.62, 0.7, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // round it goes on the conveyor belt: carried off to the left, and the next one rides in from the right and
    // rocks as the belt stops
    conveyor: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=sushi]",
            { x: [0, -25, 25, 0, 0] },
            { duration: seconds, times: [0, 0.4, 0.401, 0.76, 1], ease: ["easeIn", snap, "easeOut", "linear"] },
          ),
          animate(
            "[data-part=sushi]",
            { skewX: [0, -9, -9, 9, -7, 4, 0] },
            { duration: seconds, times: [0, 0.14, 0.4, 0.6, 0.78, 0.9, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // so fresh it quivers: the salmon wobbles like jelly one way while the rice leans the other
    jiggle: {
      duration: 1000,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.14, 0.32, 0.5, 0.68, 0.84, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate(
            "[data-part=slice]",
            { skewX: [0, 18, -15, 12, -8, 3, 0], scaleY: [1, 0.88, 1.08, 0.94, 1.04, 0.99, 1] },
            timing,
          ),
          animate("[data-part=rice]", { skewX: [0, -8, 7, -5, 3, -1, 0], scaleY: [1, 0.92, 1.04, 0.97, 1, 1, 1] }, timing),
        ])
      },
    },
  },
  render: () => (
    <g data-part="sushi" style={pivot("50% 100%")}>
      <path data-part="rice" d="M4 16.5h16v2.5l-1.5 1.5h-13L4 19Z" style={pivot("50% 100%")} />
      {/* a solid slab of salmon 2 clear of the rice, cut by its two pale stripes of fat */}
      <g data-part="fish" fill={slot.accent} stroke="none" style={pivot("50% 100%")}>
        <g data-part="slice" style={pivot("50% 100%")}>
          <path d="M1.5 13.5L2.5 9l4-4.5H9L6.5 13.5Z" />
          <path d="M11 4.5h3.5L12 13.5H8.5Z" />
          <path d="M16.5 4.5L21.5 8.5l1 5H14Z" />
        </g>
      </g>
    </g>
  ),
})
