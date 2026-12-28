import {
  BookmarkSimple, Bug, CaretDoubleDown, CaretDoubleUp, CaretDown, CaretUp, CheckSquare, Equals, Flask,
  Lightning, TreeStructure,
} from "@phosphor-icons/react/ssr"
import { cn } from "@/lib/utils"

// The same icons and colours the app uses.
export const TYPES = {
  Epic: [Lightning, "text-violet-500"], Story: [BookmarkSimple, "text-success"], Task: [CheckSquare, "text-info"],
  Bug: [Bug, "text-destructive"], Spike: [Flask, "text-warning"], "Sub-task": [TreeStructure, "text-muted-foreground"],
} as const
export const PRIORITIES = {
  Highest: [CaretDoubleUp, "text-destructive"], High: [CaretUp, "text-warning"], Medium: [Equals, "text-muted-foreground"],
  Low: [CaretDown, "text-info"], Lowest: [CaretDoubleDown, "text-muted-foreground"],
} as const

export function Kind({ kind, name, label = true }: { kind: "type" | "priority"; name: string; label?: boolean }) {
  const set: Record<string, readonly [typeof Bug, string]> = kind === "type" ? TYPES : PRIORITIES
  const [Icon, color] = set[name] ?? [CheckSquare, "text-info"]
  return (
    <span className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap">
      <Icon weight={kind === "type" ? "fill" : "bold"} className={cn("size-4 shrink-0", color)} aria-hidden />
      {label ? name : <span className="sr-only">{name}</span>}
    </span>
  )
}
