"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    columns: "resize" | "shift" | "split"
  }
}

/** 2 colors: frame (primary), column dividers (accent). */
export const Columns = createAnimatedIcon({
  name: "columns",
  category: "layout",
  keywords: ["columns", "split", "panes", "table", "layout", "grid", "three columns"],
  slots: { primary: "frame", accent: "column dividers" },
  defaultVariant: "resize",
  variants: {
    // the middle column widens as both dividers part, then settles back with a small give
    resize: {
      duration: 750,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=left]",
            { x: [0, -3, 0.5, 0] },
            { duration: seconds, times: [0, 0.4, 0.75, 1], ease: ["easeInOut", ease.out, "easeOut"] },
          ),
          animate(
            "[data-part=right]",
            { x: [0, 3, -0.5, 0] },
            { duration: seconds, times: [0, 0.4, 0.75, 1], ease: ["easeInOut", ease.out, "easeOut"] },
          ),
        ]),
    },
    // the columns rebalance in a wave: the left divider slides right and back, then the right one
    shift: {
      duration: 850,
      run: ({ animate, seconds }) =>
        Promise.all(
          ["left", "right"].map((part, i) =>
            animate(
              `[data-part=${part}]`,
              { x: [0, 3, 0] },
              { duration: seconds * 0.65, delay: seconds * 0.35 * i, ease: "easeInOut" },
            ),
          ),
        ),
    },
    // one wide pane is split again: the dividers retract, then the left one drops from the top and the right
    // one shoots up from the bottom, and the frame jolts as each hits home
    split: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...["left", "right"].map((part, i) =>
            animate(
              `[data-part=${part}]`,
              { scaleY: [1, 0, 0, 1, 1] },
              {
                duration: seconds,
                times: [0, 0.22, 0.34 + 0.18 * i, 0.56 + 0.18 * i, 1],
                ease: ["easeIn", "linear", ease.in, "linear"],
              },
            ),
          ),
          animate(
            "[data-part=board]",
            { y: [0, 0, 0.8, 0, -0.8, 0], scaleY: [1, 1, 0.94, 1, 0.94, 1] },
            { duration: seconds, times: [0, 0.55, 0.63, 0.72, 0.81, 1], ease: ["linear", "easeOut", "easeInOut", "easeOut", ease.overshoot] },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="board" style={pivot("50% 50%")}>
      <rect x="3" y="3" width="18" height="18" />
      <g stroke={slot.accent}>
        <path data-part="left" d="M9 4v16" style={pivot("50% 0%")} />
        <path data-part="right" d="M15 4v16" style={pivot("50% 100%")} />
      </g>
    </g>
  ),
})
