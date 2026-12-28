import Link from "next/link"
import {
  ArrowRight, BookOpen, ChartLineDown, CloudSlash, Database, DownloadSimple, Files, FlowArrow, GitBranch, GitMerge, Kanban,
  LinkSimple, ListChecks, Lock, PaintBrush, Robot, Stack, Terminal, UserCircleMinus, UsersThree,
} from "@phosphor-icons/react/ssr"
import { Button } from "@/components/ui/button"
import { Code } from "@/components/code"
import { Shot } from "@/components/shot"
import { Kind, TYPES } from "@/components/types"
import { installCommands } from "@/lib/site"

const FEATURES = [
  [Kanban, "Board and backlog", "Drag cards as the workflow allows, plan sprints, select several tickets and move them at once."],
  [ChartLineDown, "Sprints and burndown", "Start and complete sprints, with a burndown in story points or ticket count."],
  [FlowArrow, "Your workflow", "Statuses, named transitions and rules in one JSON file per project."],
  [LinkSimple, "Linked tickets", "Blocks, depends on, duplicates and more. Blocked work is marked on the board."],
  [Database, "SQL over everything", "Query every project at once. Download CSV, JSON or the SQLite file."],
  [ListChecks, "Markdown import", "Turn the checklists you already have into epics, tickets and sub-tasks."],
  [Stack, "Knows your stack", "Flutter, Swift, Kotlin, Next.js, Python, Go, Rust, Unity and more."],
  [PaintBrush, "Your branding", "Set your name, logo and footer in one YAML file."],
] as const

const TICKET = `id: TRL-3
type: Story
status: In Progress
priority: Highest
title: Download a map region for offline use
storyPoints: 8
epic: TRL-1
links:
  - type: depends on
    id: TRL-4`

const Heading = ({ icon: Icon, title, children }: { icon: typeof Kanban; title: string; children: React.ReactNode }) => (
  <div className="flex max-w-2xl flex-col gap-3">
    <Icon weight="duotone" className="text-brand size-9" aria-hidden />
    <h2 className="font-heading text-3xl font-bold tracking-tight text-balance">{title}</h2>
    <p className="text-muted-foreground font-heading text-lg">{children}</p>
  </div>
)

export default function Home() {
  return (
    <main className="flex flex-col gap-24 pb-24">
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-4 pt-16 text-center md:pt-24">
        <p className="text-muted-foreground flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
          <Terminal className="text-brand" aria-hidden /> Free and open source · built for AI agents first
        </p>
        <h1 className="font-heading max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">
          Ticket tracking your AI agent can run
        </h1>
        <p className="text-muted-foreground font-heading max-w-2xl text-lg text-balance">
          Your agent picks the next task, reads the specs, moves the ticket and says what it did. You steer from a
          local board. Tickets are YAML files in your repository.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg"><Link href="/docs/getting-started/"><DownloadSimple data-icon="inline-start" /> Get started</Link></Button>
          <Button asChild size="lg" variant="outline"><a href="#how"><BookOpen data-icon="inline-start" /> How it works</a></Button>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {Object.keys(TYPES).map((t) => <li key={t}><Kind kind="type" name={t} /></li>)}
        </ul>
        <Shot name="board" alt="A sprint board with To Do, In Progress, In Review and Done columns" className="mt-4" />
      </section>

      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
        <Heading icon={Robot} title="Built for agents first">
          Over MCP an agent sets up the project, asks what is next, reads the PRD, follows your workflow and records its
          work. Move a card or leave a comment and it hears about it; the board animates whatever it does.
        </Heading>
        <div className="flex min-w-0 flex-col gap-3">
          <Code title="Connect Claude Code" code={"claude mcp add --scope user ticketbooth -- ticketbooth mcp\nticketbooth skill install"} />
          <p className="text-muted-foreground font-heading flex items-center gap-2 text-sm"><ArrowRight aria-hidden /> Any MCP client can run <code className="font-mono">ticketbooth mcp</code>.</p>
        </div>
      </section>

      <section id="how" className="mx-auto grid w-full max-w-6xl scroll-mt-20 items-center gap-10 px-4 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-6">
          <Heading icon={GitMerge} title="A ticket is a file">
            One YAML file per ticket, under <code className="font-mono text-base">.ticketbooth/</code>. Review ticket
            changes in the same pull request as the code. A SQLite copy makes search fast and can be deleted at any time.
          </Heading>
          <Code lang="yaml" title=".ticketbooth/tickets/offline-maps/TRL-3.yaml" code={TICKET} />
        </div>
        <Shot name="ticket" alt="A ticket with description, comments, details and linked tickets" />
      </section>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4">
        <Heading icon={Kanban} title="Planning without the platform">The parts of Jira a small team actually uses.</Heading>
        <ul className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(([Icon, title, text]) => (
            <li key={title} className="bg-background flex flex-col gap-2 p-5">
              <Icon weight="duotone" className="text-brand size-7" aria-hidden />
              <h3 className="font-heading font-bold">{title}</h3>
              <p className="text-muted-foreground font-heading text-sm">{text}</p>
            </li>
          ))}
        </ul>
        <div className="grid gap-6 md:grid-cols-2">
          <Shot name="backlog" alt="The backlog with an active sprint" />
          <Shot name="summary" alt="Project summary with a burndown chart" />
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-6">
          <Heading icon={Files} title="Your specs, beside the work">
            The PRD, architecture notes, UI spec and plans already in your project are found, grouped and readable on its
            Info tab. Nothing to import or configure.
          </Heading>
          <Button asChild variant="outline" className="self-start"><Link href="/docs/specs/">Which files are loaded <ArrowRight data-icon="inline-end" /></Link></Button>
        </div>
        <Shot name="info" alt="A project's Info tab listing its PRD, architecture and UI spec documents" />
      </section>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4">
        <Heading icon={Lock} title="What it is not">Worth knowing before you choose it.</Heading>
        <ul className="font-heading grid gap-6 md:grid-cols-3">
          {([
            [CloudSlash, "No hosted service", "The board runs on your machine at 127.0.0.1. Nothing is uploaded."],
            [UserCircleMinus, "No accounts or permissions", "Anyone with the repository can change tickets, like any other file."],
            [UsersThree, "Not live multi-user", "Teammates see your changes when you commit and push them."],
          ] as const).map(([Icon, title, text]) => (
            <li key={title} className="flex gap-3">
              <Icon weight="duotone" className="text-muted-foreground size-7 shrink-0" aria-hidden />
              <div><h3 className="font-bold">{title}</h3><p className="text-muted-foreground text-sm">{text}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4">
        <h2 className="font-heading flex items-center justify-center gap-2 text-2xl font-bold"><GitBranch className="text-brand" aria-hidden /> Try it on one project</h2>
        <Code title="Install (Node.js 22.18 or later)" code={installCommands.join("\n")} />
        <Code title="In your project" code={"claude mcp add --scope user ticketbooth -- ticketbooth mcp\nticketbooth init\nticketbooth"} />
        <Button asChild size="lg" className="self-center"><Link href="/docs/getting-started/">Read the docs <ArrowRight data-icon="inline-end" /></Link></Button>
      </section>
    </main>
  )
}
