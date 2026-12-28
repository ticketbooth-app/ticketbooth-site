import { cn } from "@/lib/utils"

/** A screenshot of the app, matching the visitor's theme. */
export function Shot({ name, alt, height = 900, className }: { name: string; alt: string; height?: number; className?: string }) {
  return (
    <div className={cn("bg-card overflow-hidden rounded-xl border shadow-xl", className)}>
      {(["light", "dark"] as const).map((mode) => (
        // eslint-disable-next-line @next/next/no-img-element -- static export, already sized
        <img key={mode} src={`${process.env.NEXT_PUBLIC_BASE_PATH}/screens/${name}-${mode}.png`} alt={alt} width={1440} height={height} loading="lazy"
          className={cn("h-auto w-full", mode === "light" ? "dark:hidden" : "hidden dark:block")} />
      ))}
    </div>
  )
}
