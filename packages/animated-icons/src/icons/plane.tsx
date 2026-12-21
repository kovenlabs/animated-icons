"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    plane: "takeoff" | "bank" | "roll"
  }
}

/** 1 color: airliner and contrails. */
export const Plane = createAnimatedIcon({
  name: "plane",
  category: "transport",
  keywords: ["flight", "airplane", "travel", "airport", "trip", "aviation", "fly"],
  slots: { primary: "airliner + contrails" },
  defaultVariant: "takeoff",
  variants: {
    // climbs out the top of the frame, its contrails streaming behind, and comes back in from below
    takeoff: {
      clip: true,
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=plane]",
            { y: [0, -8, 8, 0], scale: [1, 1.08, 0.94, 1], opacity: [1, 0, 0, 1] },
            { duration: seconds, times: [0, 0.45, 0.55, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=trail]",
            { opacity: [0, 1, 0], y: [0, 3] },
            { duration: seconds * 0.4, delay: seconds * 0.08, ease: "easeOut" },
          ),
        ]),
    },
    // rolls into a left bank, then a right one, and levels its wings
    bank: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=plane]",
          { rotate: [0, -14, 10, -4, 0], scaleX: [1, 0.82, 0.88, 0.96, 1] },
          { duration: seconds, ease: "easeInOut" },
        ),
    },
    // a barrel roll: it climbs a little and turns a full circle on its length, wings sweeping through
    // edge-on, where only the line of its body and tail fin is left
    roll: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=plane]",
            { scaleX: [1, 0, -1, 0, 1, 0.88, 1] },
            {
              duration: seconds,
              times: [0, 0.22, 0.4, 0.58, 0.78, 0.89, 1],
              ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeInOut", "easeInOut"],
            },
          ),
          animate(
            "[data-part=edge]",
            { opacity: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0] },
            { duration: seconds, times: [0, 0.12, 0.18, 0.26, 0.32, 0.48, 0.54, 0.62, 0.68, 1], ease: "linear" },
          ),
          animate("[data-part=air]", { y: [0, -1, 0], scale: [1, 0.92, 1] }, { duration: seconds, times: [0, 0.4, 1], ease: ["easeOut", ease.inOut] }),
        ]),
    },
  },
  render: () => (
    <>
      {/* contrails from the wingtips, only while it flies */}
      <g data-part="trail" style={flash()}>
        <path d="M3 18v2" />
        <path d="M21 18v2" />
      </g>
      <g data-part="air" style={pivot("50% 50%")}>
        {/* the airliner seen edge-on, only while it rolls */}
        <path data-part="edge" d="M12 3v17" style={flash()} />
        {/* top view, all straight edges: pointed nose, swept wings, a small tailplane */}
        <path
          data-part="plane"
          d="M12 2l2 2.5V9l8 4v2l-8-2v5l2.5 2v1.5L12 20.5l-4.5 1V20l2.5-2v-5l-8 2v-2l8-4V4.5Z"
          style={pivot("50% 50%")}
        />
      </g>
    </>
  ),
})
