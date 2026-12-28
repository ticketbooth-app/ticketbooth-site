import Link from "next/link"
import { BookOpen, GithubLogo, Scales, ShieldCheck, Ticket } from "@phosphor-icons/react/ssr"
import { Button } from "@/components/ui/button"
import { SITE } from "@/lib/site"
import { BixfloSignature } from "./bixflo-branding"
import { ThemeToggle } from "./theme-toggle"

export function Header() {
  return (
    <header className="bg-background/85 sticky top-0 z-30 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4">
        <Link href="/" className="font-heading flex items-center gap-2 text-base font-bold">
          <Ticket weight="fill" className="text-brand size-6" aria-hidden /> {SITE.name}
        </Link>
        <span className="flex-1" />
        <Button asChild variant="ghost"><Link href="/docs/getting-started/"><BookOpen data-icon="inline-start" /> Docs</Link></Button>
        {SITE.repo && <Button asChild variant="ghost" size="icon"><a href={SITE.repo} aria-label="Source code"><GithubLogo /></a></Button>}
        <ThemeToggle />
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="border-t">
      <div className="text-muted-foreground mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-10 text-sm">
        <ul className="flex flex-wrap gap-5">
          <li><Link href="/docs/getting-started/" className="hover:text-foreground flex items-center gap-1.5"><BookOpen aria-hidden /> Documentation</Link></li>
          <li><Link href="/docs/security/" className="hover:text-foreground flex items-center gap-1.5"><ShieldCheck aria-hidden /> Security</Link></li>
          <li className="flex items-center gap-1.5"><Scales aria-hidden /> MIT licensed</li>
          {SITE.repo && <li><a href={SITE.repo} className="hover:text-foreground flex items-center gap-1.5"><GithubLogo aria-hidden /> Source</a></li>}
        </ul>
        <a href="https://bixflo.com">
          <span className="dark:hidden"><BixfloSignature height={22} className="text-xs" /></span>
          <span className="hidden dark:inline"><BixfloSignature dark height={22} className="text-xs" /></span>
        </a>
      </div>
    </footer>
  )
}
