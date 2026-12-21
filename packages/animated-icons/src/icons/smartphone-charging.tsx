"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "smartphone-charging": "charge" | "strike" | "turn"
  }
}

/** 2 colors: phone (primary), bolt and charge level (accent). The level only exists in motion. */
export const SmartphoneCharging = createAnimatedIcon({
  name: "smartphone-charging",
  family: "smartphone",
  category: "devices",
  keywords: ["phone charging", "mobile", "battery", "power", "wireless charging", "recharge", "plugged in"],
  slots: { primary: "phone", accent: "bolt + charge level" },
  defaultVariant: "charge",
  variants: {
    // the screen fills with charge from the bottom while the bolt pumps, then the level fades and the
    // phone gives a little hop: full
    charge: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=level]",
            { scaleY: [0, 0.35, 0.4, 0.7, 0.75, 1, 1] },
            { duration: seconds, times: [0, 0.18, 0.26, 0.42, 0.5, 0.66, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=level]",
            { opacity: [0, 1, 1, 0] },
            { duration: seconds, times: [0, 0.05, 0.75, 1], ease: "linear" },
          ),
          animate(
            "[data-part=bolt]",
            { scale: [1, 1.2, 0.95, 1.2, 0.95, 1.25, 1] },
            { duration: seconds, times: [0, 0.16, 0.27, 0.42, 0.53, 0.7, 0.9], ease: "easeInOut" },
          ),
          animate(
            "[data-part=phone]",
            { scaleY: [1, 1, 0.92, 1.03, 1], scaleX: [1, 1, 1.05, 0.98, 1] },
            { duration: seconds, times: [0, 0.6, 0.7, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the bolt falls onto the screen from in front of you, and the phone shudders with the shock
    strike: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=bolt]",
            { opacity: [0, 1, 1, 0.2, 1, 0.3, 1, 1], scale: [2.2, 0.85, 1, 1, 1, 1, 1, 1] },
            { duration: seconds, times: [0, 0.25, 0.36, 0.44, 0.52, 0.6, 0.68, 1], ease: ["easeIn", "easeOut", "linear", "linear", "linear", "linear", "linear"] },
          ),
          animate(
            "[data-part=phone]",
            { scale: [1, 1, 0.86, 1, 1] },
            { duration: seconds, times: [0, 0.22, 0.32, 0.5, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=shock]",
            { x: [0, 0, -1.5, 1.5, -1.2, 1, -0.5, 0], rotate: [0, 0, -5, 5, -4, 3, -1, 0] },
            { duration: seconds, times: [0, 0.27, 0.36, 0.46, 0.56, 0.66, 0.76, 0.86], ease: "easeInOut" },
          ),
        ]),
    },
    // the phone turns a full revolution in perspective, and the bolt comes round a beat behind it
    turn: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=phone]",
            { scaleX: [1, 0, -1, 0, 1], skewY: [0, 12, 0, -12, 0] },
            { duration: seconds * 0.8, ease: ["easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
          animate(
            "[data-part=shock]",
            { scale: [1, 0.9, 0.9, 1.03, 1] },
            { duration: seconds, times: [0, 0.2, 0.6, 0.82, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=bolt]",
            { scale: [1, 0.75, 0.75, 1.35, 1] },
            { duration: seconds, times: [0, 0.2, 0.6, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="shock" style={pivot("50% 50%")}>
      <g data-part="phone" style={pivot("50% 50%")}>
        <rect data-part="level" x="8" y="3" width="8" height="18" fill={slot.accent} fillOpacity={0.3} stroke="none" style={flash("50% 100%")} />
        {/* the body and home bar, as in `smartphone` */}
        <path d="M7 2h10v20H7Z" />
        <path d="M11 18h2" />
        <path data-part="bolt" d="M13.5 5 9 10.5h2.5L10.5 15.5 15 9.5h-2.5Z" fill={slot.accent} stroke="none" style={pivot("50% 50%")} />
      </g>
    </g>
  ),
})
