"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "hdmi-port": "signal" | "connect" | "swing"
  }
}

/** 2 colors: socket (primary), contact tongue and picture glow (accent). */
export const HdmiPort = createAnimatedIcon({
  name: "hdmi-port",
  category: "devices",
  keywords: ["display", "video", "monitor cable", "socket", "tv", "connector", "av", "screen"],
  slots: { primary: "socket", accent: "contact tongue + glow" },
  defaultVariant: "signal",
  variants: {
    // no signal: the tongue drains away; then the picture comes through, filling it from the left as the
    // whole socket lights up and swells
    signal: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=tongue]",
            { scaleX: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.25, 0.35, 0.7, 1], ease: ["easeIn", "linear", "easeOut", "linear"] },
          ),
          animate(
            "[data-part=glow]",
            { opacity: [0, 0, 1, 0] },
            { duration: seconds, times: [0, 0.4, 0.7, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=socket]",
            { scale: [1, 0.92, 0.92, 1.05, 1] },
            { duration: seconds, times: [0, 0.25, 0.4, 0.74, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // a cable goes in: the socket is shoved away from you, its tongue deeper still, and both spring back
    // out, the tongue overshooting toward you
    connect: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=socket]",
            { scale: [1, 1.05, 0.78, 1.04, 1] },
            { duration: seconds, times: [0, 0.2, 0.42, 0.72, 1], ease: ["easeOut", ease.in, ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=lift]",
            { scale: [1, 1.1, 0.5, 1.2, 1], y: [0, 0, 1, -0.4, 0] },
            { duration: seconds, times: [0, 0.2, 0.42, 0.72, 1], ease: ["easeOut", ease.in, ease.out, "easeInOut"] },
          ),
        ]),
    },
    // the socket swings round its vertical axis in perspective, one way then the other, the tongue
    // sliding across inside it
    swing: {
      duration: 1300,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.3, 0.68, 1] }
        return Promise.all([
          animate(
            "[data-part=socket]",
            { scaleX: [1, 0.6, 0.6, 1], skewY: [0, 14, -14, 0] },
            { ...timing, ease: ["easeInOut", "easeInOut", ease.overshoot] },
          ),
          animate("[data-part=lift]", { x: [0, -1.5, 1.5, 0] }, { ...timing, ease: "easeInOut" }),
        ])
      },
    },
  },
  render: () => (
    <g data-part="socket" style={pivot("50% 50%")}>
      {/* the HDMI mouth: a wide slot whose bottom corners are cut away */}
      <path d="M2 6h20v7l-4 5H6l-4-5Z" />
      <path data-part="glow" d="M3 7h18v5.65L17.52 17H6.48L3 12.65Z" fill={slot.accent} fillOpacity={0.25} stroke="none" style={flash()} />
      <g data-part="lift" style={pivot("50% 50%")}>
        <rect data-part="tongue" x="6" y="9" width="12" height="4" fill={slot.accent} stroke="none" style={pivot("0% 50%")} />
      </g>
    </g>
  ),
})
