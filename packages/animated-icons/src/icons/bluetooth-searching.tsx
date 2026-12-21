"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "bluetooth-searching": "search" | "sweep" | "found"
  }
}

/** Two waves spreading from the dot. */
const WAVES = ["M17 9.5a5 5 0 0 1 0 5", "M20 7a8 8 0 0 1 0 10"]

/** 2 colors: rune (primary), searching signal (accent). */
export const BluetoothSearching = createAnimatedIcon({
  name: "bluetooth-searching",
  family: "bluetooth",
  category: "devices",
  keywords: ["scanning", "discover", "pairing", "find devices", "wireless", "signal", "nearby", "connecting"],
  slots: { primary: "rune", accent: "signal" },
  defaultVariant: "search",
  variants: {
    // pings twice: the dot thumps and the waves roll out of it one after the other, the rune breathing along
    search: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=dot]",
            { scale: [1, 1.7, 1, 1.7, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.3, 0.52, 0.7, 1], ease: "easeInOut" },
          ),
          ...WAVES.map((_, i) => {
            const lag = i * 0.12
            return animate(
              `[data-part=wave-${i + 1}]`,
              { opacity: [1, 0, 1, 0, 1, 1], scale: [1, 0.5, 1.1, 0.5, 1.1, 1], x: [0, -2, 0, -2, 0, 0] },
              { duration: seconds, times: [0, 0.08 + lag, 0.26 + lag, 0.48 + lag, 0.68 + lag, 0.8 + lag], ease: "easeOut" },
            )
          }),
          animate(
            "[data-part=rune]",
            { scale: [1, 0.92, 1.03, 0.92, 1.03, 1] },
            { duration: seconds, times: [0, 0.12, 0.3, 0.52, 0.7, 0.9], ease: "easeInOut" },
          ),
        ]),
    },
    // the beam swings up and down round the dot like a radar, and the rune leans to look where it points
    sweep: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const timing = { duration: seconds, times: [0, 0.28, 0.4, 0.72, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=waves]", { rotate: [0, -32, -32, 32, 0] }, timing),
          animate("[data-part=rune]", { skewY: [0, -9, -9, 9, 0], scaleX: [1, 0.85, 0.85, 0.85, 1] }, timing),
        ])
      },
    },
    // device found: the waves are sucked back into the dot while the rune turns over like a coin, and burst
    // out again as it lands
    found: {
      duration: 1300,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=rune]",
            { scaleX: [1, 0, -1, 0, 1] },
            { duration: seconds * 0.6, delay: seconds * 0.05, ease: ["easeIn", "easeOut", "easeIn", "easeOut"] },
          ),
          ...WAVES.map((_, i) =>
            animate(
              `[data-part=wave-${i + 1}]`,
              { scale: [1, 0.2, 0.2, 1.15, 1], x: [0, -3 - i * 3, -3 - i * 3, 0, 0], opacity: [1, 0, 0, 1, 1] },
              { duration: seconds, times: [0, 0.3 - i * 0.05, 0.6 + i * 0.06, 0.76 + i * 0.08, 0.92 + i * 0.08], ease: ["easeIn", "linear", "easeOut", "easeInOut"] },
            ),
          ),
          animate(
            "[data-part=dot]",
            { scale: [1, 1.9, 1.7, 0.8, 1] },
            { duration: seconds, times: [0, 0.32, 0.55, 0.7, 0.9], ease: ["easeInOut", "linear", ease.in, "easeOut"] },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* the rune of `bluetooth`, moved over to leave room for its signal */}
      <path data-part="rune" d="M3 7.5l9 9L7.5 21V3L12 7.5l-9 9" style={pivot("50% 50%")} />
      <rect data-part="dot" x="13" y="11" width="2" height="2" fill={slot.accent} stroke="none" style={pivot("50% 50%")} />
      {/* the waves are round, so they are true arcs; their group (x 17..21.76) turns about the dot, x 14 */}
      <g data-part="waves" stroke={slot.accent} style={pivot("-63% 50%")}>
        {WAVES.map((d, i) => (
          <path key={d} data-part={`wave-${i + 1}`} d={d} style={pivot("0% 50%")} />
        ))}
      </g>
    </>
  ),
})
