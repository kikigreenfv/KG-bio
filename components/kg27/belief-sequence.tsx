"use client"

import { useEffect, useRef, useState } from "react"

/** Brings the belief nearest the middle of the viewport into focus and quiets the rest. */
export function BeliefSequence({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-belief]"))
    items.forEach((el, i) => el.setAttribute("data-active", i === 0 ? "true" : "false"))
    setReady(true)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            items.forEach((el) => el.setAttribute("data-active", el === entry.target ? "true" : "false"))
          }
        })
      },
      { rootMargin: "-38% 0px -38% 0px" },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} data-beliefs-ready={ready}>
      {children}
    </div>
  )
}
