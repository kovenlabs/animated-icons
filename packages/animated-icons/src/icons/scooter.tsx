"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { blink, ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    scooter: "ride" | "wheelie" | "hop"
  }
}

/** 2 colors: frame (primary), wheels and speed lines (accent). */
export const Scooter = createAnimatedIcon({
  name: "scooter",
  category: "transport",
  keywords: ["kick scooter", "e-scooter", "electric scooter", "ride", "micromobility", "commute", "rental", "wheels"],
  slots: { primary: "frame", accent: "wheels + speed lines" },
  defaultVariant: "ride",
  variants: {
    // a kick, and it leans back and shoots off with lines streaming behind, then glides back in and brakes
    ride: {
      clip: true,
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=scooter]",
            { x: [0, -2, 26, -26, 1, 0], skewX: [0, 6, -12, -8, 7, 0] },
            { duration: seconds, times: [0, 0.16, 0.44, 0.441, 0.85, 1], ease: ["easeOut", ease.in, snap, "easeOut", "easeInOut"] },
          ),
          animate(
            "[data-part=line]",
            { ...blink, scaleX: [0.3, 1, 1.3], x: [3, 0, -2] },
            { duration: seconds * 0.34, delay: seconds * 0.18, ease: "easeOut" },
          ),
        ]),
    },
    // yanked up onto its back wheel, it balances there a moment and bumps down again
    wheelie: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=scooter]",
            { rotate: [0, 3, -20, -15, -19, 0, -4, 0] },
            {
              duration: seconds,
              times: [0, 0.1, 0.34, 0.46, 0.58, 0.78, 0.88, 1],
              ease: ["easeOut", "easeOut", "easeInOut", "easeInOut", "easeIn", "easeOut", "easeIn"],
            },
          ),
          animate(
            "[data-part=front]",
            { scaleY: [1, 1, 0.75, 1], scaleX: [1, 1, 1.15, 1] },
            { duration: seconds, times: [0, 0.76, 0.82, 1], ease: "easeOut" },
          ),
        ]),
    },
    // a bunny hop: it crouches, the bars come up first, the back wheel follows, and it lands with a squash
    hop: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=jump]",
          {
            y: [0, 0, -3, -4, 0, 0],
            rotate: [0, 0, -12, 6, 0, 0],
            scaleY: [1, 0.86, 0.9, 0.9, 0.84, 1],
          },
          {
            duration: seconds,
            times: [0, 0.18, 0.4, 0.58, 0.8, 1],
            ease: ["easeOut", "easeOut", "easeInOut", "easeIn", "easeOut"],
          },
        ),
    },
  },
  render: () => (
    <>
      <g stroke={slot.accent}>
        <path data-part="line" d="M3 8h6" style={flash("100% 50%")} />
        <path data-part="line" d="M2 12.5h4" style={flash("100% 50%")} />
      </g>
      <g data-part="scooter" style={pivot("10% 100%")}>
        <g data-part="jump" style={pivot("50% 100%")}>
          {/* handlebar and steering stem raked down to the front wheel, the deck kicking up to meet it */}
          <path d="M11.5 3H16l2.8 13" />
          <path d="M7.5 19H13l4.6-8.5" />
          {/* wheels are round, so they are true circles */}
          <g stroke={slot.accent}>
            <circle cx="5" cy="19" r="2.5" />
            <circle data-part="front" cx="19.3" cy="19" r="2.5" style={pivot("50% 100%")} />
          </g>
        </g>
      </g>
    </>
  ),
})
