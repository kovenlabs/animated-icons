"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    eggplant: "jiggle" | "swing" | "toss"
  }
}

/** 2 colors: fruit (primary), cap and stem (accent). */
export const Eggplant = createAnimatedIcon({
  name: "eggplant",
  category: "food",
  keywords: ["aubergine", "vegetable", "brinjal", "purple", "veggie", "moussaka", "vegan", "food"],
  slots: { primary: "fruit", accent: "cap + stem" },
  defaultVariant: "jiggle",
  variants: {
    // plump: its heavy end sags, springs back long and thin, and wobbles to rest, tugging the cap along
    jiggle: {
      duration: 1100,
      run: ({ animate, seconds }) => {
        const beat = {
          duration: seconds,
          times: [0, 0.16, 0.36, 0.54, 0.72, 0.86, 1],
          ease: ["easeInOut", ease.out, "easeInOut", "easeInOut", "easeInOut", "easeInOut"] as Easing[],
        }
        return Promise.all([
          animate(
            "[data-part=fruit]",
            { scaleX: [1, 1.2, 0.82, 1.12, 0.93, 1.03, 1], scaleY: [1, 0.8, 1.03, 0.9, 1.01, 0.98, 1] },
            beat,
          ),
          animate("[data-part=body]", { skewX: [0, 9, -12, 8, -5, 2, 0] }, beat),
          animate("[data-part=cap]", { scaleY: [1, 0.8, 1.12, 0.92, 1.04, 1, 1], scaleX: [1, 1.12, 0.92, 1.06, 0.98, 1, 1] }, beat),
        ])
      },
    },
    // dangled by its stem, a little further off, it swings to and fro, the heavy end carrying on a little further than the neck
    swing: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=eggplant]",
            { rotate: [0, 10, -10, 8, -6, 2, 0], scale: [1, 0.88, 0.86, 0.88, 0.92, 0.97, 1] },
            { duration: seconds, times: [0, 0.18, 0.4, 0.58, 0.76, 0.9, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=body]",
            { skewX: [0, -8, 10, -8, 5, -2, 0] },
            { duration: seconds, times: [0, 0.22, 0.44, 0.62, 0.8, 0.92, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // tossed up in one hand: a full somersault in the air, small and far at the top, caught with a squash
    toss: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=turn]",
            { rotate: [0, 14, -360, -360] },
            { duration: seconds, times: [0, 0.18, 0.68, 1], ease: ["easeInOut", "easeInOut", "linear"] },
          ),
          animate(
            "[data-part=turn]",
            { y: [0, 1, -3, 0.5, 0, 0], scale: [1, 1, 0.78, 1, 1, 1] },
            { duration: seconds, times: [0, 0.18, 0.44, 0.68, 0.84, 1], ease: ["easeInOut", "easeOut", "easeIn", "easeOut", "linear"] },
          ),
          animate(
            "[data-part=fruit]",
            { scaleX: [1, 1.08, 1, 1, 1.16, 0.95, 1], scaleY: [1, 0.92, 1, 1, 0.84, 1.04, 1] },
            { duration: seconds, times: [0, 0.16, 0.28, 0.66, 0.74, 0.88, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    // hung by the end of its stem, at the top right
    <g data-part="eggplant" style={pivot("100% 0%")}>
      <g data-part="turn" style={pivot("50% 50%")}>
        {/* drawn upright, turned 45°, so its squash and stretch run along its own length */}
        <g transform="rotate(45 12 12)">
          <g data-part="fruit" style={pivot("50% 0%")}>
            <path
              data-part="body"
              d="M9.5 6h5l1 6 2.5 3.5V20l-3 3.5H9L6 20v-4.5L8.5 12Z"
              style={pivot("50% 0%")}
            />
            <g data-part="cap" style={pivot("50% 0%")}>
              <path d="M12 5V0" stroke={slot.accent} />
              {/* a cap of three pointed leaves over the shoulders */}
              <path d="M8.5 4h7L18 10l-3.5-1.5L12 12 9.5 8.5 6 10Z" fill={slot.accent} stroke="none" />
            </g>
          </g>
        </g>
      </g>
    </g>
  ),
})
