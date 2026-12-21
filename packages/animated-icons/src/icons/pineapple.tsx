"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    pineapple: "sprout" | "twirl" | "shake"
  }
}

/** 2 colors: fruit (primary), leaf crown (accent). */
export const Pineapple = createAnimatedIcon({
  name: "pineapple",
  category: "food",
  keywords: ["fruit", "tropical", "ananas", "hawaii", "summer", "pina colada", "welcome", "food"],
  slots: { primary: "fruit", accent: "leaf crown" },
  defaultVariant: "sprout",
  variants: {
    // the fruit squashes and boings back up; its crown clamps shut on the way down, then bursts open like a
    // firework and settles
    sprout: {
      duration: 1100,
      run: ({ animate, seconds }) => {
        const beat = {
          duration: seconds,
          times: [0, 0.2, 0.42, 0.62, 0.8, 1],
          ease: ["easeInOut", ease.out, "easeInOut", "easeInOut", "easeInOut"] as const,
        }
        return Promise.all([
          animate(
            "[data-part=pineapple]",
            { scaleY: [1, 0.8, 1.03, 0.95, 1.01, 1], scaleX: [1, 1.12, 0.94, 1.04, 0.99, 1] },
            { ...beat, ease: [...beat.ease] },
          ),
          animate("[data-part=leaf-l]", { rotate: [0, 34, -26, 12, -5, 0] }, { ...beat, ease: [...beat.ease] }),
          animate("[data-part=leaf-r]", { rotate: [0, -34, 26, -12, 5, 0] }, { ...beat, ease: [...beat.ease] }),
          animate("[data-part=leaf-m]", { scaleY: [1, 0.6, 1.08, 0.9, 1.03, 1] }, { ...beat, ease: [...beat.ease] }),
        ])
      },
    },
    // spun about its own core: the net of its rind and the crown swing round edge-on and back, twice, while
    // the outline holds still
    twirl: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=rind], [data-part=crown]",
          { scaleX: [1, 0, -1, 0, 1, 0, -1, 0, 1] },
          { duration: seconds, ease: "linear" },
        ),
    },
    // shaken like a maraca: quick beats from side to side, the crown whipping the other way
    shake: {
      duration: 1100,
      run: ({ animate, seconds }) => {
        const times = [0, 0.12, 0.26, 0.4, 0.54, 0.68, 0.84, 1]
        return Promise.all([
          animate("[data-part=pineapple]", { rotate: [0, -16, 14, -14, 12, -9, 4, 0] }, { duration: seconds, times, ease: "easeInOut" }),
          animate("[data-part=crown]", { skewX: [0, -22, 24, -22, 20, -14, 8, 0] }, { duration: seconds, times, ease: "easeInOut" }),
        ])
      },
    },
  },
  render: () => (
    <g data-part="pineapple" style={pivot("50% 100%")}>
      <path d="M8.5 9h7l3.5 4v5l-3.5 4h-7L5 18v-5Z" />
      {/* the net of the rind, its loose ends tucked under the outline */}
      <path
        data-part="rind"
        d="M6 15l6 6.5 6-6.5M8.5 9.5l8.5 9.2M15.5 9.5L7 18.7"
        style={pivot("50% 50%")}
      />
      <g data-part="crown" stroke={slot.accent} style={pivot("50% 100%")}>
        <path data-part="leaf-l" d="M12 8L7 6 5.5 3" style={pivot("100% 100%")} />
        <path data-part="leaf-m" d="M12 8V2" style={pivot("50% 100%")} />
        <path data-part="leaf-r" d="M12 8l5-2 1.5-3" style={pivot("0% 100%")} />
      </g>
    </g>
  ),
})
