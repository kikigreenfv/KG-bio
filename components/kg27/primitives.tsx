import { cn } from "@/lib/utils"

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-6 md:px-10", className)}>{children}</div>
}

export function SectionHead({
  id,
  title,
  aside,
  tone = "ink",
}: {
  id: string
  title: string
  aside?: string
  tone?: "ink" | "paper"
}) {
  return (
    <div className="flex items-center gap-5">
      <h2
        id={`${id}-title`}
        className={cn(
          "font-label text-[0.68rem] font-medium uppercase tracking-[0.22em]",
          tone === "ink" ? "text-wine" : "text-paper",
        )}
      >
        {title}
      </h2>
      <span aria-hidden className={cn("h-px flex-1", tone === "ink" ? "bg-stone" : "bg-paper/25")} />
      {aside && (
        <span
          className={cn(
            "hidden font-serif text-base italic md:block",
            tone === "ink" ? "text-ink/60" : "text-paper/70",
          )}
        >
          {aside}
        </span>
      )}
    </div>
  )
}

export function Label({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("font-label text-[0.68rem] font-medium uppercase tracking-[0.16em] text-wine", className)}>
      {children}
    </span>
  )
}

export function Verify({ show, note }: { show: boolean; note?: string }) {
  if (!show || !note) return null
  return (
    <span className="mt-2 block border-l border-wine pl-3 font-label text-xs leading-relaxed text-wine">
      <span className="font-medium uppercase tracking-[0.14em]">Verify </span>
      {note}
    </span>
  )
}

export function TextLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  const external = href.startsWith("http")
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group relative inline-flex items-baseline gap-2 font-label text-[0.7rem] font-medium uppercase tracking-[0.16em] text-wine outline-none",
        className,
      )}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px] group-focus-visible:bg-[length:100%_1px]">
        {children}
      </span>
      {external && (
        <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
          {"\u2192"}
        </span>
      )}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  )
}
