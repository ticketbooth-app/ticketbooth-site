import { BracketsCurly, FileText, Terminal } from "@phosphor-icons/react/ssr"
import hljs from "highlight.js/lib/common"
import { CopyButton } from "./copy"

const ICONS = { sh: Terminal, yaml: FileText, json: BracketsCurly, sql: FileText }
const LABELS = { sh: "Terminal", yaml: "YAML", json: "JSON", sql: "SQL", md: "Markdown" }

export function Code({ code, lang = "sh", title }: { code: string; lang?: string; title?: string }) {
  // highlight.js escapes the code it is given; a language it does not know stays plain.
  const html = hljs.getLanguage(lang) && lang !== "text" ? hljs.highlight(code, { language: lang }).value : null
  const Icon = ICONS[lang as keyof typeof ICONS] ?? FileText
  return (
    <figure className="bg-card min-w-0 overflow-hidden rounded-lg border shadow-xs">
      <figcaption className="text-muted-foreground flex items-center gap-2 border-b py-1 pr-1 pl-3 text-xs">
        <Icon className="size-3.5" aria-hidden />
        <span className="flex-1 truncate">{title ?? LABELS[lang as keyof typeof LABELS] ?? "Text"}</span>
        <CopyButton text={code} />
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">{html === null ? <code>{code}</code> : <code dangerouslySetInnerHTML={{ __html: html }} />}</pre>
    </figure>
  )
}
