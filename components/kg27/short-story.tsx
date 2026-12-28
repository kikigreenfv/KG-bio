import { personal, prompts } from "@/lib/kg27/content"
import { Container, SectionHead } from "./primitives"
import { Reveal } from "./reveal"

export function ShortStory({ review }: { review: boolean }) {
  return (
    <section id="short-story" aria-labelledby="short-story-title" className="scroll-mt-16 pb-28 md:pb-40">
      <Container>
        <div className="rounded-sm bg-sand px-6 py-16 md:px-16 md:py-24">
          <SectionHead id="short-story" title="The short story" aside="In a few words" />

          <dl className="mt-12 md:mt-16">
            {prompts.map((p) => (
              <div
                key={p.label}
                className="group grid gap-1 border-b border-stone py-5 transition-colors duration-300 last:border-b-0 md:grid-cols-[16rem_1fr] md:gap-10"
              >
                <dt className="font-label text-[0.68rem] font-medium uppercase tracking-[0.16em] text-wine md:pt-2">
                  {p.label}
                  {review && p.added && <span className="ml-2 normal-case tracking-normal text-wine/70">(new)</span>}
                </dt>
                <dd className="font-serif text-[1.4rem] leading-snug text-ink transition-transform duration-500 group-hover:translate-x-1 md:text-[1.55rem]">
                  {p.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-24 grid gap-12 md:mt-32 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-4">
            <h3 className="font-serif text-[clamp(2.4rem,5vw,3.6rem)] font-light italic leading-none text-wine">Also</h3>
          </Reveal>
          <ul className="flex flex-col gap-6 md:col-span-7 md:col-start-6">
            {personal.map((line, i) => (
              <Reveal as="li" key={line.text} delay={i * 90}>
                <p className="text-pretty font-serif text-[1.5rem] font-light leading-snug text-ink md:text-[1.75rem]">
                  {line.text}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
