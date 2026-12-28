import Link from "next/link"
import { Info, LinkSimple } from "@phosphor-icons/react/ssr"
import ReactMarkdown from "react-markdown"
import rehypeSlug from "rehype-slug"
import remarkGfm from "remark-gfm"
import { Code } from "./code"
import { Kind } from "./types"

export function Markdown({ text }: { text: string }) {
  return (
    <div className="md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={{
          h2: ({ id, children }) => (
            <h2 id={id}><a href={`#${id}`} className="group">{children}<LinkSimple aria-hidden className="ml-2 inline size-4 opacity-0 group-hover:opacity-60" /></a></h2>
          ),
          a: ({ href = "", children }) => (href.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>),
          blockquote: ({ children }) => <aside><Info weight="fill" aria-hidden className="text-info mt-1 size-4 shrink-0" /><div>{children}</div></aside>,
          table: ({ children }) => <div className="overflow-x-auto rounded-lg border"><table>{children}</table></div>,
          pre: ({ children }) => <>{children}</>,
          code: ({ className, children }) => {
            const value = String(children)
            const lang = className?.replace("language-", "")
            if (lang || value.includes("\n")) return <Code lang={lang ?? "text"} code={value.replace(/\n$/, "")} />
            // `type:Bug` and `priority:High` render with the app's icons.
            const kind = value.match(/^(type|priority):(.+)$/)
            if (kind) return <Kind kind={kind[1] as "type" | "priority"} name={kind[2]} />
            return <code>{children}</code>
          },
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  )
}
