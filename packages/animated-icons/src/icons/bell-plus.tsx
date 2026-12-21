"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot } from "../lib/motion"
import { badgeGlyph } from "../lib/parts"

declare module "../lib/types" {
  interface IconVariants {
    "bell-plus": "add" | "ratchet" | "toss"
  }
}

/** 2 colors: body (primary), plus and clapper (accent). */
export const BellPlus = createAnimatedIcon({
  name: "bell-plus",
  family: "bell",
  category: "communication",
  keywords: ["add alert", "subscribe", "new notification", "set reminder", "create alarm", "follow", "turn on"],
  slots: { primary: "body", accent: "plus + clapper" },
  defaultVariant: "add",
  variants: {
    // the plus twists in and strikes the bell, which swings away ringing, its clapper lagging behind
    add: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=plus]",
            { scale: [0, 1.2, 0.92, 1], rotate: [-180, 0, 0, 0] },
            { duration: seconds * 0.5, times: [0, 0.55, 0.8, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=body]",
            { rotate: [0, 10, -11, 7, -4, 0] },
            { duration: seconds * 0.76, delay: seconds * 0.24, ease: "easeInOut" },
          ),
          animate(
            "[data-part=clapper]",
            { x: [0, -2, 2, -1.2, 0] },
            { duration: seconds * 0.7, delay: seconds * 0.3, ease: "easeInOut" },
          ),
        ]),
    },
    // the plus winds round in four clicks, and the bell ticks to the other side with each one; the last
    // quarter is the plus's own pose
    ratchet: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=plus]",
            { rotate: [0, 90, 90, 180, 180, 270, 270, 360], scale: [1, 1.1, 1, 1.1, 1, 1.1, 1, 1] },
            { duration: seconds, times: [0, 0.16, 0.25, 0.41, 0.5, 0.66, 0.75, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=body]",
            { rotate: [0, -11, 9, -11, 0] },
            { duration: seconds, times: [0, 0.16, 0.41, 0.66, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=clapper]",
            { x: [0, 1.8, -1.8, 1.8, 0] },
            { duration: seconds, times: [0, 0.2, 0.45, 0.7, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the bell crouches and springs up, and the plus is tossed like a coin, turning over twice on its way down
    toss: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=bell]",
            { scaleY: [1, 0.78, 1.05, 0.88, 1.02, 1], scaleX: [1, 1.08, 0.94, 1.05, 0.99, 1] },
            { duration: seconds, times: [0, 0.18, 0.38, 0.62, 0.82, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=plus]",
            { scaleY: [1, 1, -1, 1, -1, 1, 1], y: [0, 1.5, -1, -1.5, -1, 1, 0] },
            { duration: seconds, times: [0, 0.18, 0.34, 0.48, 0.62, 0.78, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* the slimmed bell of `bell-dot`, set 2px further left so the wider plus stays clear of its crown */}
      <g data-part="bell" style={pivot("50% 100%")}>
        <g data-part="body" style={pivot("50% 0%")}>
          <path d="M9 2v3" />
          <path d="M6 5h6l1.5 10 1.5 3H3l1.5-3z" />
        </g>
        <path data-part="clapper" d="M7 21h4" stroke={slot.accent} />
      </g>
      <path data-part="plus" d={badgeGlyph.plus(19, 6)} stroke={slot.accent} style={pivot("50% 50%")} />
    </>
  ),
})
