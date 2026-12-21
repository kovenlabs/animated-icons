"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "graduation-cap": "toss" | "swing" | "cheer"
  }
}

/** 2 colors: board and cap (primary), cord and tassel (accent). */
export const GraduationCap = createAnimatedIcon({
  name: "graduation-cap",
  category: "education",
  keywords: ["education", "school", "student", "teacher", "diploma", "university", "course", "learning"],
  slots: { primary: "board + cap", accent: "cord + tassel" },
  defaultVariant: "toss",
  variants: {
    // thrown up on graduation day: a crouch, a full turn in the air (smaller as it climbs away from you),
    // and a squashed landing with the tassel whipping round after it
    toss: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cap]",
            { scaleY: [1, 0.85, 1, 1, 0.85, 1] },
            { duration: seconds, times: [0, 0.14, 0.24, 0.72, 0.82, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=flight]",
            { y: [0, 0, -4, 0, 0], scale: [1, 1, 0.72, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.44, 0.74, 1], ease: ["linear", "easeOut", "easeIn", "linear"] },
          ),
          animate(
            "[data-part=flight]",
            { rotate: [0, 0, 360, 360] },
            { duration: seconds, times: [0, 0.14, 0.74, 1], ease: ["linear", "easeInOut", "linear"] },
          ),
          animate(
            "[data-part=tassel]",
            { rotate: [0, 0, 35, 20, -22, 10, 0] },
            { duration: seconds, times: [0, 0.14, 0.35, 0.7, 0.82, 0.92, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the cap rocks on the head and the tassel swings the other way
    swing: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cap]",
            { rotate: [0, -5, 4, -2, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=tassel]",
            { rotate: [0, 12, -10, 6, -3, 0] },
            { duration: seconds, delay: seconds * 0.06, ease: "easeInOut" },
          ),
        ]),
    },
    // the cap swells with pride and settles, the tassel flicking in as it does
    cheer: {
      duration: 700,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cap]",
            { scale: [1, 1.06, 0.98, 1] },
            { duration: seconds, times: [0, 0.35, 0.7, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=tassel]",
            { rotate: [0, 12, -6, 0] },
            { duration: seconds, delay: seconds * 0.1, ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="flight" style={pivot("50% 50%")}>
      <g data-part="cap" style={pivot("50% 100%")}>
        {/* the board is a diamond seen from the front, x 3..21: its acute side corners stay inside the frame
            even mitered, and its apex sits low; the cap hangs from its lower edges in a V */}
        <path d="M12 4l9 4.5-9 4.5-9-4.5z" />
        <path d="M7 10.5V16l5 3 5-3v-5.5" />
        {/* the cord runs from the button to the corner, the tassel hangs from there */}
        <path d="M12 8.5h9" stroke={slot.accent} />
        <path data-part="tassel" d="M21 8.5v7" stroke={slot.accent} style={pivot("50% 0%")} />
      </g>
    </g>
  ),
})
