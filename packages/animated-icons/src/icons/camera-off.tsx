"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"
import { SLASH } from "../lib/parts"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "camera-off": "deny" | "peek" | "turn"
  }
}

/**
 * The `camera`, cut 2px clear of the slash: a 6px band along the slash masks it out. The band is a
 * `slash` part too, so it draws on and pops with the slash, and the camera only ever moves behind it.
 */
function Drawing() {
  const mask = `camera-off-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the mask id), so it shapes its corners from context
  return useShapedDrawing(
    <>
      <mask id={mask} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
        <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
        <path data-part="slash" d={SLASH} stroke="#000" strokeWidth={6} style={pivot("50% 50%")} />
      </mask>
      <g mask={`url(#${mask})`}>
        <g data-part="camera" style={pivot("50% 50%")}>
          <path d="M2 6h4l2-3h6l2 3h6v15H2Z" />
          {/* a lens is round, so it gets a true circle */}
          <circle data-part="lens" cx="11" cy="13.5" r="3.5" style={pivot("50% 50%")} />
          <rect data-part="flash" x="17" y="9" width="2" height="2" fill={slot.primary} stroke="none" style={pivot("50% 50%")} />
        </g>
      </g>
      <path data-part="slash" d={SLASH} stroke={slot.accent} style={pivot("50% 50%")} />
    </>,
  )
}

/** 2 colors: camera (primary), slash (accent). */
export const CameraOff = createAnimatedIcon({
  name: "camera-off",
  family: "camera",
  category: "media",
  keywords: ["no photos", "no photography", "camera disabled", "photo off", "privacy", "no pictures", "block camera"],
  slots: { primary: "camera", accent: "slash" },
  defaultVariant: "deny",
  variants: {
    // the flash fires and the lens snaps, but the slash strikes across the shot and knocks the camera back
    deny: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=slash]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.1, 0.4, 0.42, 1], ease: "linear" },
          ),
          animate(
            "[data-part=slash]",
            { pathLength: [1, 1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.14, 0.39, 0.58, 1], ease: ["linear", "linear", "linear", ease.in, "linear"] },
          ),
          animate(
            "[data-part=lens]",
            { scale: [1, 1, 0.3, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.26, 0.42, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=flash]",
            { scale: [1, 1, 2, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.26, 0.42, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=camera]",
            { scale: [1, 1, 0.84, 1.03, 1], rotate: [0, 0, -7, 3, 0] },
            { duration: seconds, times: [0, 0.52, 0.66, 0.84, 1], ease: ["linear", "easeOut", "easeInOut", "easeInOut"] },
          ),
        ]),
    },
    // caught: the camera ducks out of the bottom of the frame, peeks back over the edge, and comes back up
    peek: {
      duration: 1400,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=camera]",
            { y: [0, -1, 23, 23, 13, 13, 0], scaleY: [1, 0.96, 1.06, 1, 1, 1, 1] },
            { duration: seconds, times: [0, 0.1, 0.32, 0.4, 0.55, 0.72, 1], ease: ["easeOut", "easeIn", "linear", "easeOut", "linear", ease.overshoot] },
          ),
          animate(
            "[data-part=slash]",
            { scale: [1, 1, 1.05, 1, 1] },
            { duration: seconds, times: [0, 0.72, 0.84, 0.95, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the camera turns its face away behind the slash, to one side and then the other, in perspective
    turn: {
      duration: 1300,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.28, 0.42, 0.7, 1] }
        return Promise.all([
          animate(
            "[data-part=camera]",
            { scaleX: [1, 0.55, 0.55, 0.7, 1], skewY: [0, 9, 9, -8, 0] },
            { ...timing, ease: ["easeInOut", "linear", "easeInOut", ease.overshoot] },
          ),
          // the lens stands proud of the body, so it leads the turn
          animate("[data-part=lens]", { x: [0, -2, -2, 2, 0] }, { ...timing, ease: "easeInOut" }),
        ])
      },
    },
  },
  render: () => <Drawing />,
})
