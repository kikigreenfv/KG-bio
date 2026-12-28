import { companies, profile, trackRecord } from "@/lib/kg27/content"
import { Container, Label, SectionHead, Verify } from "./primitives"
import { Reveal } from "./reveal"

export function Work({ review }: { review: boolean }) {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-16 pt-28 md:pt-40">
      <Container>
        <SectionHead id="work" title="The work" aside="Forerunner, and the companies along the way" />

        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <p className="text-balance font-serif text-[clamp(1.9rem,3.6vw,2.75rem)] font-light leading-[1.12] text-ink">
              I founded Forerunner to back the companies shaping how people live, at the moment behavior begins to
              shift.
            </p>
            <Verify
              show={review}
              note="This framing sentence is new connective copy, not from the current site. Edit or remove freely."
            />
            <p className="mt-6 font-label text-sm leading-relaxed text-ink/70">{profile.role}</p>
          </Reveal>

          <dl className="flex flex-col md:col-span-6 md:col-start-7">
            {trackRecord.map((item, i) => (
              <Reveal
                key={item.label}
                delay={i * 120}
                className="grid gap-3 border-t border-stone py-8 first:border-t-0 first:pt-0 md:grid-cols-[8rem_1fr] md:gap-8"
              >
                <dt>
                  <Label>{item.label}</Label>
                </dt>
                <dd className="font-serif text-[1.3rem] leading-relaxed text-ink">
                  {item.text}
                  <Verify show={review} note={item.verify} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal className="mt-24 md:mt-36">
          <div className="flex flex-col gap-3 border-t border-ink pt-6 md:flex-row md:items-baseline md:justify-between">
            <h3 className="font-label text-[0.68rem] font-medium uppercase tracking-[0.22em] text-wine">
              Companies I&apos;ve backed
            </h3>
            <p className="max-w-md font-serif text-lg italic leading-relaxed text-ink/70">
              A selection, listed alphabetically. Different eras, one through line: new capability meeting real human
              need.
            </p>
          </div>
          <ul className="mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-2 font-serif text-[clamp(1.9rem,4.4vw,3.6rem)] font-light leading-[1.2] tracking-[-0.01em] text-ink">
            {companies.map((c, i) => (
              <li key={c.name} className="flex items-baseline gap-3">
                {c.url ? (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 hover:text-wine hover:italic"
                  >
                    {c.name}
                  </a>
                ) : (
                  <span className="cursor-default transition-colors duration-300 hover:text-wine hover:italic">
                    {c.name}
                    {review && c.verify && (
                      <sup className="ml-0.5 font-label text-xs font-medium text-wine" title={c.verify}>
                        {"\u2020"}
                      </sup>
                    )}
                  </span>
                )}
                {i < companies.length - 1 && (
                  <span aria-hidden className="text-[0.5em] text-wine/50">
                    {"\u2022"}
                  </span>
                )}
              </li>
            ))}
          </ul>
          {review && (
            <p className="mt-6 font-label text-xs leading-relaxed text-wine">
              {"\u2020"} Portfolio details to verify are listed in the review notes at the end of the page.
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  )
}
