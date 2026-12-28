import {
  BracketsCurly, Database, Files, Lightbulb, Question, Sliders, Stack, UsersThree, DownloadSimple, FlowArrow, GearSix, GitBranch, Kanban, LinkSimple, Robot,
  ShieldCheck, SquaresFour, Terminal, Wrench,
} from "@phosphor-icons/react/ssr"

export const SITE = {
  name: "Ticketbooth",
  tagline: "Jira-style tickets that live in your repository",
  description:
    "Agent-first ticket tracking: AI agents work tickets kept as YAML in your repo, and you steer from a local board.",
  /** Set this once the repository is public. Links and clone commands appear with it. */
  repo: "https://github.com/ticketbooth-app/ticketbooth",
  /** Set to true only after `npm view @ticketbooth-app/ticketbooth` shows your own package. */
  published: false,
}

export const installCommands = SITE.published
  ? ["npm install -g @ticketbooth-app/ticketbooth"]
  : [`git clone ${SITE.repo || "<repository-url>"} ticketbooth`, "cd ticketbooth", "pnpm install && pnpm build && npm link"]

export const DOCS = [
  { group: "Start here", pages: [
    { slug: "getting-started", title: "Getting started", icon: DownloadSimple },
    { slug: "ai-agents", title: "AI agents and MCP", icon: Robot },
    { slug: "tickets", title: "Tickets and files", icon: BracketsCurly },
  ] },
  { group: "Guides", pages: [
    { slug: "multiple-projects", title: "Multiple projects", icon: Stack },
    { slug: "teams", title: "Working in a team", icon: UsersThree },
    { slug: "recipes", title: "Everyday recipes", icon: Lightbulb },
  ] },
  { group: "Using it", pages: [
    { slug: "cli", title: "Command line", icon: Terminal },
    { slug: "web-app", title: "Web app", icon: Kanban },
    { slug: "workflow", title: "Workflow", icon: FlowArrow },
    { slug: "sprints-and-links", title: "Sprints and links", icon: LinkSimple },
    { slug: "specs", title: "Specs and documents", icon: Files },
    { slug: "import", title: "Importing markdown", icon: GitBranch },
  ] },
  { group: "Extending", pages: [
    { slug: "queries", title: "Queries and export", icon: Database },
    { slug: "settings", title: "Settings and branding", icon: GearSix },
  ] },
  { group: "Reference", pages: [
    { slug: "config", title: "config.json", icon: Sliders },
    { slug: "projects", title: "Project detection", icon: SquaresFour },
    { slug: "security", title: "Security", icon: ShieldCheck },
    { slug: "troubleshooting", title: "Troubleshooting", icon: Wrench },
    { slug: "faq", title: "Questions", icon: Question },
  ] },
]

export const PAGES = DOCS.flatMap((g) => g.pages)
