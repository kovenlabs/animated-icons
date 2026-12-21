"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    brush: "paint" | "swish" | "dip"
  }
}

/**
 * A flat decorator's brush, bristles down (the slim artist's brush is `paintbrush`).
 * 3 colors: handle (primary), ferrule (secondary), bristles and the paint they lay down (accent).
 */
export const Brush = createAnimatedIcon({
  name: "brush",
  category: "design",
  keywords: ["paint", "paintbrush", "art", "draw", "style", "format painter", "decorate"],
  slots: { primary: "handle", secondary: "ferrule", accent: "bristles + paint" },
  defaultVariant: "paint",
  variants: {
    // pulled up the wall, the brush leaves a broad band of paint under its bristles, then drops back down
    // as the paint fades. The handle leaves by the top of the frame, so it clips
    paint: {
      duration: 1200,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=brush]",
            { y: [0, 0, -10, -10, 0] },
            { duration: seconds, times: [0, 0.1, 0.45, 0.58, 1], ease: ["linear", "easeInOut", "linear", ease.inOut] },
          ),
          // the bristles fan flat against the wall while they pull
          animate(
            "[data-part=bristles]",
            { scaleY: [1, 0.8, 0.8, 1.1, 1], scaleX: [1, 1.12, 1.12, 0.96, 1] },
            { duration: seconds, times: [0, 0.1, 0.45, 0.62, 1], ease: "easeInOut" },
          ),
          // grows from the floor with the brush, hidden until it has height
          animate(
            "[data-part=paint]",
            { scaleY: [0, 0, 1, 1, 1], opacity: [0, 1, 1, 1, 0] },
            { duration: seconds, times: [0, 0.1, 0.45, 0.62, 0.95], ease: ["linear", "easeInOut", "linear", "easeIn"] },
          ),
        ]),
    },
    // brushed from side to side: the handle leads and the bristles bend and drag behind it
    swish: {
      duration: 1000,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.22, 0.5, 0.78, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=brush]", { x: [0, -2, 2, -1, 0] }, timing),
          animate("[data-part=bristles]", { skewX: [0, -20, 20, -10, 0], scaleY: [1, 0.9, 0.9, 0.95, 1] }, timing),
        ])
      },
    },
    // dipped down into the pot, it comes up with its bristles loaded solid and shakes itself; the paint soaks in
    dip: {
      duration: 1300,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=brush]",
            { y: [0, -1, 13, 13, 0, 0] },
            { duration: seconds, times: [0, 0.1, 0.32, 0.4, 0.62, 1], ease: ["easeOut", ease.in, "linear", ease.out, "linear"] },
          ),
          animate(
            "[data-part=load]",
            { opacity: [0, 0, 1, 1, 0] },
            { duration: seconds, times: [0, 0.34, 0.35, 0.78, 1], ease: "linear" },
          ),
          animate(
            "[data-part=bristles]",
            { skewX: [0, 0, 14, -10, 5, 0] },
            { duration: seconds, times: [0, 0.58, 0.68, 0.78, 0.88, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* the band of paint it leaves on the wall: only exists in motion */}
      <rect
        data-part="paint"
        x="4"
        y="12"
        width="16"
        height="10"
        fill={slot.accent}
        fillOpacity={0.35}
        stroke="none"
        style={flash("50% 100%")}
      />
      <g data-part="brush">
        <path d="M9.5 8 10 2h4l.5 6" />
        {/* the bristles hang off the ferrule and bend about it, parted twice at the tips */}
        <g data-part="bristles" stroke={slot.accent} style={pivot("50% 0%")}>
          <rect data-part="load" x="5" y="13" width="14" height="8" fill={slot.accent} stroke="none" style={flash()} />
          <path d="M5 13v8h14v-8" />
          <path d="M10 17v4M14 17v4" />
        </g>
        <path d="M5 8h14v4H5Z" stroke={slot.secondary} />
      </g>
    </>
  ),
})
