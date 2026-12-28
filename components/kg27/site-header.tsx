"use client"

import { useEffect, useState } from "react"
import { profile, sections } from "@/lib/kg27/content"
import { cn } from "@/lib/utils"

export function SiteHeader({ review }: { review: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(window.scrollY > 24)
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-40% 0px -55% 0px" },
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled || open ? "bg-paper/90 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 md:px-10">
        <a href="#top" className="flex items-center gap-3 outline-none focus-visible:ring-1 focus-visible:ring-wine">
          <img src={profile.mark || "/placeholder.svg"} alt="" className="size-8 rounded-full object-cover" />
          <span
            className={cn(
              "font-serif text-lg tracking-tight text-ink transition-opacity duration-500",
              scrolled ? "opacity-100" : "opacity-0",
            )}
          >
            {profile.name}
          </span>
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "true" : undefined}
                  className={cn(
                    "font-label text-[0.66rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300 hover:text-wine",
                    active === s.id ? "text-wine" : "text-ink/55",
                  )}
                >
                  {s.label}
                </a>
              </li>
            ))}
            {review && (
              <li>
                <a
                  href="#review-notes"
                  className="font-label text-[0.66rem] font-medium uppercase tracking-[0.18em] text-wine underline underline-offset-4"
                >
                  Review notes
                </a>
              </li>
            )}
          </ul>
        </nav>

        <button
          type="button"
          className="font-label text-[0.66rem] font-medium uppercase tracking-[0.18em] text-wine md:hidden"
          aria-expanded={open}
          aria-controls="mobile-contents"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Contents"}
        </button>
      </div>

      {open && (
        <nav id="mobile-contents" aria-label="Sections" className="border-t border-stone md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-serif text-2xl text-ink"
                >
                  {s.label}
                </a>
              </li>
            ))}
            {review && (
              <li>
                <a href="#review-notes" onClick={() => setOpen(false)} className="block py-3 font-serif text-2xl italic text-wine">
                  Review notes
                </a>
              </li>
            )}
          </ul>
        </nav>
      )}

      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-px origin-left bg-wine"
        style={{ width: "100%", transform: `scaleX(${progress})` }}
      />
    </header>
  )
}
