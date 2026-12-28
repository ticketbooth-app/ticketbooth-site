import hljs from "highlight.js/lib/common"

// highlight.js's own shell grammar leaves a line like `ticketbooth move API-1 Done` uncoloured,
// and most blocks here are such commands.
hljs.registerLanguage("sh", () => ({
  name: "Terminal",
  contains: [
    { scope: "comment", match: /(?<=^|\s)#.*$/ },
    { scope: "string", begin: /"/, end: /"/, contains: [{ begin: /\\./ }] },
    { scope: "string", begin: /'/, end: /'/ },
    { scope: "variable", match: /\$\{?\w+\}?|\b[A-Z][A-Z0-9_]+(?==)/ },
    { scope: "attr", match: /(?<=\s)--?[A-Za-z][\w-]*/ },
    { scope: "keyword", match: /(?<=^\s*|;\s*)(?:for|do|done|if|then|fi)\b/ },
    { match: [/\bticketbooth/, /[ \t]+/, /[a-z]+(?![\w./-])/], scope: { 1: "title", 3: "keyword" } },
    // The command name: first word of a line, or after a pipe, `&&` or `;`.
    { scope: "title", match: /(?<=^\s*|(?:\||&&|;)[ \t]*|[A-Z_]+=\S+[ \t]+)[a-z][\w.-]*(?![\w=/-])/ },
  ],
}))

/** Escaped HTML with highlight classes, or null for a language that stays plain. */
export const highlight = (code: string, language: string) =>
  language !== "text" && hljs.getLanguage(language) ? hljs.highlight(code, { language }).value : null
