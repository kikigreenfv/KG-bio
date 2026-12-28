import { beliefs, finalBelief } from "@/lib/kg27/content"
import { Container, SectionHead } from "./primitives"
import { BeliefSequence } from "./belief-sequence"
import { Reveal } from "./reveal"

const placements = [
  "md:col-span-10 md:col-start-1",
  "md:col-span-8 md:col-start-5",
  "md:col-span-9 md:col-start-2",
  "md:col-span-9 md:col-start-4",
]

export function Beliefs() {
  return (
    <section id="believe" aria-labelledby="believe-title" className="scroll-mt-16">
      <Container>
        <SectionHead id="believe" title="What I believe" aside="A short philosophy of investing" />
      </Container>

      <BeliefSequence>
        <Container>
          <ol className="flex flex-col gap-28 py-24 md:gap-44 md:py-40">
            {beliefs.map((b, i) => (
              <li key={b.theme} data-belief className="grid gap-6 md:grid-cols-12 md:gap-10">
                <div className={placements[i % placements.length]}>
                  <span className="font-label text-[0.68rem] font-medium uppercase tracking-[0.22em] text-wine">
                    {b.theme}
                  </span>
                  <p className="mt-5 text-balance font-serif text-[clamp(2rem,4.8vw,3.9rem)] font-light leading-[1.08] tracking-[-0.015em] text-ink">
                    {b.before}
                    <em className="font-normal italic text-wine">{b.emphasis}</em>
                    {b.after}
                  </p>
                  {b.coda && (
                    <p className="mt-6 max-w-xl text-pretty font-serif text-[1.35rem] italic leading-relaxed text-ink/80 md:ml-[12%]">
                      {b.coda}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </BeliefSequence>

      <div className="bg-wine text-paper">
        <Container className="flex flex-col gap-10 py-28 md:py-40">
          <Reveal>
            <span className="font-label text-[0.68rem] font-medium uppercase tracking-[0.22em] text-paper/70">
              {finalBelief.theme}
            </span>
          </Reveal>
          <Reveal delay={120}>
            <p className="font-serif text-[clamp(3.6rem,13vw,10.5rem)] font-light leading-[0.9] tracking-[-0.035em]">
              Fewer things,
              <br />
              <em className="pl-[0.6em] italic">better.</em>
            </p>
          </Reveal>
        </Container>
      </div>
    </section>
  )
}
