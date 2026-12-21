"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "door-open": "swing" | "knock" | "build"
  }
}

/** 2 colors: frame + floor (primary), door leaf + knob (accent). */
export const DoorOpen = createAnimatedIcon({
  name: "door-open",
  category: "home",
  keywords: ["entrance", "exit", "enter", "room", "doorway", "welcome", "leave", "access"],
  slots: { primary: "frame + floor", accent: "door leaf + knob" },
  defaultVariant: "swing",
  variants: {
    // the leaf swings wide open on its hinge until it is almost edge-on, holds, and swings back ajar,
    // overshooting a little; even then it stops short of the far jamb
    swing: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=leaf]",
          { scaleX: [1, 0.25, 0.25, 1.12, 0.94, 1] },
          { duration: seconds, times: [0, 0.32, 0.48, 0.74, 0.88, 1], ease: "easeInOut" },
        ),
    },
    // two quick raps from the other side: the leaf jolts on its hinge twice, the second lighter, and the
    // knob jumps with each one, while the doorway stays still
    knock: {
      duration: 700,
      run: ({ animate, seconds }) => {
        const options = { duration: seconds, times: [0, 0.1, 0.32, 0.45, 0.7, 1], ease: "easeOut" as const }
        return Promise.all([
          animate("[data-part=leaf]", { scaleX: [1, 0.74, 1.05, 0.8, 1.03, 1] }, options),
          animate("[data-part=knob]", { scale: [1, 1.7, 1, 1.5, 1, 1] }, options),
        ])
      },
    },
    // the doorway draws itself up from the floor, over and down again, then the leaf is hung: it swings out
    // from the jamb and the knob pops on
    build: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=leaf]",
            { scaleX: [1, 0, 0, 1.12, 0.95, 1] },
            { duration: seconds, times: [0, 0.18, 0.58, 0.8, 0.91, 1], ease: ["easeIn", "linear", "easeOut", "easeInOut", "easeInOut"] },
          ),
          // hidden until it has length: a square cap paints a dot at pathLength 0
          animate("[data-part=doorway]", { opacity: [1, 1, 0, 0, 1, 1] }, { duration: seconds, times: [0, 0.1, 0.18, 0.2, 0.21, 1] }),
          animate(
            "[data-part=doorway]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.19, 0.2, 0.6, 1], ease: ["linear", "linear", "easeInOut", "linear"] },
          ),
          animate(
            "[data-part=knob]",
            { scale: [1, 0, 0, 1.8, 1] },
            { duration: seconds, times: [0, 0.15, 0.72, 0.86, 1], ease: ["easeIn", "linear", "easeOut", ease.overshoot] },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* the doorway: two jambs and a lintel, standing on the floor that runs out either side */}
      <path data-part="doorway" d="M2 21h4V3h12v18h4" />
      {/* the open leaf, hinged on the left jamb and swung towards you, seen in perspective */}
      <g data-part="leaf" style={pivot("0% 50%")}>
        <path d="M6 3l8 2.5v13L6 21z" stroke={slot.accent} />
        <rect data-part="knob" x="9" y="11" width="2" height="2" fill={slot.accent} stroke="none" style={pivot("50% 50%")} />
      </g>
    </>
  ),
})
