import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"

const icons = { left: ArrowLeft, right: ArrowRight, "up-right": ArrowUpRight }

/** Black circular arrow button used by the carousels (48px touch target on phones). */
export function ArrowButton({
  direction,
  className,
  ...props
}: React.ComponentProps<"button"> & { direction: keyof typeof icons }) {
  const Icon = icons[direction]
  return (
    <button
      type="button"
      className={cn(
        "grid size-12 shrink-0 place-items-center rounded-full bg-black text-white transition-transform hover:scale-105 active:scale-95 md:size-[50px]",
        className,
      )}
      {...props}
    >
      <Icon className="size-5" strokeWidth={1.75} aria-hidden />
    </button>
  )
}

/** Same look as ArrowButton, for links. */
export function ArrowCircle({ direction = "up-right", className }: { direction?: keyof typeof icons; className?: string }) {
  const Icon = icons[direction]
  return (
    <span
      className={cn(
        "grid size-12 shrink-0 place-items-center rounded-full bg-black text-white transition-transform group-hover:scale-105 md:size-[50px]",
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={1.75} aria-hidden />
    </span>
  )
}
