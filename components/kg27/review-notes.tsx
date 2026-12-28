import { collectFlags } from "@/lib/kg27/content"
import { Container } from "./primitives"

export function ReviewNotes() {
  const flags = collectFlags()
  return (
    <aside id="review-notes" aria-labelledby="review-notes-title" className="relative z-10 scroll-mt-16 bg-wine text-paper">
      <Container className="py-20">
        <h2 id="review-notes-title" className="font-label text-[0.68rem] font-medium uppercase tracking-[0.22em] text-paper/70">
          Review notes {"\u2014"} {flags.length} items to verify
        </h2>
        <p className="mt-4 max-w-2xl font-serif text-xl italic leading-relaxed text-paper/80">
          Factual claims were carried over unchanged. These are the ones that may be dated or need a second look before
          this goes live.
        </p>
        <ol className="mt-10 flex flex-col">
          {flags.map((f, i) => (
            <li key={`${f.where}-${i}`} className="grid gap-2 border-t border-paper/20 py-5 md:grid-cols-[16rem_1fr] md:gap-10">
              <span className="font-label text-xs font-medium uppercase tracking-[0.14em] text-paper/70">{f.where}</span>
              <span className="font-serif text-lg leading-relaxed">{f.note}</span>
            </li>
          ))}
        </ol>
      </Container>
    </aside>
  )
}
