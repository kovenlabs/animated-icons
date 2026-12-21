"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "battery-warning": "alert" | "squeeze" | "spin"
  }
}

/**
 * 2 colors: shell + terminal (primary), exclamation mark (accent). Like the bolt of `battery-charging`,
 * the mark stands in a gap in the shell, 2 clear of both halves.
 */
export const BatteryWarning = createAnimatedIcon({
  name: "battery-warning",
  family: "battery",
  category: "devices",
  keywords: ["battery alert", "power issue", "low battery", "battery fault", "attention", "error", "service battery"],
  slots: { primary: "shell + terminal", accent: "exclamation mark" },
  defaultVariant: "alert",
  variants: {
    // the mark jumps up and hammers back down, twice, and each landing jolts the battery
    alert: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=mark]",
            { y: [0, -2.5, 0, 0, -2, 0, 0, 0], scaleY: [1, 1.1, 1.1, 0.78, 1.08, 1.08, 0.82, 1] },
            { duration: seconds, times: [0, 0.18, 0.32, 0.38, 0.54, 0.66, 0.72, 0.9], ease: "easeInOut" },
          ),
          animate(
            "[data-part=shell]",
            { scaleY: [1, 1, 0.82, 1, 1, 0.86, 1.03, 1], scaleX: [1, 1, 1.05, 1, 1, 1.04, 1, 1] },
            { duration: seconds, times: [0, 0.3, 0.38, 0.52, 0.64, 0.72, 0.86, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the two halves of the shell clamp in on the mark, which is squeezed tall, then pops them back apart
    squeeze: {
      duration: 1000,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.34, 0.48, 0.66, 0.84, 1] }
        return Promise.all([
          animate("[data-part=left]", { x: [0, 1.5, 1.5, -0.8, 0.3, 0] }, { ...timing, ease: "easeInOut" }),
          animate("[data-part=right]", { x: [0, -1.5, -1.5, 0.8, -0.3, 0] }, { ...timing, ease: "easeInOut" }),
          animate(
            "[data-part=mark]",
            { scaleX: [1, 0.6, 0.6, 1.4, 0.95, 1], scaleY: [1, 1.14, 1.14, 0.8, 1.04, 1] },
            { ...timing, ease: "easeInOut" },
          ),
        ])
      },
    },
    // the mark whirls round on the spot like a coin and flares as it faces you again
    spin: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=turn]",
            { scaleX: [1, 0, 1, 0, 1, 0, 1] },
            { duration: seconds * 0.72, times: [0, 0.12, 0.24, 0.38, 0.54, 0.76, 1], ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
          animate(
            "[data-part=mark]",
            { scale: [1, 0.9, 0.9, 1.22, 1] },
            { duration: seconds, times: [0, 0.2, 0.55, 0.78, 1], ease: ["easeOut", "linear", "easeOut", ease.overshoot] },
          ),
          animate(
            "[data-part=shell]",
            { scale: [1, 0.92, 0.92, 1.04, 1] },
            { duration: seconds, times: [0, 0.2, 0.55, 0.78, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g data-part="shell" style={pivot("50% 50%")}>
        <path data-part="left" d="M6 6H2v12h4" />
        <g data-part="right">
          <path d="M14 6h4v12h-4" />
          <rect x="19" y="10" width="2" height="4" fill={slot.primary} stroke="none" />
        </g>
      </g>
      <g data-part="mark" style={pivot("50% 100%")}>
        <g data-part="turn" style={pivot("50% 50%")}>
          <path d="M10 5v8" stroke={slot.accent} />
          <rect x="9" y="17" width="2" height="2" fill={slot.accent} stroke="none" />
        </g>
      </g>
    </>
  ),
})
