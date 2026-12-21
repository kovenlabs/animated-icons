"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    microwave: "heat" | "ding" | "open"
  }
}

/** A bowl standing on the turntable, in the middle of the door's window. */
const DISH = "M5.5 12h7l-1.5 4H7z"

/** 2 colors: oven and door (primary), dish, steam and buttons (accent). The steam only exists in motion. */
export const Microwave = createAnimatedIcon({
  name: "microwave",
  category: "home",
  keywords: ["oven", "kitchen", "appliance", "reheat", "cooking", "food", "defrost"],
  slots: { primary: "oven + door", accent: "dish + buttons" },
  defaultVariant: "heat",
  variants: {
    // the dish turns on the turntable: it slides across the back (smaller), comes round the front, and starts
    // to steam while the buttons blink
    heat: {
      duration: 1250,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=dish]",
            {
              x: [0, 1.8, 0, -1.8, 0],
              scale: [1, 0.75, 0.55, 0.75, 1],
              y: [0, -1, -2, -1, 0],
            },
            { duration: seconds, ease: "linear" },
          ),
          animate(
            "[data-part=steam]",
            { opacity: [0, 1, 1, 0], y: [1, 0, -0.5, -1], scaleY: [0.4, 1, 1, 1.1] },
            { duration: seconds * 0.4, delay: seconds * 0.6, times: [0, 0.35, 0.65, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=button]",
            { opacity: [1, 0.25, 1, 0.25, 1] },
            { duration: seconds, delay: stagger(seconds * 0.1), ease: "easeInOut" },
          ),
        ]),
    },
    // done! it jolts up with a squash and stretch, the dish hops a beat late and the buttons pop
    ding: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=microwave]",
            { y: [0, 0, -1.4, 0, 0], scaleY: [1, 0.88, 1.06, 0.93, 1], scaleX: [1, 1.06, 0.96, 1.04, 1] },
            { duration: seconds, times: [0, 0.18, 0.45, 0.7, 1], ease: ["easeOut", "easeOut", ease.in, ease.overshoot] },
          ),
          animate(
            "[data-part=dish]",
            { y: [0, 0, -1.5, 0, 0] },
            { duration: seconds, times: [0, 0.3, 0.55, 0.8, 1], ease: ["linear", "easeOut", ease.in, "easeOut"] },
          ),
          animate(
            "[data-part=button]",
            { scale: [1, 1.5, 1], opacity: [1, 0.4, 1] },
            { duration: seconds * 0.4, delay: stagger(seconds * 0.08, { startDelay: seconds * 0.4 }), ease: "easeOut" },
          ),
        ]),
    },
    // the door swings open toward you on its left hinge, showing the dish inside, and bangs shut, rattling the
    // oven (the skew is taken on the door's full 14px width before it narrows, so it stays small to keep the
    // free edge from dropping below the oven)
    open: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=door]",
            { scaleX: [1, 0.12, 0.12, 1], skewY: [0, 6, 6, 0] },
            { duration: seconds * 0.8, times: [0, 0.35, 0.6, 1], ease: ["easeOut", "linear", ease.in] },
          ),
          // the dish belongs to the oven, not the door: it is gone from the window while the door is open
          animate("[data-part=dish]", { opacity: [1, 0, 0, 1, 1] }, { duration: seconds, times: [0, 0.14, 0.64, 0.76, 1], ease: "easeOut" }),
          animate(
            "[data-part=inside]",
            { opacity: [0, 0, 1, 1, 0, 0], scale: [0.5, 0.5, 1.15, 1, 1, 1] },
            { duration: seconds, times: [0, 0.2, 0.28, 0.54, 0.62, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=microwave]",
            { x: [0, 0, -1, 0.7, -0.3, 0], rotate: [0, 0, -3, 2, -1, 0] },
            { duration: seconds, times: [0, 0.8, 0.86, 0.92, 0.96, 1], ease: "easeOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="microwave" style={pivot("50% 100%")}>
      {/* the oven box on two short feet; the control panel to the right of the door */}
      <path d="M2 4h20v15H2Z" />
      <path d="M6 19v2M18 19v2" />
      <g stroke={slot.accent}>
        <path data-part="button" d="M19 8v2" style={pivot("50% 50%")} />
        <path data-part="button" d="M19 13v3" style={pivot("50% 50%")} />
      </g>
      <g data-part="door" style={pivot("0% 50%")}>
        {/* the whole door is the window; a dish on the turntable is seen through it, and steams */}
        <path d="M2 4h14v15H2Z" />
        <path data-part="steam" d="M9.5 10 8.5 9 9.5 8 8.5 7" stroke={slot.accent} style={flash("50% 100%")} />
        <path data-part="dish" d={DISH} fill={slot.accent} stroke="none" style={pivot("50% 50%")} />
      </g>
      {/* the same dish, standing in the oven once the door is out of the way */}
      <path data-part="inside" d={DISH} fill={slot.accent} stroke="none" style={flash("50% 100%")} />
    </g>
  ),
})
