"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    frog: "croak" | "leap" | "gulp"
  }
}

/** One broad outline: two eye bumps on top, a dip between them, and a wide jaw. */
const HEAD = "M4 10V6l2-2h2l2 3h4l2-3h2l2 2v4l2 4v3l-4 4H6l-4-4v-3z"

/** 2 colors: head (primary), eyes and mouth (accent). */
export const Frog = createAnimatedIcon({
  name: "frog",
  category: "animals",
  keywords: ["toad", "amphibian", "ribbit", "pond", "croak", "animal", "leap", "tadpole"],
  slots: { primary: "head", accent: "eyes + mouth" },
  defaultVariant: "croak",
  variants: {
    // two croaks: it draws in tall and thin, then its throat swells out wide, the grin stretching with it
    croak: {
      duration: 1300,
      run: ({ animate, seconds }) => {
        const croak = { duration: seconds, times: [0, 0.14, 0.3, 0.46, 0.6, 0.78, 1] }
        const swell = [...Array(2)].flatMap(() => ["easeInOut", ease.out, "easeInOut"] as const)
        return Promise.all([
          animate(
            "[data-part=frog]",
            { scaleX: [1, 0.9, 1.1, 0.92, 1.1, 0.98, 1], scaleY: [1, 1.06, 0.82, 1.05, 0.82, 1.02, 1] },
            { ...croak, ease: swell },
          ),
          animate(
            "[data-part=mouth]",
            { scaleX: [1, 0.6, 1.25, 0.6, 1.25, 0.95, 1], scaleY: [1, 0.5, 1.6, 0.5, 1.6, 1, 1] },
            { ...croak, ease: swell },
          ),
          animate("[data-part=eye]", { scaleY: [1, 1, 0.3, 1, 0.3, 1, 1] }, { ...croak, ease: "easeInOut" }),
        ])
      },
    },
    // it sinks into a deep crouch, springs clean out of the top of the frame, and drops back with a splat
    leap: {
      duration: 1300,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=frog]",
            {
              y: [0, 0, -26, -26, 0, 0, 0],
              scaleY: [1, 0.68, 1.25, 1.2, 1.15, 0.72, 1],
              scaleX: [1, 1.1, 0.84, 0.86, 0.9, 1.1, 1],
            },
            {
              duration: seconds,
              times: [0, 0.26, 0.45, 0.5, 0.68, 0.8, 1],
              ease: ["easeInOut", "easeOut", "linear", "easeIn", "easeOut", ease.overshoot],
            },
          ),
          animate(
            "[data-part=eye]",
            { y: [0, 1, -1, -1, -1, 1, 0] },
            { duration: seconds, times: [0, 0.2, 0.36, 0.5, 0.7, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // it eyes a fly to the left, then to the right, snaps, and swallows the way frogs do: by pulling its
    // eyes down into its head, twice
    gulp: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=eyes]",
            { x: [0, -1, -1, 1, 1, 0, 0] },
            { duration: seconds, times: [0, 0.1, 0.22, 0.32, 0.42, 0.5, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=eye]",
            { y: [0, 0, 3, 3, 0, 3, 0], scaleY: [1, 1, 0.3, 0.3, 1, 0.3, 1] },
            { duration: seconds, times: [0, 0.5, 0.6, 0.66, 0.76, 0.86, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=mouth]",
            { scaleX: [1, 1, 0.35, 1.2, 0.9, 1.15, 1], y: [0, 0, 1, -0.5, 0.5, 0, 0] },
            { duration: seconds, times: [0, 0.42, 0.5, 0.6, 0.76, 0.86, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=frog]",
            { scaleY: [1, 1, 1.08, 0.88, 1.02, 0.92, 1], scaleX: [1, 1, 0.95, 1.05, 0.99, 1.04, 1] },
            { duration: seconds, times: [0, 0.42, 0.5, 0.62, 0.76, 0.86, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="frog" style={pivot("50% 100%")}>
      <path d={HEAD} />
      <g data-part="eyes" fill={slot.accent} stroke="none">
        <rect data-part="eye" x="6" y="7" width="2" height="2" style={pivot("50% 50%")} />
        <rect data-part="eye" x="16" y="7" width="2" height="2" style={pivot("50% 50%")} />
      </g>
      <path data-part="mouth" d="M7 15l3 2h4l3-2" stroke={slot.accent} style={pivot("50% 50%")} />
    </g>
  ),
})
