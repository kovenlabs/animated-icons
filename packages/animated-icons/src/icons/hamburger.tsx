"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    hamburger: "bounce" | "squish" | "spin"
  }
}

/** Sesame seeds, 4 apart over the crown, so a small turn carries each to the next one's place. */
const SEEDS = [
  { x: 7, y: 5 },
  { x: 11, y: 4 },
  { x: 15, y: 5 },
]

/** Two small turns, each a slide and an unseen snap back. */
const turns = { times: [0, 0.499, 0.5, 0.999, 1], ease: ["easeIn", snap, "easeOut", snap] as Easing[] }

/** 2 colors: bun (primary), patty, cheese and sesame (accent). */
export const Hamburger = createAnimatedIcon({
  name: "hamburger",
  category: "food",
  keywords: ["burger", "cheeseburger", "fast food", "beef", "bun", "lunch", "takeaway", "junk food"],
  slots: { primary: "bun", accent: "patty + cheese + sesame" },
  defaultVariant: "bounce",
  variants: {
    // crouches and jumps; in the air the stack comes apart, the bun highest, and the layers land one after
    // another, each with its own squash
    bounce: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          // the burger shrinks a little in the air, so the flying bun keeps inside the frame
          animate(
            "[data-part=burger]",
            { scaleY: [1, 0.86, 0.84, 0.84, 1, 0.94, 1], scaleX: [1, 1.05, 0.84, 0.84, 1, 1.03, 1] },
            {
              duration: seconds,
              times: [0, 0.16, 0.38, 0.5, 0.7, 0.8, 1],
              ease: ["easeInOut", ease.out, "linear", "easeIn", "easeOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=bottom]",
            { y: [0, 0, -1, 0, 0], scaleY: [1, 1, 1, 0.8, 1] },
            { duration: seconds, times: [0, 0.16, 0.38, 0.58, 0.7], ease: ["linear", ease.out, "easeIn", "easeOut"] },
          ),
          animate(
            "[data-part=patty]",
            { y: [0, 0, -2.4, 0.6, 0], rotate: [0, 0, 3, 0, 0], scaleY: [1, 1, 1, 0.75, 1] },
            { duration: seconds, times: [0, 0.16, 0.42, 0.67, 0.78], ease: ["linear", ease.out, "easeIn", "easeOut"] },
          ),
          animate(
            "[data-part=top]",
            { y: [0, 0, -4, 0.8, 0], rotate: [0, 0, -6, 0, 0], scaleY: [1, 1, 1, 0.84, 1] },
            { duration: seconds, times: [0, 0.16, 0.46, 0.76, 0.92], ease: ["linear", ease.out, "easeIn", "easeOut"] },
          ),
        ]),
    },
    // pressed flat by two hungry hands: the patty bulges out of the sides and the cheese oozes, then it all
    // springs back up
    squish: {
      duration: 1000,
      clip: false,
      run: ({ animate, seconds }) => {
        const beat = {
          duration: seconds,
          times: [0, 0.28, 0.44, 0.62, 0.8, 1],
          ease: [ease.in, "linear", ease.out, "easeInOut", "easeInOut"] as Easing[],
        }
        return Promise.all([
          animate(
            "[data-part=top]",
            { y: [0, 5.2, 5, -1, 0.4, 0], scaleY: [1, 0.72, 0.74, 1.05, 0.97, 1], scaleX: [1, 1.04, 1.04, 0.97, 1.01, 1] },
            beat,
          ),
          animate("[data-part=patty]", { y: [0, 2.6, 2.4, -0.4, 0.2, 0], scaleX: [1, 1.1, 1.1, 0.94, 1.02, 1], scaleY: [1, 0.7, 0.7, 1.15, 0.95, 1] }, beat),
          animate("[data-part=bottom]", { scaleY: [1, 0.75, 0.78, 1.04, 0.98, 1], scaleX: [1, 1.04, 1.04, 0.98, 1, 1] }, beat),
        ])
      },
    },
    // spun on the counter: the sesame seeds slide round the bun and the hanging cheese comes past again
    spin: {
      duration: 1300,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=seeds] > :nth-child(1)", { x: [0, 4, 0, 4, 0], y: [0, -1, 0, -1, 0] }, { duration: seconds, ...turns }),
          animate("[data-part=seeds] > :nth-child(2)", { x: [0, 4, 0, 4, 0], y: [0, 1, 0, 1, 0] }, { duration: seconds, ...turns }),
          animate(
            "[data-part=seeds] > :nth-child(3)",
            { x: [0, 3, 0, 3, 0], y: [0, 1, 0, 1, 0], opacity: [1, 0, 1, 0, 1], scaleX: [1, 0.3, 1, 0.3, 1] },
            { duration: seconds, ...turns },
          ),
          animate(
            "[data-part=incoming]",
            { x: [0, 3, 0, 3, 0], y: [0, -1, 0, -1, 0], opacity: [0, 1, 0, 1, 0], scaleX: [0.3, 1, 0.3, 1, 0.3] },
            { duration: seconds, ...turns },
          ),
          // the cheese goes off round the right edge, passes behind, and comes back in from the left
          animate(
            "[data-part=cheese]",
            { x: [0, 5, -13, 0], scaleX: [1, 0.2, 0.2, 1] },
            { duration: seconds, times: [0, 0.4, 0.401, 1], ease: ["easeIn", snap, "easeOut"] },
          ),
          animate(
            "[data-part=burger]",
            { scaleX: [1, 0.95, 1, 0.95, 1.02, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="burger" style={pivot("50% 100%")}>
      <path data-part="bottom" d="M3 18h18v1l-2 2.5H5L3 19Z" style={pivot("50% 100%")} />
      <g data-part="patty" fill={slot.accent} stroke="none" style={pivot("50% 50%")}>
        <rect x="2" y="11.5" width="20" height="3" />
        {/* a corner of cheese hanging over the edge */}
        <path data-part="cheese" d="M12 13.5h7l-3.5 3.2Z" style={pivot("50% 0%")} />
      </g>
      <g data-part="top" style={pivot("50% 100%")}>
        <path d="M2 9l1.5-4L8 2h8l4.5 3L22 9Z" />
        <g data-part="seeds" fill={slot.accent} stroke="none">
          {SEEDS.map(({ x, y }) => (
            <rect key={x} data-part="seed" x={x} y={y} width="2" height="2" style={pivot("50% 50%")} />
          ))}
          <rect data-part="incoming" x="4" y="6" width="2" height="2" style={flash()} />
        </g>
      </g>
    </g>
  ),
})
