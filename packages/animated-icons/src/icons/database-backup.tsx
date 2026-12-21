"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "database-backup": "restore" | "rewind" | "stamp"
  }
}

/** 2 colors: drum (primary), restore arrow (accent). */
export const DatabaseBackup = createAnimatedIcon({
  name: "database-backup",
  family: "database",
  category: "development",
  keywords: ["restore", "snapshot", "recovery", "rollback", "disaster recovery", "archive", "copy data", "replica"],
  slots: { primary: "drum", accent: "restore arrow" },
  defaultVariant: "restore",
  variants: {
    // the arrow winds up and whirls a full turn back in time, and the drum jumps as the data lands
    restore: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=arrow]",
            { rotate: [0, 24, -360] },
            { duration: seconds * 0.75, times: [0, 0.22, 1], ease: ["easeOut", ease.inOut] },
          ),
          // drawn in while it turns, so its point clears the drum
          animate(
            "[data-part=arrow]",
            { scale: [1, 0.78, 0.78, 1.08, 1] },
            { duration: seconds, times: [0, 0.18, 0.58, 0.78, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=drum]",
            { scaleY: [1, 1, 0.84, 1.03, 1] },
            { duration: seconds, times: [0, 0.5, 0.66, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // time runs back: the arrow redraws itself round to its point, and the drum's middle ring refills with it
    // (each hidden while it is too short to read)
    rewind: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=loop]",
            { pathLength: [0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.08, 0.6, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=loop]",
            { opacity: [0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.1, 0.14, 1], ease: "linear" },
          ),
          animate(
            "[data-part=head]",
            { scale: [0, 0, 1.4, 1, 1], opacity: [0, 0, 1, 1, 1] },
            { duration: seconds, times: [0, 0.54, 0.7, 0.86, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=ring]",
            { pathLength: [0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.3, 0.7, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=ring]",
            { opacity: [0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.32, 0.36, 1], ease: "linear" },
          ),
        ]),
    },
    // the drum is pressed flat like a stamp and springs up tall, tossing the arrow over like a coin
    stamp: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=drum]",
            { scaleY: [1, 0.68, 0.68, 1.05, 0.96, 1], scaleX: [1, 1.02, 1.02, 0.97, 1, 1] },
            { duration: seconds, times: [0, 0.24, 0.34, 0.52, 0.7, 0.86], ease: ["easeInOut", "linear", "easeOut", "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=arrow]",
            { scaleX: [1, 1, 0, -1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.34, 0.46, 0.58, 0.7, 0.84, 1], ease: ["linear", "easeIn", "easeOut", "easeIn", "easeOut", "linear"] },
          ),
          animate(
            "[data-part=arrow]",
            { y: [0, 1, 1, -2, 0, 0], scaleY: [1, 0.8, 0.8, 1, 0.9, 1] },
            { duration: seconds, times: [0, 0.24, 0.34, 0.6, 0.86, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* the drum of `database-zap`: round, so its rims are true ellipses and elliptical arcs; the arrow
          takes its lower right, so the walls stop short of it */}
      <g data-part="drum" style={pivot("50% 100%")}>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v13A9 3 0 0 0 9 20.83" />
        <path d="M21 5v2" />
        <path data-part="ring" d="M3 12A9 3 0 0 0 9 14.83" />
      </g>
      {/* three quarters of a true circle about (17, 17), and a solid head: too small for an open one. The
          arrow's box runs y 9.5..21, so its pivot is the circle's centre */}
      <g data-part="arrow" stroke={slot.accent} style={pivot("50% 65.22%")}>
        <path data-part="loop" d="M13 17A4 4 0 1 0 17 13" />
        <path data-part="head" d="M17.5 9.5v7L13 13Z" fill={slot.accent} stroke="none" style={pivot("100% 50%")} />
      </g>
    </>
  ),
})
