"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { DOCS } from "@/lib/site"
import { cn } from "@/lib/utils"

export function DocsNav() {
  const path = usePathname()
  return (
    <nav aria-label="Documentation" className="font-heading flex flex-col gap-5">
      {DOCS.map(({ group, pages }) => (
        <div key={group} className="flex flex-col gap-0.5">
          <p className="text-muted-foreground px-2 pb-1 text-xs font-bold tracking-wide uppercase">{group}</p>
          {pages.map(({ slug, title, icon: Icon }) => {
            const on = path.replace(/\/$/, "") === `/docs/${slug}`
            return (
              <Link key={slug} href={`/docs/${slug}/`} aria-current={on ? "page" : undefined}
                className={cn("flex items-center gap-2 rounded-md px-2 py-1.5 text-sm", on ? "bg-muted font-bold" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground")}>
                <Icon weight={on ? "fill" : "regular"} className={cn("size-4 shrink-0", on && "text-brand")} aria-hidden /> {title}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
