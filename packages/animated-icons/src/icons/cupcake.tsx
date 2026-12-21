"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    cupcake: "cherry" | "rise" | "wobble"
  }
}

const SPRINKLES = [
  { x: 7, y: 10 },
  { x: 11, y: 8.5 },
  { x: 15, y: 10 },
]

/** 2 colors: case and frosting (primary), cherry and sprinkles (accent). */
export const Cupcake = createAnimatedIcon({
  name: "cupcake",
  category: "food",
  keywords: ["muffin", "cake", "dessert", "bakery", "frosting", "sweet", "birthday", "treat"],
  slots: { primary: "case + frosting", accent: "cherry + sprinkles" },
  defaultVariant: "cherry",
  variants: {
    // the cherry on top: tossed up out of the frame, it drops back into the frosting, which squashes right down
    // under it, bounces it once and holds it
    cherry: {
      duration: 1200,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cherry]",
            { y: [0, 1.2, -8, -8, 2.2, -2, 0.4, 0], scaleY: [1, 0.8, 1.15, 1.1, 0.8, 1.05, 0.95, 1] },
            {
              duration: seconds,
              times: [0, 0.12, 0.32, 0.4, 0.58, 0.72, 0.86, 1],
              ease: ["easeInOut", ease.out, "linear", ease.in, "easeOut", "easeIn", "easeOut"],
            },
          ),
          animate(
            "[data-part=frosting]",
            { scaleY: [1, 0.86, 1.05, 1, 1, 0.74, 1.08, 0.95, 1], scaleX: [1, 1.03, 0.98, 1, 1, 1.06, 0.97, 1.01, 1] },
            { duration: seconds, times: [0, 0.12, 0.24, 0.36, 0.55, 0.6, 0.74, 0.87, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // baked: the top sinks down into the case, then swells up and over it and the cherry rides up with it
    rise: {
      duration: 1300,
      clip: false,
      run: ({ animate, seconds }) => {
        const beat = {
          duration: seconds,
          times: [0, 0.22, 0.32, 0.62, 0.78, 0.9, 1],
          ease: ["easeInOut", "linear", ease.out, "easeInOut", "easeInOut", "easeInOut"] as Easing[],
        }
        return Promise.all([
          animate(
            "[data-part=frosting]",
            { scaleY: [1, 0.35, 0.35, 1.1, 0.94, 1.02, 1], scaleX: [1, 0.78, 0.78, 1.06, 0.98, 1, 1] },
            beat,
          ),
          animate("[data-part=cherry]", { y: [0, 5.2, 5.2, -0.8, 0.5, -0.2, 0], scale: [1, 0.8, 0.8, 1.05, 1, 1, 1] }, beat),
          animate("[data-part=case]", { scaleX: [1, 0.95, 0.95, 1.03, 0.99, 1, 1] }, beat),
        ])
      },
    },
    // carried a little too fast: the frosting sways over the case like jelly, the cherry lagging behind it
    wobble: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=top]",
            { skewX: [0, 14, -12, 9, -6, 2, 0] },
            { duration: seconds, times: [0, 0.16, 0.36, 0.54, 0.72, 0.87, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=cherry]",
            { x: [0, 1, -1, 0.8, -0.5, 0.2, 0] },
            { duration: seconds, times: [0, 0.2, 0.41, 0.6, 0.77, 0.9, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=case]",
            { skewX: [0, -5, 4, -3, 2, 0, 0] },
            { duration: seconds, times: [0, 0.16, 0.36, 0.54, 0.72, 0.87, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* a pleated paper case, joined to the frosting along its top */}
      <path data-part="case" d="M5 14l2 8h10l2-8M10 14l.5 8M14 14l-.5 8" style={pivot("50% 0%")} />
      <g data-part="top" style={pivot("50% 100%")}>
        <g data-part="frosting" style={pivot("50% 100%")}>
          {/* two swirls of frosting, stepped in towards the top */}
          <path d="M3 14v-2l3-2.5V7.5l3-1.5h6l3 1.5v2L21 12v2Z" />
          <g fill={slot.accent} stroke="none">
            {SPRINKLES.map(({ x, y }) => (
              <rect key={x} x={x} y={y} width="2" height="2" />
            ))}
          </g>
        </g>
        <circle data-part="cherry" cx="12" cy="3.5" r="2" fill={slot.accent} stroke="none" style={pivot("50% 100%")} />
      </g>
    </>
  ),
})
