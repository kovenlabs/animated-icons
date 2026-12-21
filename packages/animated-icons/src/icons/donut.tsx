"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    donut: "sprinkle" | "roll" | "spin"
  }
}

/** Six sprinkles round the icing at radius 6.5, each lying at its own angle. */
const SPRINKLES = [
  "M11 5.5l1.5.5",
  "M17 8l.5 1.5",
  "M17.5 14.5l-1 1.5",
  "M12 18.5l-1.5-.5",
  "M6.5 16l-.5-1.5",
  "M6.5 9.5l1-1.5",
]
/** The order they fall in: all over the ring, not round it. */
const ORDER = [0, 3, 1, 5, 2, 4]

/** 2 colors: ring (primary), sprinkles (accent). */
export const Donut = createAnimatedIcon({
  name: "donut",
  category: "food",
  keywords: ["doughnut", "dessert", "sweet", "bakery", "pastry", "snack", "glazed", "sprinkles"],
  slots: { primary: "ring", accent: "sprinkles" },
  defaultVariant: "sprinkle",
  variants: {
    // the sprinkles rain down on the icing from above: each comes in big and close, lands, and the soft dough
    // gives a little under every one
    sprinkle: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...ORDER.map((index, i) => {
            const at = 0.2 + i * 0.09
            return animate(
              `[data-part=sprinkle]:nth-of-type(${index + 1})`,
              { opacity: [1, 0, 0, 1, 1, 1], scale: [1, 0.4, 2.6, 2.4, 0.85, 1], rotate: [0, 0, -140, -130, 0, 0] },
              { duration: seconds, times: [0, 0.12, at, at + 0.02, at + 0.16, at + 0.26], ease: ["easeOut", snap, "linear", "easeIn", "easeOut"] },
            )
          }),
          animate(
            "[data-part=donut]",
            { scale: [1, 0.94, 1, 0.97, 1, 0.97, 1, 0.97, 1, 0.96, 1] },
            { duration: seconds, times: [0, 0.12, 0.3, 0.37, 0.45, 0.54, 0.6, 0.7, 0.76, 0.83, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // rolls away on its edge like a tyre and back in from the other side, bumping to a stop
    roll: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=donut]",
          { x: [0, -2, 24, -24, 2, 0], rotate: [0, -12, 137, -137, 12, 0] },
          { duration: seconds, times: [0, 0.14, 0.46, 0.461, 0.82, 1], ease: ["easeInOut", "easeIn", snap, "easeOut", "easeInOut"] },
        ),
    },
    // spun on its edge like a coin: two turns, slowing down; the plain underside flashes past without sprinkles
    spin: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=donut]",
            { scaleX: [1, 0, -1, 0, 1, 0, -1, 0, 1], y: [0, -1, -1, -1, -1, -1, -0.5, 0, 0] },
            {
              duration: seconds,
              times: [0, 0.1, 0.19, 0.28, 0.38, 0.49, 0.61, 0.76, 1],
              ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeIn", "easeOut", "easeIn", ease.out],
            },
          ),
          animate(
            "[data-part=sprinkles]",
            { opacity: [1, 1, 0, 0, 1, 1, 0, 0, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.099, 0.1, 0.279, 0.28, 0.489, 0.49, 0.759, 0.76, 1],
              ease: ["linear", snap, "linear", snap, "linear", snap, "linear", snap, "linear"],
            },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="donut" style={pivot("50% 50%")}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="2.5" />
      <g data-part="sprinkles" stroke={slot.accent}>
        {SPRINKLES.map((d) => (
          <path key={d} data-part="sprinkle" d={d} style={pivot("50% 50%")} />
        ))}
      </g>
    </g>
  ),
})
