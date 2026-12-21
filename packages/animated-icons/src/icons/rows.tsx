"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    rows: "resize" | "shift" | "split"
  }
}

/** 2 colors: frame (primary), row dividers (accent). */
export const Rows = createAnimatedIcon({
  name: "rows",
  category: "layout",
  keywords: ["split", "panes", "table", "layout", "stack", "horizontal", "list view", "three rows"],
  slots: { primary: "frame", accent: "row dividers" },
  defaultVariant: "resize",
  variants: {
    // the middle row grows taller as both dividers part, then settles back with a small give
    resize: {
      duration: 750,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=top]",
            { y: [0, -3, 0.5, 0] },
            { duration: seconds, times: [0, 0.4, 0.75, 1], ease: ["easeInOut", ease.out, "easeOut"] },
          ),
          animate(
            "[data-part=bottom]",
            { y: [0, 3, -0.5, 0] },
            { duration: seconds, times: [0, 0.4, 0.75, 1], ease: ["easeInOut", ease.out, "easeOut"] },
          ),
        ]),
    },
    // the rows rebalance in a wave: the top divider slides down and back, then the bottom one
    shift: {
      duration: 850,
      run: ({ animate, seconds }) =>
        Promise.all(
          ["top", "bottom"].map((part, i) =>
            animate(
              `[data-part=${part}]`,
              { y: [0, 3, 0] },
              { duration: seconds * 0.65, delay: seconds * 0.35 * i, ease: "easeInOut" },
            ),
          ),
        ),
    },
    // one tall pane is split again: the dividers retract, then the top one shoots in from the left and the bottom
    // one from the right, and the frame jolts as each hits home
    split: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...["top", "bottom"].map((part, i) =>
            animate(
              `[data-part=${part}]`,
              { scaleX: [1, 0, 0, 1, 1] },
              {
                duration: seconds,
                times: [0, 0.22, 0.34 + 0.18 * i, 0.56 + 0.18 * i, 1],
                ease: ["easeIn", "linear", ease.in, "linear"],
              },
            ),
          ),
          animate(
            "[data-part=board]",
            { x: [0, 0, 0.8, 0, -0.8, 0], scaleX: [1, 1, 0.94, 1, 0.94, 1] },
            {
              duration: seconds,
              times: [0, 0.55, 0.63, 0.72, 0.81, 1],
              ease: ["linear", "easeOut", "easeInOut", "easeOut", ease.overshoot],
            },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="board" style={pivot("50% 50%")}>
      <rect x="3" y="3" width="18" height="18" />
      <g stroke={slot.accent}>
        <path data-part="top" d="M4 9h16" style={pivot("0% 50%")} />
        <path data-part="bottom" d="M4 15h16" style={pivot("100% 50%")} />
      </g>
    </g>
  ),
})
