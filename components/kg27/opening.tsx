import { opening, profile } from "@/lib/kg27/content"
import { Container, Label } from "./primitives"
import { Reveal } from "./reveal"

export function Opening() {
  return (
    <section id="top" aria-labelledby="name" className="pb-28 pt-28 md:pb-44 md:pt-36">
      <Container>
        <Reveal>
          <div className="flex items-center gap-4">
            <Label>{profile.role}</Label>
            <span aria-hidden className="h-px flex-1 bg-stone" />
            <Label className="hidden text-ink/60 md:inline">
              {profile.place}, {profile.edition}
            </Label>
          </div>
          <h1
            id="name"
            className="mt-10 font-serif text-[clamp(4.25rem,15vw,11.5rem)] font-light leading-[0.86] tracking-[-0.035em] text-ink"
          >
            Kirsten
            <br />
            <span className="md:pl-[0.9em]">Green</span>
          </h1>
        </Reveal>

        <div className="mt-20 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
          <Reveal delay={150} className="md:col-span-10">
            <p className="text-balance font-serif text-[clamp(2.1rem,5.2vw,4.1rem)] font-light leading-[1.08] tracking-[-0.015em] text-ink">
              {opening.lead}
            </p>
          </Reveal>

          <Reveal delay={250} className="md:col-span-6 md:col-start-2">
            <p className="text-pretty font-serif text-[1.35rem] leading-relaxed text-ink md:text-[1.45rem]">
              {opening.leadRest}
            </p>
          </Reveal>

          <Reveal className="md:col-span-6 md:col-start-6 md:mt-10">
            <p className="text-pretty font-serif text-[1.35rem] leading-relaxed text-ink md:text-[1.45rem]">
              {opening.second}
            </p>
          </Reveal>

          <Reveal className="md:col-span-8 md:col-start-3 md:mt-16">
            <div className="flex gap-6 border-t border-stone pt-10">
              <span aria-hidden className="font-serif text-5xl leading-none text-wine">
                {"\u201C"}
              </span>
              <p className="text-balance font-serif text-[clamp(1.6rem,3.2vw,2.35rem)] font-light italic leading-snug text-ink">
                {opening.close}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
