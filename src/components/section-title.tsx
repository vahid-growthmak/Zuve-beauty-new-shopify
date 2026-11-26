import { cn } from "@/lib/utils"

/**
 * The template's two-part heading: an uppercase sans line over an italic serif
 * line ("EXPLORE / pure potency"). `size="md"` is the smaller carousel variant.
 */
export function SectionTitle({
  top,
  bottom,
  as: Tag = "h2",
  size = "lg",
  align = "left",
  className,
}: {
  top: React.ReactNode
  bottom: React.ReactNode
  as?: "h1" | "h2" | "h3"
  size?: "lg" | "md"
  align?: "left" | "center"
  className?: string
}) {
  return (
    <Tag className={cn(align === "center" && "text-center", className)}>
      <span className={cn("block", size === "lg" ? "text-h1" : "text-h2")}>{top}</span>
      <span className={cn("block", size === "lg" ? "text-serif-xl" : "text-serif-lg")}>{bottom}</span>
    </Tag>
  )
}
