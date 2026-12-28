import { promises as fs } from "node:fs"
import path from "node:path"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/ssr"
import { Markdown } from "@/components/markdown"
import { installCommands, PAGES } from "@/lib/site"

export const dynamicParams = false
export const generateStaticParams = () => PAGES.map(({ slug }) => ({ slug }))

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return { title: PAGES.find((p) => p.slug === slug)?.title }
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params
  const at = PAGES.findIndex((p) => p.slug === slug)
  if (at < 0) notFound()
  const { title, icon: Icon } = PAGES[at]
  const source = await fs.readFile(path.join(process.cwd(), "content/docs", `${slug}.md`), "utf8")
  const [before, after] = [PAGES[at - 1], PAGES[at + 1]]
  return (
    <article className="flex flex-col gap-6">
      <h1 className="font-heading flex items-center gap-3 text-3xl font-extrabold tracking-tight">
        <Icon weight="duotone" className="text-brand size-9 shrink-0" aria-hidden /> {title}
      </h1>
      <Markdown text={source.replace("{{install}}", installCommands.join("\n"))} />
      <nav aria-label="Previous and next page" className="font-heading mt-6 flex justify-between gap-4 border-t pt-6 text-sm font-bold">
        {before ? <Link href={`/docs/${before.slug}/`} className="flex items-center gap-2"><ArrowLeft aria-hidden /> {before.title}</Link> : <span />}
        {after && <Link href={`/docs/${after.slug}/`} className="flex items-center gap-2 text-right">{after.title} <ArrowRight aria-hidden /></Link>}
      </nav>
    </article>
  )
}
