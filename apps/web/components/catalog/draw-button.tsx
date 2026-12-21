"use client"

import { PenLine } from "lucide-react"
import { useRef, type ComponentProps } from "react"

import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { useMedia } from "@/lib/use-media"
import { cn } from "@/lib/utils"

import { DrawingThumbnail, DrawPad } from "./draw-pad"

const TITLE = "Draw the icon you're after"

/**
 * The button beside the search box, and the drawing sheet it opens: a popover, or a drawer on a phone.
 * The drawing outlives the sheet: closing it leaves the matches in the grid, and the button wears the drawing.
 */
export function DrawButton({
  open,
  onOpenChange,
  ...pad
}: { open: boolean; onOpenChange: (open: boolean) => void } & Omit<ComponentProps<typeof DrawPad>, "onDone">) {
  const phone = useMedia("(max-width: 639px)", false)
  // focus the sheet itself: with Undo and Clear off, the first thing to focus is the credit link
  const sheet = useRef<HTMLDivElement>(null)
  const drawn = pad.strokes.length > 0

  const button = (
    <Button
      variant={drawn ? "outline" : "default"}
      className={cn("h-12 gap-2 px-4 text-base [&_svg:not([class*='size-'])]:size-5", drawn && "border-[var(--keyline)]")}
    />
  )
  const label = drawn ? (
    <>
      <DrawingThumbnail strokes={pad.strokes} className="size-6" />
      <span>
        Edit<span className="sr-only sm:not-sr-only"> drawing</span>
      </span>
    </>
  ) : (
    <>
      <PenLine /> Draw it
    </>
  )

  if (phone) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle>
        <DrawerTrigger render={button}>{label}</DrawerTrigger>
        <DrawerContent
          ref={sheet}
          initialFocus={sheet}
          className="[&_[data-slot=drawer-swipe-handle]]:after:bg-muted-foreground/50"
        >
          <DrawerHeader>
            <DrawerTitle>{TITLE}</DrawerTitle>
          </DrawerHeader>
          <div className="overflow-y-auto p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <DrawPad {...pad} onDone={() => onOpenChange(false)} />
          </div>
        </DrawerContent>
      </Drawer>
    )
  }

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger render={button}>{label}</PopoverTrigger>
      <PopoverContent ref={sheet} initialFocus={sheet} align="end" sideOffset={12} className="w-72 p-3">
        <PopoverTitle>{TITLE}</PopoverTitle>
        <DrawPad {...pad} />
      </PopoverContent>
    </Popover>
  )
}
