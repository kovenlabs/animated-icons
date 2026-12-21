"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"
import { badgeGlyph } from "../lib/parts"

declare module "../lib/types" {
  interface IconVariants {
    "smartphone-nfc": "tap" | "pay" | "turn"
  }
}

/** The contactless field, spreading from the phone's side. */
const WAVES = ["M16 9.5a5 5 0 0 1 0 5", "M19 6.5a9 9 0 0 1 0 11"]

/** 2 colors: phone (primary), waves and approval tick (accent). The tick only exists in motion. */
export const SmartphoneNfc = createAnimatedIcon({
  name: "smartphone-nfc",
  family: "smartphone",
  category: "devices",
  keywords: ["contactless", "tap to pay", "mobile payment", "near field", "wireless", "apple pay", "google pay", "phone"],
  slots: { primary: "phone", accent: "waves + tick" },
  defaultVariant: "tap",
  variants: {
    // the phone leans over to tap the reader, springs back, and the field bursts out of its side wave by wave
    tap: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=phone]",
            { rotate: [0, -3, 11, -2, 0], x: [0, 0, 1.5, 0, 0] },
            { duration: seconds, times: [0, 0.15, 0.35, 0.55, 0.75], ease: ["easeOut", ease.in, "easeOut", "easeInOut"] },
          ),
          ...WAVES.map((_, i) =>
            animate(
              `[data-part=wave-${i + 1}]`,
              { opacity: [1, 0, 0, 1, 1, 1], scale: [1, 0.7, 0.4, 1.12, 1, 1], x: [0, -1, -3, 0.5, 0, 0] },
              { duration: seconds, times: [0, 0.14, 0.38 + i * 0.12, 0.58 + i * 0.12, 0.74 + i * 0.12, 1], ease: "easeOut" },
            ),
          ),
        ]),
    },
    // paid: the waves run in toward the phone, a tick draws itself on the screen, and the phone nods
    pay: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...[1, 0].map((wave, order) =>
            animate(
              `[data-part=wave-${wave + 1}]`,
              { scale: [1, 1.12, 0.75, 1, 1], opacity: [1, 1, 0.15, 1, 1], x: [0, 0.4, -1.2, 0, 0] },
              { duration: seconds, times: [0, 0.06 + order * 0.1, 0.24 + order * 0.1, 0.44 + order * 0.1, 1], ease: "easeInOut" },
            ),
          ),
          animate(
            "[data-part=tick]",
            { pathLength: [0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.36, 0.56, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=tick]",
            { opacity: [0, 0, 1, 1, 0] },
            { duration: seconds, times: [0, 0.36, 0.39, 0.84, 1], ease: "linear" },
          ),
          animate(
            "[data-part=phone]",
            { scaleY: [1, 1, 0.88, 1.03, 1], scaleX: [1, 1, 1.06, 0.98, 1] },
            { duration: seconds, times: [0, 0.4, 0.54, 0.7, 0.85], ease: "easeInOut" },
          ),
        ]),
    },
    // the phone turns a full revolution in perspective, throwing the waves wide as it comes round
    turn: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=phone]",
            { scaleX: [1, 0, -1, 0, 1], skewY: [0, 10, 0, -10, 0] },
            { duration: seconds * 0.75, ease: ["easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
          ...WAVES.map((_, i) =>
            animate(
              `[data-part=wave-${i + 1}]`,
              { scaleX: [1, 0, 0, 1.25, 1], scaleY: [1, 0.6, 0.6, 1.1, 1], opacity: [1, 0, 0, 1, 1] },
              { duration: seconds, times: [0, 0.2 - i * 0.06, 0.5 + i * 0.06, 0.72 + i * 0.08, 0.9 + i * 0.1], ease: "easeInOut" },
            ),
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* the field's waves are round, so they are true arcs */}
      <g stroke={slot.accent}>
        {WAVES.map((d, i) => (
          <path key={d} data-part={`wave-${i + 1}`} d={d} style={pivot("0% 50%")} />
        ))}
      </g>
      {/* the `smartphone`, moved over to leave room for its field */}
      <g data-part="phone" style={pivot("50% 100%")}>
        <path d="M2 2h10v20H2Z" />
        <path d="M6 18h2" />
        <path data-part="tick" d={badgeGlyph.check(7, 10)} stroke={slot.accent} style={flash()} />
      </g>
    </>
  ),
})
