"use client"

import { useState } from "react"
import { appearances } from "@/lib/kg27/content"
import { cn } from "@/lib/utils"
import { Container, SectionHead, Verify } from "./primitives"

const firstWithImage = Math.max(
  0,
  appearances.findIndex((a) => a.image),
)

export function Conversations({ review }: { review: boolean }) {
  const [active, setActive] = useState(firstWithImage)

  return (
    <section id="conversations" aria-labelledby="conversations-title" className="scroll-mt-16 pb-28 md:pb-40">
      <Container>
        <SectionHead id="conversations" title="Selected writing & conversations" aside="On record" />

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-10">
          <ul className="flex flex-col md:col-span-7">
            {appearances.map((a, i) => {
              const content = (
                <>
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="font-label text-[0.68rem] font-medium uppercase tracking-[0.16em] text-wine">
                      {a.outlet}
                    </span>
                    <span className="font-serif text-base italic text-ink/55">{a.format}</span>
                  </span>
                  <span
                    className={cn(
                      "mt-2 block text-balance font-serif text-[clamp(1.6rem,3vw,2.3rem)] font-light leading-[1.12] transition-colors duration-300",
                      active === i ? "text-wine" : "text-ink",
                    )}
                  >
                    {a.title}
                    {a.href && (
                      <span
                        aria-hidden
                        className={cn(
                          "ml-3 inline-block text-[0.6em] transition-all duration-500",
                          active === i ? "translate-x-1 opacity-100" : "opacity-0",
                        )}
                      >
                        {"\u2197"}
                      </span>
                    )}
                  </span>
                  {a.image && (
                    <img
                      src={a.image || "/placeholder.svg"}
                      alt={a.alt ?? ""}
                      loading="lazy"
                      className="mt-5 aspect-[4/3] w-full rounded-sm object-cover md:hidden"
                    />
                  )}
                </>
              )
              const shared = {
                onMouseEnter: () => a.image && setActive(i),
                onFocus: () => a.image && setActive(i),
                className: "block py-7 outline-none focus-visible:bg-sand",
              }
              return (
                <li key={a.title} className="border-t border-stone last:border-b">
                  {a.href ? (
                    <a href={a.href} target="_blank" rel="noopener noreferrer" {...shared}>
                      {content}
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <div {...shared}>{content}</div>
                  )}
                  <Verify show={review} note={a.verify} />
                </li>
              )
            })}
          </ul>

          <div aria-hidden className="hidden md:col-span-5 md:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
                {appearances.map((a, i) =>
                  a.image ? (
                    <img
                      key={a.image}
                      src={a.image || "/placeholder.svg"}
                      alt=""
                      loading="lazy"
                      className={cn(
                        "absolute inset-0 size-full object-cover transition-all duration-700",
                        active === i ? "scale-100 opacity-100" : "scale-[1.03] opacity-0",
                      )}
                    />
                  ) : null,
                )}
              </div>
              <p className="mt-4 font-serif text-lg italic text-ink/60">{appearances[active]?.outlet}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
