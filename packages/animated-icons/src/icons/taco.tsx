"use client"

import type { Easing } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    taco: "fill" | "crunch" | "tip"
  }
}

/** Crumbs of shell that fly off a bite. */
const CRUMBS = [
  { x: 4, y: 14, to: { x: [0, -2, -3], y: [0, -3, 3] } },
  { x: 20, y: 14, to: { x: [0, 2, 3], y: [0, -3, 3] } },
  { x: 8, y: 9, to: { x: [0, -2, -4], y: [0, -5, -3] } },
  { x: 16, y: 9, to: { x: [0, 2, 4], y: [0, -5, -3] } },
]

/** 2 colors: shell (primary), filling and crumbs (accent). */
export const Taco = createAnimatedIcon({
  name: "taco",
  category: "food",
  keywords: ["mexican", "tortilla", "tex-mex", "shell", "lunch", "street food", "burrito", "food"],
  slots: { primary: "shell", accent: "filling" },
  defaultVariant: "fill",
  variants: {
    // emptied, then filled again: the lettuce is laid in from one end to the other and fluffs up, the shell
    // sagging under it
    fill: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          // hidden while too short to read, so its square caps never dot the shell
          animate(
            "[data-part=filling]",
            { opacity: [1, 0, 0, 1, 1], pathLength: [1, 1, 0, 0.05, 1] },
            { duration: seconds, times: [0, 0.14, 0.2, 0.23, 0.64], ease: ["easeOut", snap, "linear", "easeInOut"] },
          ),
          animate(
            "[data-part=lift]",
            { scale: [1, 0.92, 0.92, 1.1, 0.97, 1] },
            { duration: seconds, times: [0, 0.14, 0.5, 0.72, 0.86, 1], ease: ["easeOut", "linear", ease.out, "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=shell]",
            { scaleY: [1, 1.06, 1, 0.88, 1.03, 1], scaleX: [1, 0.96, 1, 1.06, 0.99, 1] },
            { duration: seconds, times: [0, 0.16, 0.3, 0.64, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // CRUNCH: the shell is bitten together, the filling jumps out of the top and crumbs fly, then it eases open
    crunch: {
      duration: 1000,
      clip: false,
      run: ({ animate, seconds }) => {
        const beat = {
          duration: seconds,
          times: [0, 0.2, 0.32, 0.5, 0.74, 1],
          ease: ["easeOut", ease.in, "linear", "easeInOut", "easeInOut"] as Easing[],
        }
        return Promise.all([
          animate(
            "[data-part=shell]",
            { scaleX: [1, 1.05, 0.72, 0.76, 1.04, 1], scaleY: [1, 0.96, 1.05, 1.03, 0.97, 1] },
            beat,
          ),
          animate(
            "[data-part=lift]",
            { scaleX: [1, 1.04, 0.8, 0.82, 1.03, 1], scaleY: [1, 0.96, 1.22, 1.16, 0.97, 1] },
            beat,
          ),
          ...CRUMBS.map(({ to }, i) =>
            animate(
              `[data-part=crumb]:nth-of-type(${i + 1})`,
              { ...to, opacity: [0, 1, 0], rotate: [0, 100, 220] },
              { duration: seconds * 0.5, delay: seconds * 0.3, ease: "easeOut" },
            ),
          ),
        ])
      },
    },
    // tips up onto one corner, thumps down, tips onto the other, and rattles to rest; the filling swings behind
    tip: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=on-right]",
            { rotate: [0, 15, 0, 0, 5, 0] },
            { duration: seconds, times: [0, 0.2, 0.36, 0.68, 0.76, 0.84], ease: ["easeOut", "easeIn", "linear", "easeOut", "easeIn"] },
          ),
          animate(
            "[data-part=on-left]",
            { rotate: [0, 0, -12, 0, 0] },
            { duration: seconds, times: [0, 0.36, 0.52, 0.68, 1], ease: ["linear", "easeOut", "easeIn", "linear"] },
          ),
          animate(
            "[data-part=lift]",
            { rotate: [0, -7, 5, 6, -5, 2, 0] },
            { duration: seconds, times: [0, 0.2, 0.38, 0.52, 0.7, 0.86, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* one group per corner the taco tips over */}
      <g data-part="on-right" style={pivot("95% 100%")}>
        <g data-part="on-left" style={pivot("5% 100%")}>
          {/* a ruffle of lettuce standing 2 clear of the shell; it fans from the middle of the shell's base */}
          <g data-part="lift" style={pivot("50% 154%")}>
            <path
              data-part="filling"
              d="M2 13l1.5-3 2.5.5L7 7l3 1 2-3 2 3 3-1 1 3.5 2.5-.5L22 13"
              stroke={slot.accent}
            />
          </g>
          {/* the folded tortilla is a true half circle */}
          <path data-part="shell" d="M3 20a9 9 0 0 1 18 0Z" style={pivot("50% 100%")} />
        </g>
      </g>
      <g fill={slot.primary} stroke="none">
        {CRUMBS.map(({ x, y }) => (
          <rect key={x} data-part="crumb" x={x - 1} y={y - 1} width="2" height="2" style={flash()} />
        ))}
      </g>
    </>
  ),
})
