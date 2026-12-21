"use client"

import { stagger } from "motion/react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    "layout-dashboard": "rebalance" | "flip" | "scroll"
  }
}

/**
 * Four tiles 7 wide, 4 apart: tall over short on the left, short over tall on the right, clockwise from
 * the lead tile. While they rebalance, each is swapped for the same outline in pieces: an outer bracket
 * that stays put, an inner bracket on the gap, and the two sides between them. So a tile grows by moving
 * pieces (the gap by 4, the sides by half of that) and its stroke stays 2px.
 */
const TILES = [
  { column: "left", y: 3, height: 9, outer: "M3 6.5V3h7v3.5", sides: "M3 6.5v2M10 6.5v2", inner: "M3 8.5V12h7V8.5" },
  { column: "right", y: 3, height: 5, outer: "M14 6.5V3h7v3.5", sides: "M14 4.5v2M21 4.5v2", inner: "M14 4.5V8h7V4.5" },
  { column: "right", y: 12, height: 9, outer: "M14 17.5V21h7v-3.5", sides: "M14 15.5v2M21 15.5v2", inner: "M14 15.5V12h7v3.5" },
  { column: "left", y: 16, height: 5, outer: "M3 17.5V21h7v-3.5", sides: "M3 17.5v2M10 17.5v2", inner: "M3 19.5V16h7v3.5" },
] as const

/** 2 colors: tiles (primary), the lead tile (accent). */
export const LayoutDashboard = createAnimatedIcon({
  name: "layout-dashboard",
  family: "layout",
  category: "layout",
  keywords: ["dashboard", "widgets", "overview", "home", "admin", "tiles", "bento", "panels"],
  slots: { primary: "tiles", accent: "lead tile" },
  defaultVariant: "rebalance",
  variants: {
    // the gaps slide past each other, so tall tiles turn short and short ones tall, then slide back
    rebalance: {
      duration: 1200,
      run: ({ animate, seconds }) => {
        const slide = (part: string, by: number) =>
          animate(
            `[data-part=${part}]`,
            { y: [0, by, by, 0] },
            { duration: seconds, times: [0, 0.38, 0.55, 1], ease: [ease.inOut, "linear", ease.inOut] },
          )
        // swap the whole tiles for their pieces on the first frame and back on the last
        const swap = { duration: seconds, times: [0, 0.001, 0.999, 1], ease: [snap, "linear" as const, snap] }
        return Promise.all([
          animate("[data-part=whole]", { opacity: [1, 0, 0, 1] }, swap),
          animate("[data-part=pieces]", { opacity: [0, 1, 1, 0] }, swap),
          slide("left-inner", -4),
          slide("left-sides", -2),
          slide("right-inner", 4),
          slide("right-sides", 2),
        ])
      },
    },
    // the tiles turn over one after another, clockwise from the lead tile, like cards showing new numbers
    flip: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=tile]",
          { scaleX: [1, 0, 1.08, 1], skewY: [0, 14, 0, 0] },
          {
            duration: seconds * 0.55,
            times: [0, 0.4, 0.8, 1],
            ease: ["easeIn", "easeOut", "easeInOut"],
            delay: stagger(seconds * 0.15),
          },
        ),
    },
    // the columns roll past each other, the left one up and the right one down, and come round again
    scroll: {
      clip: true,
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all(
          (["left", "right"] as const).map((column, i) => {
            const by = column === "left" ? -22 : 22
            return animate(
              `[data-part=${column}]`,
              { y: [0, by, -by, 0] },
              {
                duration: seconds * 0.88,
                delay: seconds * 0.12 * i,
                times: [0, 0.4, 0.401, 1],
                ease: ["easeIn", snap, ease.overshoot],
              },
            )
          }),
        ),
    },
  },
  render: () => (
    <>
      {(["left", "right"] as const).map((column) => (
        <g key={column} data-part={column}>
          {TILES.map((tile, i) =>
            tile.column === column ? (
              <g key={i} data-part="tile" stroke={i === 0 ? slot.accent : undefined} style={pivot("50% 50%")}>
                <rect data-part="whole" x={column === "left" ? 3 : 14} y={tile.y} width="7" height={tile.height} />
                <g data-part="pieces" style={flash()}>
                  <path d={tile.outer} />
                  <path data-part={`${column}-sides`} d={tile.sides} />
                  <path data-part={`${column}-inner`} d={tile.inner} />
                </g>
              </g>
            ) : null,
          )}
        </g>
      ))}
    </>
  ),
})
