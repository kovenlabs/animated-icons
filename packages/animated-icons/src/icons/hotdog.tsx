"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    hotdog: "mustard" | "launch" | "roll"
  }
}

/** 2 colors: bun and sausage (primary), mustard (accent). */
export const Hotdog = createAnimatedIcon({
  name: "hotdog",
  category: "food",
  keywords: ["hot dog", "sausage", "frankfurter", "wiener", "mustard", "fast food", "bun", "street food"],
  slots: { primary: "bun + sausage", accent: "mustard" },
  defaultVariant: "mustard",
  variants: {
    // the mustard is squirted on in one long wiggle, end to end, while the bun squeezes the sausage snug
    mustard: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          // hidden while too short to read, so no dot shows before the squirt starts
          animate(
            "[data-part=mustard]",
            { opacity: [1, 0, 0, 1, 1], pathLength: [1, 1, 0, 0.05, 1] },
            { duration: seconds, times: [0, 0.14, 0.2, 0.24, 0.76], ease: ["easeOut", snap, "linear", "easeInOut"] },
          ),
          animate(
            "[data-part=hotdog]",
            { scaleY: [1, 1.08, 1, 1, 0.86, 1.06, 1] },
            { duration: seconds, times: [0, 0.12, 0.24, 0.7, 0.8, 0.9, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // squeezed too hard: the sausage shoots out of the bun's far end and a moment later slides back in from the
    // other one, stopping with a jolt
    launch: {
      duration: 1300,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=sausage]",
            { x: [0, -1.5, 34, -34, 1, 0] },
            { duration: seconds, times: [0, 0.18, 0.42, 0.421, 0.8, 1], ease: ["easeInOut", ease.in, snap, ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=bun-a]",
            { y: [0, 0.8, 2, 2, -1, 0] },
            { duration: seconds, times: [0, 0.18, 0.4, 0.46, 0.66, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=bun-b]",
            { y: [0, -0.8, -2, -2, 1, 0] },
            { duration: seconds, times: [0, 0.18, 0.4, 0.46, 0.66, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // rolled on the grill: the mustard slides over the sausage's edge, goes round underneath and comes up
    // again on the other side
    roll: {
      duration: 1300,
      run: ({ animate, seconds }) => {
        const timing = {
          duration: seconds,
          times: [0, 0.2, 0.25, 0.26, 0.45, 0.65, 0.7, 0.71, 1],
          ease: ["easeIn", "linear", snap, "linear", "linear", "linear", snap, "easeOut"] as Easing[],
        }
        return Promise.all([
          animate(
            "[data-part=mustard]",
            {
              y: [0, 2.2, 2.6, -2.6, 0, 2.2, 2.6, -2.6, 0],
              scaleY: [1, 0.4, 0, 0, 1, 0.4, 0, 0, 1],
              opacity: [1, 0.8, 0, 0, 1, 0.8, 0, 0, 1],
            },
            timing,
          ),
          animate("[data-part=sausage]", { y: [0, 0.7, -0.7, 0.7, -0.7, 0.5, 0] }, { duration: seconds, ease: "easeInOut" }),
          animate("[data-part=bun-a]", { y: [0, -0.7, 0, -0.7, 0, -0.4, 0] }, { duration: seconds, ease: "easeInOut" }),
          animate("[data-part=bun-b]", { y: [0, 0.7, 0, 0.7, 0, 0.4, 0] }, { duration: seconds, ease: "easeInOut" }),
        ])
      },
    },
  },
  render: () => (
    // drawn lying flat, turned 45°, so every move runs along or across the sausage
    <g transform="rotate(-45 12 12)">
      <g data-part="hotdog" style={pivot("50% 50%")}>
        <path data-part="bun-a" d="M3.5 8V6L6 4h12l2.5 2v2" style={pivot("50% 100%")} />
        <path data-part="bun-b" d="M3.5 16v2L6 20h12l2.5-2v-2" style={pivot("50% 0%")} />
        <g data-part="sausage" style={pivot("50% 50%")}>
          <path d="M2 8h20l2 2v4l-2 2H2l-2-2v-4Z" />
          <path data-part="mustard" d="M4 13l2.7-2 2.7 2 2.6-2 2.6 2 2.7-2 2.7 2" stroke={slot.accent} style={pivot("50% 50%")} />
        </g>
      </g>
    </g>
  ),
})
