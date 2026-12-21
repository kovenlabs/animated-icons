"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "scan-line": "sweep" | "fire" | "spin"
  }
}

/** The scan family's four corner brackets. */
const CORNERS = [
  { part: "tl", d: "M3 8V3h5" },
  { part: "tr", d: "M16 3h5v5" },
  { part: "br", d: "M21 16v5h-5" },
  { part: "bl", d: "M8 21H3v-5" },
] as const

/** 2 colors: viewfinder (primary), scan line and its glow (accent). The glow only exists in motion. */
export const ScanLine = createAnimatedIcon({
  name: "scan-line",
  family: "scan",
  category: "actions",
  keywords: ["scanner", "laser", "barcode", "qr code", "reader", "scanning", "checkout"],
  slots: { primary: "viewfinder", accent: "scan line + glow" },
  defaultVariant: "sweep",
  variants: {
    // the line draws in to clear the brackets, sweeps up, all the way down and back trailing a glow, then
    // shoots out to full width as the brackets snap
    sweep: {
      duration: 1400,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=line]",
            { scaleX: [1, 0.55, 0.55, 0.55, 1.05, 1] },
            { duration: seconds, times: [0, 0.1, 0.5, 0.74, 0.86, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=line]",
            { y: [0, 0, -6, 6, 0, 0] },
            { duration: seconds, times: [0, 0.06, 0.24, 0.54, 0.74, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=glow]",
            { scaleY: [0, 0, 1, 1], opacity: [0, 1, 1, 0] },
            { duration: seconds, times: [0, 0.24, 0.54, 0.74], ease: "easeInOut" },
          ),
          animate(
            "[data-part=brackets]",
            { scale: [1, 1, 0.88, 1.05, 1] },
            { duration: seconds, times: [0, 0.7, 0.8, 0.9, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the laser charges: the line gathers into a swelling dot, then fires out to both sides and kicks the
    // brackets away
    fire: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=line]",
            { scaleX: [1, 0.1, 0.1, 1.06, 1, 1] },
            { duration: seconds, times: [0, 0.28, 0.5, 0.62, 0.78, 1], ease: ["easeInOut", "linear", "easeOut", "easeInOut", "linear"] },
          ),
          // the squeezed line gives way to the round charge while it is too short to keep its shape
          animate(
            "[data-part=line]",
            { opacity: [1, 1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.22, 0.26, 0.5, 0.52, 1], ease: "linear" },
          ),
          animate(
            "[data-part=charge]",
            { scale: [0.4, 0.4, 0.6, 1.3, 0.4], opacity: [0, 0, 1, 1, 0] },
            { duration: seconds, times: [0, 0.18, 0.26, 0.5, 0.62], ease: "easeInOut" },
          ),
          animate(
            "[data-part=brackets]",
            { scale: [1, 0.86, 0.84, 1.08, 0.98, 1] },
            { duration: seconds, times: [0, 0.3, 0.48, 0.64, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the line shortens and whirls half a turn like a propeller, which leaves it as it was, while the
    // brackets twist the other way and spring back
    spin: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=turn]",
            { rotate: [0, 180, 180, 0] },
            { duration: seconds, times: [0, 0.75, 0.999, 1], ease: [ease.inOut, "linear", snap] },
          ),
          animate(
            "[data-part=line]",
            { scaleX: [1, 0.55, 0.55, 1.05, 1] },
            { duration: seconds, times: [0, 0.22, 0.55, 0.8, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=brackets]",
            { rotate: [0, -12, -12, 4, 0], scale: [1, 0.9, 0.9, 1.03, 1] },
            { duration: seconds, times: [0, 0.3, 0.45, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <rect data-part="glow" x="6" y="6" width="12" height="12" fill={slot.accent} fillOpacity={0.25} stroke="none" style={flash("50% 0%")} />
      <g data-part="brackets" style={pivot("50% 50%")}>
        {CORNERS.map(({ part, d }) => (
          <path key={part} data-part={part} d={d} />
        ))}
      </g>
      {/* the line runs the full width of the viewfinder, through the gaps between its brackets */}
      <g data-part="turn" style={pivot("50% 50%")}>
        <path data-part="line" d="M3 12h18" stroke={slot.accent} style={pivot("50% 50%")} />
        <circle data-part="charge" cx="12" cy="12" r="2.5" fill={slot.accent} stroke="none" style={flash()} />
      </g>
    </>
  ),
})
