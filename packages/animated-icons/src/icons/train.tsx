"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    train: "chug" | "lights" | "arrive"
  }
}

/** 2 colors: locomotive (primary), headlights, beams and lit windscreen (accent). */
export const Train = createAnimatedIcon({
  name: "train",
  category: "transport",
  keywords: ["railway", "metro", "subway", "locomotive", "transit", "commute", "tram"],
  slots: { primary: "locomotive", accent: "headlights + beams + lit windscreen" },
  defaultVariant: "chug",
  variants: {
    // chugs down the line, rocking side to side on its rails
    chug: {
      duration: 900,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=train]",
          { rotate: [0, -4, 4, -4, 4, 0], y: [0, -1, 0, -1, 0, 0] },
          { duration: seconds, ease: "easeInOut" },
        ),
    },
    // the headlights flare in turn, like a crossing signal, each throwing its beams while the other
    // goes dark, and the windscreen lights up with them
    lights: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=glow]", { opacity: [0, 0.5, 0.1, 0.5, 0] }, { duration: seconds, ease: "easeInOut" }),
          ...["left", "right"].map((side, i) =>
            Promise.all([
              animate(
                `[data-part=${side}-light]`,
                { scale: i === 0 ? [1, 1.6, 1, 0.4, 1] : [1, 0.4, 1, 1.6, 1] },
                { duration: seconds, ease: "easeInOut" },
              ),
              animate(
                `[data-part=${side}-beam]`,
                { opacity: [0, 1, 0] },
                { duration: seconds * 0.5, delay: seconds * 0.5 * i, ease: "easeInOut" },
              ),
            ]),
          ),
        ]),
    },
    // pulls in from far down the line: it grows out of a speck, overshoots the buffers, squashes as the
    // brakes bite, and flashes both lights
    arrive: {
      clip: false,
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=train]",
            {
              scaleX: [1, 0.25, 1.06, 1.04, 1],
              scaleY: [1, 0.25, 1.04, 0.92, 1],
              y: [0, -12, 0, 0, 0],
            },
            { duration: seconds, times: [0, 0.15, 0.6, 0.78, 1], ease: ["easeIn", "easeIn", "easeOut", ease.overshoot] },
          ),
          animate(
            "[data-part=train]",
            { opacity: [1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.24, 1], ease: "linear" },
          ),
          ...["left", "right"].flatMap((side) => [
            animate(
              `[data-part=${side}-light]`,
              { scale: [1, 1, 1.7, 1] },
              { duration: seconds, times: [0, 0.6, 0.8, 1], ease: "easeInOut" },
            ),
            animate(
              `[data-part=${side}-beam]`,
              { opacity: [0, 0, 1, 0] },
              { duration: seconds, times: [0, 0.6, 0.8, 1], ease: "easeInOut" },
            ),
          ]),
        ]),
    },
  },
  render: () => (
    <>
      <g stroke={slot.accent}>
        <path data-part="left-beam" d="M3.5 14.5H2M3.5 11.5 2 10.5" style={flash("100% 50%")} />
        <path data-part="right-beam" d="M20.5 14.5H22M20.5 11.5l1.5-1" style={flash("0% 50%")} />
      </g>
      <g data-part="train" style={pivot("50% 100%")}>
        {/* a chamfered front, the windscreen hanging from the roof, two legs onto the rails */}
        <path d="M7 3h10l2 2.5v11L17 19H7l-2-2.5v-11Z" />
        <path data-part="glow" d="M8 3h8v5H8Z" fill={slot.accent} stroke="none" style={flash()} />
        <path d="M8 3v5h8V3" />
        <path d="M8 19l-2 3M16 19l2 3" />
        <g fill={slot.accent} stroke="none">
          <rect data-part="left-light" x="7.5" y="12.5" width="2.5" height="2.5" style={pivot("50% 50%")} />
          <rect data-part="right-light" x="14" y="12.5" width="2.5" height="2.5" style={pivot("50% 50%")} />
        </g>
      </g>
    </>
  ),
})
