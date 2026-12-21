"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "ping-pong": "smash" | "bounce" | "flip"
  }
}

/** 2 colors: paddle (primary), rubber's edge and ball (accent). */
export const PingPong = createAnimatedIcon({
  name: "ping-pong",
  category: "sports",
  keywords: ["table tennis", "paddle", "racket", "bat", "ball", "rally", "sport", "game"],
  slots: { primary: "paddle", accent: "ball + rubber edge" },
  defaultVariant: "smash",
  variants: {
    // the paddle winds back and whips through; the ball flattens, shoots off, and is returned
    smash: {
      clip: true,
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=paddle]",
            { rotate: [0, -18, 5, 9, 0] },
            { duration: seconds, times: [0, 0.25, 0.38, 0.48, 0.8], ease: ["easeOut", ease.in, "easeOut", "easeInOut"] },
          ),
          animate(
            "[data-part=ball]",
            {
              x: [0, 0, 9, 9, 0, 0],
              y: [0, 0, 1, -8, 0, 0],
              scaleX: [1, 1, 1.4, 1, 0.8, 1],
              scaleY: [1, 1, 0.7, 1, 1.15, 1],
            },
            { duration: seconds, times: [0, 0.37, 0.5, 0.65, 0.88, 1], ease: ["linear", "easeOut", snap, "easeIn", "easeOut"] },
          ),
        ]),
    },
    // the paddle leans back out of the way and the ball bounces, high, lower, lowest, flattening each time
    bounce: {
      clip: false,
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=paddle]",
            { rotate: [0, -14, -14, 0], scale: [1, 0.92, 0.92, 1] },
            { duration: seconds, times: [0, 0.16, 0.78, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=ball]",
            {
              y: [0, 0, -9, 0, -6, 0, -3, 0, 0],
              scaleY: [1, 0.7, 1.1, 0.65, 1.05, 0.75, 1, 0.85, 1],
              scaleX: [1, 1.2, 0.95, 1.25, 1, 1.2, 1, 1.1, 1],
            },
            {
              duration: seconds,
              times: [0, 0.12, 0.28, 0.44, 0.56, 0.68, 0.77, 0.86, 1],
              ease: ["easeOut", "easeOut", "easeIn", "easeOut", "easeIn", "easeOut", "easeIn", "easeOut"],
            },
          ),
        ]),
    },
    // backhand to forehand: the paddle twirls about its handle, edge-on and round again, and the ball
    // hops into the gap each time it is edge-on
    flip: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=face]",
            // edge-on it jumps past zero width, where it would vanish for a frame
            { scaleX: [1, 0.15, -0.15, -1, -0.15, 0.15, 1] },
            {
              duration: seconds * 0.9,
              times: [0, 0.25, 0.251, 0.5, 0.75, 0.751, 1],
              ease: ["easeIn", snap, "easeOut", "easeIn", snap, "easeOut"],
            },
          ),
          animate(
            "[data-part=ball]",
            { y: [0, 0, -4.5, 0, 0, -4.5, 0, 0], scaleY: [1, 0.7, 1.08, 0.75, 0.75, 1.08, 0.75, 1] },
            {
              duration: seconds,
              times: [0, 0.08, 0.23, 0.38, 0.52, 0.67, 0.82, 1],
              ease: ["easeOut", "easeOut", "easeIn", "linear", "easeOut", "easeIn", "easeOut"],
            },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="paddle" style={pivot("0% 100%")}>
        {/* drawn upright about the blade's centre and tipped 45°, the handle down to the left */}
        <g transform="translate(14.5 9.5) rotate(45)">
          <g data-part="face" style={pivot("50% 50%")}>
            <path d="M-4.5 3.4h9" stroke={slot.accent} />
            {/* the blade is round, so it is a true arc, running into a straight handle */}
            <path d="M-2 6.71A7 7 0 1 1 2 6.71V15h-4Z" />
          </g>
        </g>
      </g>
      <circle data-part="ball" cx="19.5" cy="20" r="2" fill={slot.accent} stroke="none" style={pivot("50% 100%")} />
    </>
  ),
})
