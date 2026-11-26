/**
 * Product names in the template's heading style: every word but the last in
 * uppercase sans, the last in italic serif ("CRIMSON / French").
 */
export function ProductName({
  name,
  as: Tag = "h2",
  className,
}: {
  name: string
  as?: "h1" | "h2" | "h3"
  className?: string
}) {
  const words = name.split(" ")
  const last = words.length > 1 ? words.pop() : undefined

  return (
    <Tag className={className}>
      <span className="text-h1 block max-md:text-[1.75rem] shorter:text-2xl">{words.join(" ")}</span>
      {last && <span className="text-serif-xl block max-md:text-[2.25rem] shorter:text-[1.875rem]">{last}</span>}
    </Tag>
  )
}
