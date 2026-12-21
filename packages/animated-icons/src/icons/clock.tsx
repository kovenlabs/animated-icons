"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { blink, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    clock: "sweep" | "tick" | "alarm"
  }
}

/** 2 colors: face (primary), hands and alarm lines (accent). */
export const Clock = createAnimatedIcon({
  name: "clock",
  category: "time",
  keywords: ["time", "watch", "hour", "schedule", "pending", "history", "alarm"],
  slots: { primary: "face", accent: "hands + alarm lines" },
  defaultVariant: "sweep",
  variants: {
    // the minute hand sweeps one unhurried hour round the dial
    sweep: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        animate("[data-part=minute]", { rotate: [0, 360] }, { duration: seconds, ease: "easeInOut" }),
    },
    // the escapement: the hand clunks round a quarter at a time, overshooting each stop, and the whole
    // clock recoils the other way on every tick
    tick: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const quarter = { duration: seconds, times: [0, 0.16, 0.25, 0.41, 0.5, 0.66, 0.75, 0.91, 1] }
        return Promise.all([
          animate(
            "[data-part=minute]",
            { rotate: [0, 104, 90, 194, 180, 284, 270, 374, 360] },
            { ...quarter, ease: "easeInOut" },
          ),
          animate(
            "[data-part=clock]",
            { rotate: [0, -7, 0, -7, 0, -7, 0, -7, 0], scale: [1, 0.95, 1, 0.95, 1, 0.95, 1, 0.95, 1] },
            { ...quarter, ease: "easeInOut" },
          ),
        ])
      },
    },
    // the alarm goes off: the clock rattles in place while the alarm lines flash at its shoulders
    alarm: {
      duration: 700,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=clock]",
            { rotate: [0, -12, 12, -10, 8, -4, 0], x: [0, -0.5, 0.5, -0.5, 0.5, 0, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate("[data-part=ring]", blink, { duration: seconds * 0.8, delay: seconds * 0.1, ease: "easeOut" }),
        ]),
    },
  },
  render: () => (
    <>
      <g stroke={slot.accent}>
        <path data-part="ring" d="M1.5 3.5l2-2" style={flash("100% 100%")} />
        <path data-part="ring" d="M20.5 1.5l2 2" style={flash("0% 100%")} />
      </g>
      <g data-part="clock" style={pivot("50% 50%")}>
        {/* a clock face is round, so it gets a true circle */}
        <circle cx="12" cy="12" r="10" />
        <g stroke={slot.accent}>
          {/* the minute hand turns on its foot, the centre of the dial; the hour hand stays put */}
          <path data-part="minute" d="M12 12V7" style={pivot("50% 100%")} />
          <path d="M12 12h3.5" />
        </g>
      </g>
    </>
  ),
})
