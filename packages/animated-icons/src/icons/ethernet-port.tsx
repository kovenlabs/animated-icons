"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "ethernet-port": "traffic" | "plug" | "tilt"
  }
}

/** The contacts, hanging 2 clear of the jack's top edge and of each other. */
const PINS = [6, 10, 14, 18]

/** 2 colors: jack (primary), contacts and plug (accent). */
export const EthernetPort = createAnimatedIcon({
  name: "ethernet-port",
  category: "devices",
  keywords: ["rj45", "lan", "network", "wired", "internet", "jack", "socket", "cable"],
  slots: { primary: "jack", accent: "contacts + plug" },
  defaultVariant: "traffic",
  variants: {
    // packets pour in: the contacts stretch down and flick back one after another, twice across the jack, which
    // gulps each burst down
    traffic: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...PINS.map((_, i) => {
            const first = i * 0.07
            const second = 0.48 + i * 0.07
            return animate(
              `[data-part=pin]:nth-of-type(${i + 1})`,
              { scaleY: [1, 1, 1.65, 0.3, 1, 1, 1.65, 0.3, 1, 1] },
              {
                duration: seconds,
                times: [0, first, first + 0.1, first + 0.2, first + 0.27, second, second + 0.1, second + 0.2, second + 0.27, 1],
                ease: "easeInOut",
              },
            )
          }),
          animate(
            "[data-part=jack]",
            { scaleY: [1, 0.9, 1.07, 0.9, 1.07, 1], scaleX: [1, 1.04, 0.97, 1.04, 0.97, 1] },
            { duration: seconds, times: [0, 0.14, 0.36, 0.62, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // a plug flies in from in front of you and shrinks home into the jack, which recoils; then it lights up
    // and melts into the contacts
    plug: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=plug]",
            { scale: [1.7, 0.92, 1, 1], opacity: [0, 1, 1, 0] },
            { duration: seconds, times: [0, 0.38, 0.5, 0.9], ease: ["easeIn", "easeOut", "easeInOut"] },
          ),
          animate(
            "[data-part=jack]",
            { scale: [1, 1, 0.86, 1.05, 1] },
            { duration: seconds, times: [0, 0.34, 0.46, 0.65, 0.85], ease: "easeInOut" },
          ),
          animate(
            "[data-part=pin]",
            { scaleY: [1, 1, 0.3, 1.6, 1] },
            { duration: seconds, times: [0, 0.34, 0.46, 0.7, 0.9], ease: "easeInOut" },
          ),
        ]),
    },
    // the jack tips back until you see it nearly edge-on, rocks past upright and settles, the contacts
    // hanging behind the swing
    tilt: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=jack]",
            { scaleY: [1, 0.4, 0.4, 1.08, 0.96, 1], scaleX: [1, 0.86, 0.86, 1.02, 1, 1] },
            { duration: seconds, times: [0, 0.3, 0.42, 0.66, 0.84, 1], ease: ["easeInOut", "linear", ease.in, "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=pin]",
            { scaleY: [1, 1.4, 1.4, 0.6, 1.3, 1] },
            { duration: seconds, times: [0, 0.3, 0.42, 0.7, 0.86, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="jack" style={pivot("50% 50%")}>
      {/* the RJ45 socket: a wide mouth stepping in twice to the latch slot */}
      <path d="M2 4h20v12h-4v4H6v-4H2Z" />
      <path data-part="plug" d="M4 6h16v8h-4v4H8v-4H4Z" fill={slot.accent} fillOpacity={0.45} stroke="none" style={flash()} />
      <g stroke={slot.accent}>
        {PINS.map((x) => (
          <path key={x} data-part="pin" d={`M${x} 8v3`} style={pivot("50% 0%")} />
        ))}
      </g>
    </g>
  ),
})
