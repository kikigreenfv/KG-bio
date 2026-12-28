import { showUp } from "@/lib/kg27/content"
import { Container, SectionHead } from "./primitives"
import { Reveal } from "./reveal"

export function ShowUp() {
  return (
    <section id="show-up" aria-labelledby="show-up-title" className="mt-28 scroll-mt-16 bg-sand py-28 md:mt-40 md:py-40">
      <Container>
        <SectionHead id="show-up" title="How I show up" aside="On partnership" />

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-9">
            <p className="text-balance font-serif text-[clamp(2rem,4.4vw,3.4rem)] font-light leading-[1.1] tracking-[-0.012em] text-ink">
              {showUp.lead}
            </p>
          </Reveal>

          <div className="flex flex-col gap-8 md:col-span-6 md:col-start-4">
            <Reveal>
              <p className="text-pretty font-serif text-[1.35rem] leading-relaxed text-ink md:text-[1.45rem]">
                {showUp.leadRest}
              </p>
            </Reveal>
            <Reveal>
              <p className="text-pretty font-serif text-[1.35rem] leading-relaxed text-ink md:text-[1.45rem]">
                {showUp.second}
              </p>
            </Reveal>
            <Reveal>
              <p className="text-pretty font-serif text-[1.35rem] leading-relaxed text-ink md:text-[1.45rem]">
                {showUp.third}
              </p>
            </Reveal>
          </div>

          <Reveal className="md:col-span-8 md:col-start-5 md:mt-8">
            <p className="font-serif text-[clamp(2.2rem,5vw,3.8rem)] font-light italic leading-[1.05] text-wine">
              {showUp.close}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
