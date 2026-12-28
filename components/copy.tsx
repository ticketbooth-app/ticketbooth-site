"use client"

import { useState } from "react"
import { Check, Copy } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"

export function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false)
  return (
    <Button
      variant="ghost" size="icon-sm" aria-label={done ? "Copied" : "Copy"} className="text-muted-foreground"
      onClick={() => navigator.clipboard.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1500) })}
    >
      {done ? <Check className="text-success" /> : <Copy />}
    </Button>
  )
}
