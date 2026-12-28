import { List } from "@phosphor-icons/react/ssr"
import { DocsNav } from "@/components/docs-nav"

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-[14rem_minmax(0,1fr)]">
      <details className="rounded-lg border p-3 md:hidden">
        <summary className="font-heading flex items-center gap-2 text-sm font-bold"><List aria-hidden /> All pages</summary>
        <div className="pt-3"><DocsNav /></div>
      </details>
      <div className="hidden md:block"><div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto"><DocsNav /></div></div>
      <main className="min-w-0 max-w-3xl">{children}</main>
    </div>
  )
}
