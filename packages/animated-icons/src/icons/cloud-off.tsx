"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"
import { SLASH } from "../lib/parts"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "cloud-off": "disconnect" | "drift" | "deflate"
  }
}

/**
 * The `cloud`, cut 2px clear of the slash: a 6px band along the slash masks it out. The band is a `slash`
 * part too, so it draws on with the slash, and the cloud only ever moves behind it.
 */
function Drawing() {
  const mask = `cloud-off-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the mask id), so it shapes its corners from context
  return useShapedDrawing(
    <>
      <mask id={mask} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
        <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
        <path data-part="slash" d={SLASH} stroke="#000" strokeWidth={6} style={pivot("50% 50%")} />
      </mask>
      <g mask={`url(#${mask})`}>
        <path
          data-part="cloud"
          d="M5 18l-3-3v-2l3-3h1l2-4 3-2h2l3 2 2 4h1l3 3v2l-3 3z"
          style={pivot("50% 100%")}
        />
      </g>
      <path data-part="slash" d={SLASH} stroke={slot.accent} style={pivot("50% 50%")} />
    </>,
  )
}

/** 2 colors: cloud (primary), slash (accent). */
export const CloudOff = createAnimatedIcon({
  name: "cloud-off",
  family: "cloud",
  category: "status",
  keywords: ["offline", "disconnected", "no connection", "not synced", "sync off", "unavailable", "no internet"],
  slots: { primary: "cloud", accent: "slash" },
  defaultVariant: "disconnect",
  variants: {
    // the slash lifts, the cloud puffs up whole; the slash strikes across again and the cloud recoils from it
    disconnect: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=slash]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.38, 0.42, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=slash]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.16, 0.62, 1], ease: ["linear", "linear", ease.inOut, "linear"] },
          ),
          animate(
            "[data-part=cloud]",
            { scaleY: [1, 1.12, 1.06, 0.82, 1.04, 1], scaleX: [1, 0.96, 1, 1.04, 0.98, 1] },
            { duration: seconds, times: [0, 0.24, 0.42, 0.64, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the cloud blows away behind the slash and out of the frame, and another drifts in from the far side
    drift: {
      clip: true,
      duration: 1400,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=cloud]",
          { x: [0, -1, 25, -25, 0.8, 0], skewX: [0, 5, -14, -10, 4, 0] },
          {
            duration: seconds,
            times: [0, 0.14, 0.46, 0.47, 0.84, 1],
            ease: ["easeOut", "easeIn", snap, "easeOut", "easeInOut"],
          },
        ),
    },
    // the slash rocks and the cloud loses its air, sinking flat onto its base, then puffs itself up again
    deflate: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=cloud]",
            { scaleY: [1, 1.08, 0.5, 0.55, 1.1, 1], scaleX: [1, 0.97, 1.03, 1.02, 0.96, 1] },
            { duration: seconds, times: [0, 0.14, 0.42, 0.56, 0.82, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=slash]",
            { rotate: [0, 7, -8, -6, 3, 0] },
            { duration: seconds, times: [0, 0.14, 0.42, 0.56, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => <Drawing />,
})
