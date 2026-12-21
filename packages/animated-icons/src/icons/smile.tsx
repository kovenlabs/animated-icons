"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    smile: "wink" | "grin" | "spin"
  }
}

/** 1 color: face, eyes and mouth (primary). */
export const Smile = createAnimatedIcon({
  name: "smile",
  category: "social",
  keywords: ["happy", "emoji", "face", "emotion", "reaction", "feedback", "satisfied"],
  slots: { primary: "face + eyes + mouth" },
  defaultVariant: "wink",
  variants: {
    // the head tips and the right eye scrunches shut as the mouth pulls up to that side, then it opens again
    wink: {
      duration: 800,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.3, 0.65, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=face]", { rotate: [0, -14, -14, 0] }, timing),
          animate("[data-eye=right]", { scaleY: [1, 0.1, 0.1, 1] }, timing),
          animate("[data-part=mouth]", { x: [0, 1, 1, 0], skewY: [0, -8, -8, 0], scaleX: [1, 1.1, 1.1, 1] }, timing),
          animate("[data-part=lid]", { opacity: [0, 1, 1, 0] }, { ...timing, ease: "linear" as const }),
        ])
      },
    },
    // the smile widens into a grin and the eyes squint with it
    grin: {
      duration: 750,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.35, 0.65, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=mouth]", { scale: [1, 1.25, 1.25, 1] }, timing),
          animate("[data-part=eye]", { scaleY: [1, 0.5, 0.5, 1], y: [0, -0.5, -0.5, 0] }, timing),
        ])
      },
    },
    // spins round like a ball: the features slide off one side, narrowing as they go, pass behind, and come
    // round from the other
    spin: {
      clip: false, // the features stay inside the ring
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=features]",
            { x: [0, 6.5, -6.5, 0], scaleX: [1, 0.15, 0.15, 1] },
            { duration: seconds, times: [0, 0.4, 0.5, 1], ease: ["easeIn", snap, "easeOut"] },
          ),
          animate(
            "[data-part=features]",
            { opacity: [1, 1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.32, 0.4, 0.5, 0.58, 1], ease: "linear" },
          ),
          animate(
            "[data-part=face]",
            { scaleX: [1, 0.93, 0.93, 1.03, 1], scaleY: [1, 1.03, 1.03, 0.97, 1] },
            { duration: seconds, times: [0, 0.35, 0.6, 0.85, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="face" style={pivot("50% 50%")}>
      {/* a face is round, so it gets a true circle */}
      <circle cx="12" cy="12" r="10" />
      <g data-part="features" style={pivot("50% 50%")}>
        <g fill={slot.primary} stroke="none">
          <rect data-part="eye" data-eye="left" x="8" y="7.5" width="2" height="3" style={pivot("50% 50%")} />
          <rect data-part="eye" data-eye="right" x="14" y="7.5" width="2" height="3" style={pivot("50% 50%")} />
        </g>
        {/* the closed eye of a wink, only there in motion */}
        <path data-part="lid" d="M13 10l1.5-1.5L16 10" style={flash()} />
        {/* a faceted smile: two raked sides and a flat lip */}
        <path data-part="mouth" d="M8 14l2 2.5h4l2-2.5" style={pivot("50% 0%")} />
      </g>
    </g>
  ),
})
