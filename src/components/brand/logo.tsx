import Image from "next/image"
import Link from "next/link"

import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

/** ZUVĒ monogram and wordmark. `tone` picks the white or black artwork. */
export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <Link href="/" aria-label={`${siteConfig.name} home`} className={cn("block shrink-0", className)}>
      <Image
        src={tone === "light" ? "/images/brand/logo-white.png" : "/images/brand/logo-black.png"}
        alt=""
        width={176}
        height={176}
        priority
        className="size-full object-contain"
      />
    </Link>
  )
}
