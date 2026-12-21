"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    fox: "sly" | "pounce" | "sniff"
  }
}

/** One sharp outline: tall ears, a low brow, and cheeks that flare into tufts before they run down to the muzzle. */
const HEAD = "M4 11V2l5 5h6l5-5v9l2 2-10 9L2 13z"

/** The pale bib of the face, filling both cheeks down to the nose. */
const CHEEKS = "M2 13l7 1 3 4 3-4 7-1-10 9z"

/** 2 colors: head, eyes and nose (primary), cheeks (accent). */
export const Fox = createAnimatedIcon({
  name: "fox",
  category: "animals",
  keywords: ["vixen", "wildlife", "sly", "clever", "forest", "firefox", "metamask", "animal"],
  slots: { primary: "head + eyes + nose", accent: "cheeks" },
  defaultVariant: "sly",
  variants: {
    // the sly look: it cocks its head, narrows its eyes to slits and slides them to one side, then the
    // other, and straightens up with a blink
    sly: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const look = { duration: seconds, times: [0, 0.2, 0.42, 0.6, 0.8, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=fox]", { rotate: [0, -11, -11, 11, 11, 0], scaleX: [1, 0.94, 0.94, 0.94, 0.94, 1] }, look),
          animate("[data-part=eyes]", { x: [0, -2, -2, 2, 2, 0] }, look),
          animate("[data-part=eye]", { scaleY: [1, 0.45, 0.45, 0.45, 0.45, 1], scaleX: [1, 1.35, 1.35, 1.35, 1.35, 1] }, look),
        ])
      },
    },
    // mousing: it crouches, leaps up, and dives nose first out through the snow at the bottom, then pops
    // up again and shakes its head
    pounce: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=fox]",
            {
              y: [0, 2, -5, 26, 26, 0, 0],
              scaleY: [1, 0.86, 1.1, 1.15, 1.1, 1, 1],
              scaleX: [1, 1.05, 0.94, 0.86, 0.9, 1, 1],
            },
            {
              duration: seconds,
              times: [0, 0.14, 0.3, 0.48, 0.56, 0.74, 1],
              ease: ["easeInOut", "easeOut", "easeIn", "linear", ease.out, "linear"],
            },
          ),
          animate(
            "[data-part=fox]",
            { rotate: [0, 0, 9, -9, 6, 0] },
            { duration: seconds, times: [0, 0.68, 0.76, 0.85, 0.93, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // it catches a scent: the muzzle twitches up in quick sniffs while the face lifts, then it leans in close
    sniff: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=fox]",
            {
              scaleY: [1, 0.93, 0.99, 0.93, 0.99, 0.93, 1.05, 1.05, 1],
              scaleX: [1, 1.02, 1, 1.02, 1, 1.02, 1.08, 1.08, 1],
            },
            {
              duration: seconds,
              times: [0, 0.09, 0.18, 0.27, 0.36, 0.45, 0.64, 0.78, 1],
              ease: "easeInOut",
            },
          ),
          animate(
            "[data-part=nose]",
            { scale: [1, 1.3, 1, 1.3, 1, 1.3, 1, 1] },
            { duration: seconds, times: [0, 0.09, 0.18, 0.27, 0.36, 0.45, 0.6, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=eyes]",
            { y: [0, -1, -1, 0.5, 0.5, 0] },
            { duration: seconds, times: [0, 0.12, 0.45, 0.64, 0.78, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=eye]",
            { scaleY: [1, 0.35, 0.35, 1.2, 1.2, 1] },
            { duration: seconds, times: [0, 0.12, 0.45, 0.64, 0.78, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="fox" style={pivot("50% 0%")}>
      {/* the outline draws over the cheeks' outer edges */}
      <path d={CHEEKS} fill={slot.accent} stroke="none" />
      <path d={HEAD} />
      <path data-part="nose" d="M9.5 18.5h5l-2.5 3z" fill={slot.primary} stroke="none" style={pivot("50% 100%")} />
      <g data-part="eyes" fill={slot.primary} stroke="none">
        <rect data-part="eye" x="8" y="10" width="2" height="2" style={pivot("50% 50%")} />
        <rect data-part="eye" x="14" y="10" width="2" height="2" style={pivot("50% 50%")} />
      </g>
    </g>
  ),
})
