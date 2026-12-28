import {
  BracketsCurly, Database, DownloadSimple, FlowArrow, GearSix, GitBranch, Kanban, LinkSimple, Robot,
  ShieldCheck, SquaresFour, Terminal, Wrench,
} from "@phosphor-icons/react/ssr"

export const SITE = {
  name: "Ticketbooth",
  tagline: "Jira-style tickets that live in your repository",
  description:
    "File-based tickets as YAML in your repo, with a command line, a local web board and an MCP server for AI agents.",
  /** Set this once the repository is public. Links and clone commands appear with it. */
  repo: "",
  /** Set to true only after `npm view ticketbooth` shows your own package. */
  published: false,
}

export const installCommands = SITE.published
  ? ["npm install -g ticketbooth"]
  : [`git clone ${SITE.repo || "<repository-url>"} ticketbooth`, "cd ticketbooth", "pnpm install && pnpm build && npm link"]

export const DOCS = [
  { group: "Start here", pages: [
    { slug: "getting-started", title: "Getting started", icon: DownloadSimple },
    { slug: "tickets", title: "Tickets and files", icon: BracketsCurly },
  ] },
  { group: "Using it", pages: [
    { slug: "cli", title: "Command line", icon: Terminal },
    { slug: "web-app", title: "Web app", icon: Kanban },
    { slug: "workflow", title: "Workflow", icon: FlowArrow },
    { slug: "sprints-and-links", title: "Sprints and links", icon: LinkSimple },
    { slug: "import", title: "Importing markdown", icon: GitBranch },
  ] },
  { group: "Extending", pages: [
    { slug: "ai-agents", title: "AI agents and MCP", icon: Robot },
    { slug: "queries", title: "Queries and export", icon: Database },
    { slug: "settings", title: "Settings and branding", icon: GearSix },
  ] },
  { group: "Reference", pages: [
    { slug: "projects", title: "Project detection", icon: SquaresFour },
    { slug: "security", title: "Security", icon: ShieldCheck },
    { slug: "troubleshooting", title: "Troubleshooting", icon: Wrench },
  ] },
]

export const PAGES = DOCS.flatMap((g) => g.pages)
