"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    tree: "sway" | "grow" | "shed"
  }
}

/** A leafy crown in lobes: a narrow top, two shoulders and a wide belly. The conifer is `tree-pine`. */
const CROWN = "M10 2h4l3 2 .5 3.5L20 10v4l-3 2.5H7L4 14v-4l2.5-2.5L7 4z"

/** Leaves that come loose from under the crown: top-left corners of 2px squares, and how far each drifts sideways. */
const LEAVES = [
  { x: 6, y: 17, drift: -2 },
  { x: 16, y: 17, drift: 2 },
  { x: 7.5, y: 17, drift: 1 },
]

/** 1 color: tree. */
export const Tree = createAnimatedIcon({
  name: "tree",
  category: "nature",
  keywords: ["forest", "nature", "oak", "deciduous", "park", "outdoors", "wood", "plant"],
  slots: { primary: "tree" },
  defaultVariant: "sway",
  variants: {
    // the crown bends in the wind over a still trunk, its top travelling furthest
    sway: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        animate("[data-part=crown]", { skewX: [0, -12, 9, -5, 0] }, { duration: seconds, ease: "easeInOut" }),
    },
    // the tree sinks into the ground and springs back up to its full height
    grow: {
      duration: 800,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=tree]",
          { scaleY: [1, 0.7, 1.06, 1], scaleX: [1, 0.9, 1.02, 1] },
          { duration: seconds, times: [0, 0.3, 0.7, 1], ease: ["easeIn", ease.out, "easeInOut"] },
        ),
    },
    // the crown is shaken hard and leaves come loose, tumbling to the ground on either side of the trunk
    shed: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=crown]",
            { rotate: [0, -7, 7, -6, 5, -2, 0], scaleY: [1, 0.94, 1, 0.94, 1, 0.98, 1] },
            { duration: seconds * 0.6, ease: "easeInOut" },
          ),
          ...LEAVES.map(({ drift }, i) =>
            animate(
              `[data-part=leaf-${i}]`,
              { opacity: [0, 1, 1, 1, 0], y: [0, 1, 2, 3.5, 4], x: [0, drift, 0, drift, drift], rotate: [0, 60, 120, 200, 200] },
              { duration: seconds * 0.55, delay: seconds * (0.15 + i * 0.14), times: [0, 0.2, 0.45, 0.8, 1], ease: "easeInOut" },
            ),
          ),
        ]),
    },
  },
  render: () => (
    <>
      {LEAVES.map(({ x, y }, i) => (
        <rect key={x} data-part={`leaf-${i}`} x={x} y={y} width="2" height="2" fill={slot.primary} stroke="none" style={flash()} />
      ))}
      <g data-part="tree" style={pivot("50% 100%")}>
        <path data-part="crown" d={CROWN} style={pivot("50% 100%")} />
        {/* the trunk runs up into the crown and forks */}
        <path d="M12 22V9M12 13l3-3" />
      </g>
    </>
  ),
})
