"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"
import { SLASH } from "../lib/parts"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "server-off": "shutdown" | "crash" | "eject"
  }
}

/**
 * The `server`, cut 2px clear of the slash: a 6px band along the slash masks it out. The top lights and the
 * bottom drive bay are left out, since the band would swallow them. The band is a `slash` part too, so
 * it draws on with the slash, and the rack only ever moves behind it.
 */
function Drawing() {
  const mask = `server-off-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the mask id), so it shapes its corners from context
  return useShapedDrawing(
    <>
      <mask id={mask} maskUnits="userSpaceOnUse" x="-32" y="-32" width="88" height="88">
        <rect x="-32" y="-32" width="88" height="88" fill="#fff" stroke="none" />
        <path data-part="slash" d={SLASH} stroke="#000" strokeWidth={6} style={pivot("50% 50%")} />
      </mask>
      <g mask={`url(#${mask})`}>
        <g data-part="top" style={pivot("50% 100%")}>
          <path d="M2 3h20v7H2Z" />
          <path data-part="light" d="M14 6.5h4" stroke={slot.secondary} />
        </g>
        <g data-part="bottom" style={pivot("50% 0%")}>
          <path d="M2 14h20v7H2Z" />
          <g fill={slot.secondary} stroke="none">
            <rect data-part="light" x="5" y="16.5" width="2" height="2" />
            <rect data-part="light" x="9" y="16.5" width="2" height="2" />
          </g>
        </g>
      </g>
      <path data-part="slash" d={SLASH} stroke={slot.accent} style={pivot("50% 50%")} />
    </>,
  )
}

/** 3 colors: rack units (primary), drive bay and status lights (secondary), slash (accent). */
export const ServerOff = createAnimatedIcon({
  name: "server-off",
  family: "server",
  category: "development",
  keywords: ["server down", "offline", "outage", "maintenance", "shut down", "disconnected", "unavailable"],
  slots: { primary: "rack units", secondary: "drive bay + status lights", accent: "slash" },
  defaultVariant: "shutdown",
  variants: {
    // the lights stutter and die as the slash strikes across, and the two units slump together, then power back up
    shutdown: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          // hidden while it's too short to read, so its cap never shows as a dot
          animate(
            "[data-part=slash]",
            { opacity: [1, 0, 0, 1, 1, 1], pathLength: [1, 1, 0, 0.1, 1, 1] },
            { duration: seconds, times: [0, 0.1, 0.26, 0.28, 0.48, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=light]",
            { opacity: [1, 0.2, 1, 0.2, 1, 0, 0, 1] },
            { duration: seconds, times: [0, 0.07, 0.14, 0.2, 0.27, 0.36, 0.72, 0.85], ease: "linear" },
          ),
          animate(
            "[data-part=top]",
            { scaleY: [1, 1, 0.5, 0.5, 1.06, 1] },
            { duration: seconds, times: [0, 0.3, 0.45, 0.62, 0.85, 1], ease: ["linear", "easeIn", "linear", ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=bottom]",
            { scaleY: [1, 1, 0.5, 0.5, 1.06, 1] },
            { duration: seconds, times: [0, 0.34, 0.49, 0.64, 0.87, 1], ease: ["linear", "easeIn", "linear", ease.out, "easeInOut"] },
          ),
        ]),
    },
    // the rack glitches: the two units jerk sideways against each other in hard steps, lights flashing
    crash: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=top]",
            { x: [0, -1.6, 1.6, -1.2, 0.6, 0], skewX: [0, 6, -6, 5, -3, 0], scaleX: [1, 0.9, 0.9, 0.93, 0.97, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=bottom]",
            { x: [0, 1.6, -1.6, 1.2, -0.6, 0], skewX: [0, 6, -6, 5, -3, 0], scaleX: [1, 0.9, 0.9, 0.93, 0.97, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=light]",
            { opacity: [1, 0, 1, 0, 1, 0, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // pulled from the rack: the units slide out to opposite sides behind the slash, then dock again
    eject: {
      duration: 1300,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=top]",
            { x: [0, -1, 25, 25, 0] },
            { duration: seconds, times: [0, 0.12, 0.42, 0.55, 1], ease: ["easeOut", "easeIn", "linear", ease.out] },
          ),
          animate(
            "[data-part=bottom]",
            { x: [0, 1, -25, -25, 0] },
            { duration: seconds, times: [0, 0.18, 0.48, 0.58, 1], ease: ["easeOut", "easeIn", "linear", ease.out] },
          ),
        ]),
    },
  },
  render: () => <Drawing />,
})
