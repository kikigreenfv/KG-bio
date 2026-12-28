import { explorations, featuredExploration as f } from "@/lib/kg27/content"
import { Container, Label, SectionHead, TextLink, Verify } from "./primitives"
import { Reveal } from "./reveal"

export function Exploring({ review }: { review: boolean }) {
  return (
    <section id="exploring" aria-labelledby="exploring-title" className="scroll-mt-16 py-28 md:py-40">
      <Container>
        <SectionHead id="exploring" title="Things I'm exploring" aside="Projects, writing, experiments, questions" />
        <Reveal>
          <p className="mt-10 max-w-xl text-pretty font-serif text-[1.35rem] italic leading-relaxed text-ink/75">
            A working collection of what has my attention outside the day to day, added to as things take shape.
          </p>
        </Reveal>

        <article aria-labelledby="featured-title" className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:items-center md:gap-10">
          <Reveal className="md:col-span-6">
            {f.media && (
              <figure className="flex flex-col gap-4">
                <div className="relative overflow-hidden rounded-sm shadow-[0_40px_80px_-40px_rgba(48,17,17,0.45)]">
                  <video
                    className="block aspect-[1080/1250] w-full object-cover"
                    src={f.media.video}
                    poster={f.media.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={f.media.alt}
                  />
                </div>
                <figcaption className="flex items-baseline justify-between gap-4">
                  <span className="font-serif text-lg italic text-ink/70">Artwork from the project</span>
                  <Label className="text-ink/55">Good day, 2046</Label>
                </figcaption>
              </figure>
            )}
          </Reveal>

          <Reveal delay={150} className="flex flex-col gap-7 md:col-span-5 md:col-start-8">
            <div className="flex items-center gap-3">
              <Label>Featured {f.kind.toLowerCase()}</Label>
              {f.credit && <span className="font-serif text-lg italic text-ink/60">{f.credit}</span>}
            </div>
            <h3
              id="featured-title"
              className="text-balance font-serif text-[clamp(2.8rem,6vw,4.8rem)] font-light leading-[0.98] tracking-[-0.025em] text-ink"
            >
              A Future <em className="italic text-wine">Worth</em> Building
            </h3>
            <p className="text-pretty font-serif text-[1.3rem] leading-relaxed text-ink">{f.body}</p>
            {f.media?.caption && (
              <p className="border-l border-wine pl-5 font-serif text-2xl italic text-ink">
                {"\u201C"}
                {f.media.caption}
                {"\u201D"}
              </p>
            )}
            {f.href && <TextLink href={f.href}>{f.hrefLabel ?? "Visit"}</TextLink>}
            <Verify show={review} note={f.verify} />
          </Reveal>
        </article>

        {explorations.length > 0 && (
          <ul className="mt-24 flex flex-col md:mt-36">
            {explorations.map((e) => (
              <Reveal as="li" key={e.title} className="grid gap-8 border-t border-stone pt-10 md:grid-cols-12 md:gap-10">
                <div className="flex flex-col gap-3 md:col-span-4">
                  <Label>{e.kind}</Label>
                  <h3 className="font-serif text-3xl font-light leading-tight text-ink">{e.title}</h3>
                  <p className="font-serif text-lg italic leading-relaxed text-ink/70">{e.body}</p>
                  <Verify show={review} note={e.verify} />
                </div>
                {e.items && (
                  <ol className="flex flex-col md:col-span-7 md:col-start-6">
                    {e.items.map((q) => (
                      <li
                        key={q}
                        className="border-b border-stone py-5 font-serif text-[clamp(1.4rem,2.4vw,1.85rem)] font-light leading-snug text-ink last:border-b-0"
                      >
                        {q}
                      </li>
                    ))}
                  </ol>
                )}
                {e.href && (
                  <div className="md:col-span-7 md:col-start-6">
                    <TextLink href={e.href}>{e.hrefLabel ?? "Read"}</TextLink>
                  </div>
                )}
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </section>
  )
}
