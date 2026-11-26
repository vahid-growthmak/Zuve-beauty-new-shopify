// Outline icons for the five nail shapes (sitemap 1.5: "visual shape icons").

const paths: Record<string, string> = {
  Almond: "M20 3C29 11 33 24 33 38V57H7V38C7 24 11 11 20 3Z",
  Square: "M8 5H32C32.6 5 33 5.4 33 6V57H7V6C7 5.4 7.4 5 8 5Z",
  Coffin: "M13 3H27L33 30V57H7V30L13 3Z",
  Oval: "M7 22C7 10 13 3 20 3C27 3 33 10 33 22V57H7V22Z",
  Squoval: "M7 15C7 7 10 5 17 5H23C30 5 33 7 33 15V57H7V15Z",
}

export function NailShapeIcon({ shape, className }: { shape: string; className?: string }) {
  const d = paths[shape]
  if (!d) return null
  return (
    <svg viewBox="0 0 40 60" fill="none" aria-hidden className={className}>
      <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M7 49C13 46 27 46 33 49" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    </svg>
  )
}
