"use client"

import { useEffect, useRef } from "react"
import {
  appearances,
  beliefs,
  collectFlags,
  companies,
  explorations,
  featuredExploration,
  finalBelief,
  links,
  opening,
  personal,
  profile,
  prompts,
  showUp,
  trackRecord,
} from "@/lib/kg27/content"

const ink = "#111111"
const lightGray = "#EFE9E1"
const warmGray = "#E6DED3"
const accent = "#301111"
const stone = "#D9D0C4"
const charcoal = "#1A1A1A"

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@400&display=swap');

  body { background: ${lightGray}; }
  .kg { background: ${lightGray}; min-height: 100vh; position: relative; color: ${ink}; }
  .kg * { box-sizing: border-box; margin: 0; padding: 0; }
  .kg ::selection { background: ${accent}; color: ${lightGray}; }

  .kg .grain {
    position: fixed; inset: 0; pointer-events: none; z-index: 0; opacity: 0.025;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    background-size: 200px 200px;
  }

  .kg .content { position: relative; z-index: 1; max-width: 720px; margin: 0 auto; padding: 0 2rem 8rem; }

  .kg .masthead { padding: 2.5rem 0 1.5rem; display: flex; justify-content: space-between; align-items: center; }
  .kg .masthead-logo { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; }
  .kg .masthead-date { font-family: 'Inter', sans-serif; font-size: 0.68rem; font-weight: 400; letter-spacing: 0.08em; text-transform: uppercase; color: ${accent}; }

  .kg .hero { padding: 2rem 0 0; position: relative; }
  .kg .hero-issue {
    font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; font-weight: 400; letter-spacing: 0.15em;
    text-transform: uppercase; color: ${accent}; margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem;
  }
  .kg .hero-issue::after { content: ''; flex: 1; height: 1px; background: ${stone}; }
  .kg .hero-name {
    font-family: 'Cormorant Garamond', serif; font-size: clamp(4rem, 12vw, 7rem); font-weight: 300;
    color: ${ink}; line-height: 0.9; margin-bottom: 4rem; letter-spacing: -0.03em;
  }
  .kg .hero-role {
    font-family: 'Inter', sans-serif; font-size: 0.72rem; font-weight: 500; letter-spacing: 0.2em;
    text-transform: uppercase; color: ${accent}; margin-bottom: 2rem; padding-left: 0.1em;
  }
  .kg .hero-thesis { font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; line-height: 1.75; color: ${ink}; font-weight: 400; }
  .kg .hero-thesis + .hero-thesis { margin-top: 1.75rem; }
  .kg .hero-thesis em { font-style: italic; font-weight: 300; }

  .kg .pull-quote { margin: 2.5rem 0; padding: 2rem 0; border-top: 1px solid ${stone}; border-bottom: 1px solid ${stone}; text-align: center; }
  .kg .pull-quote-text {
    font-family: 'Cormorant Garamond', serif; font-size: 1.8rem; font-weight: 300; font-style: italic;
    color: ${ink}; line-height: 1.4; max-width: 540px; margin: 0 auto; text-wrap: balance;
  }
  .kg .pull-quote-attr {
    font-family: 'Inter', sans-serif; font-size: 0.68rem; font-weight: 500; letter-spacing: 0.15em;
    text-transform: uppercase; color: ${accent}; margin-top: 1rem;
  }

  .kg .section-header { display: flex; align-items: center; gap: 1.25rem; margin-bottom: 2rem; margin-top: 5rem; scroll-margin-top: 2rem; }
  .kg .section-number { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; font-weight: 600; color: ${accent}; width: 2rem; flex-shrink: 0; }
  .kg .section-title { font-family: 'Inter', sans-serif; font-size: 0.65rem; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; color: ${ink}; }
  .kg .section-line { flex: 1; height: 1px; background: ${stone}; }

  /* BELIEFS */
  .kg .belief { display: grid; grid-template-columns: 140px 1fr; gap: 2rem; padding: 1.5rem 0; border-bottom: 1px solid ${stone}; align-items: baseline; }
  .kg .belief:first-child { padding-top: 0; }
  .kg .belief:last-child { border-bottom: none; }
  .kg .belief-label, .kg .credential-label, .kg .prompt-label, .kg .kind-label {
    font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; font-weight: 400; letter-spacing: 0.08em;
    text-transform: uppercase; color: ${accent};
  }
  .kg .belief-text { font-family: 'Cormorant Garamond', serif; font-size: 1.6rem; font-weight: 300; line-height: 1.35; color: ${ink}; text-wrap: pretty; }
  .kg .belief-text em { font-style: italic; }
  .kg .belief-coda { display: block; margin-top: 0.5rem; font-size: 1.2rem; line-height: 1.6; font-weight: 400; }

  /* CREDENTIALS */
  .kg .credentials-grid { display: flex; flex-direction: column; gap: 1.75rem; }
  .kg .credential-item { display: grid; grid-template-columns: 100px 1fr; gap: 2rem; }
  .kg .credential-label { padding-top: 0.25rem; }
  .kg .credential-value { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.7; color: ${ink}; font-weight: 400; }
  .kg .credential-value strong { font-weight: 500; }
  .kg .company-list { list-style: none; display: flex; flex-wrap: wrap; }
  .kg .company-list li:not(:last-child)::after { content: '\\00b7'; margin: 0 0.55rem; color: ${accent}; }
  .kg .credential-note { display: block; margin-top: 0.5rem; font-style: italic; font-weight: 300; }

  /* CONNECT */
  .kg .connect { display: flex; gap: 3rem; margin-top: 2rem; }
  .kg .connect a, .kg .text-link {
    font-family: 'Inter', sans-serif; font-size: 0.68rem; font-weight: 500; letter-spacing: 0.12em;
    text-transform: uppercase; color: ${accent}; text-decoration: none; position: relative; transition: color 0.2s;
  }
  .kg .connect a::after, .kg .text-link::after {
    content: ''; position: absolute; bottom: -4px; left: 0; width: 100%; height: 1px; background: ${accent};
    transform: scaleX(0); transform-origin: right; transition: transform 0.3s ease;
  }
  .kg .connect a:hover::after, .kg .text-link:hover::after,
  .kg .connect a:focus-visible::after, .kg .text-link:focus-visible::after { transform: scaleX(1); transform-origin: left; }
  .kg .connect a:hover, .kg .text-link:hover { color: ${ink}; }

  .kg .commitment { font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; line-height: 1.75; color: ${ink}; font-weight: 400; }
  .kg .commitment p + p { margin-top: 1.75rem; }
  .kg .commitment em { font-style: italic; }

  /* EXPLORING */
  .kg .feature { background: ${warmGray}; margin: 0 -2.5rem; padding: 2.5rem; display: grid; grid-template-columns: 240px 1fr; gap: 2.5rem; align-items: start; }
  .kg .feature-media { display: block; aspect-ratio: 1080 / 1250; overflow: hidden; background: ${stone}; }
  .kg .feature-media video, .kg .feature-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .kg .feature-meta { display: flex; gap: 1rem; align-items: baseline; margin-bottom: 1rem; }
  .kg .feature-credit { font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 1rem; color: ${charcoal}; }
  .kg .feature-title { font-family: 'Cormorant Garamond', serif; font-size: 2.4rem; font-weight: 300; line-height: 1.05; letter-spacing: -0.01em; margin-bottom: 1.25rem; }
  .kg .feature-title em { font-style: italic; }
  .kg .feature-body { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.7; margin-bottom: 1.75rem; }
  .kg .exploration { display: grid; grid-template-columns: 140px 1fr; gap: 2rem; padding: 2rem 0 0; align-items: baseline; }
  .kg .exploration-title { font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; font-weight: 500; margin-bottom: 0.5rem; }
  .kg .exploration-body { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; line-height: 1.7; font-style: italic; font-weight: 300; }
  .kg .question-list { list-style: none; margin-top: 1rem; }
  .kg .question-list li { font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; line-height: 1.6; padding: 0.75rem 0; border-top: 1px solid ${stone}; }

  /* PROMPTS */
  .kg .prompts-wrapper { background: ${warmGray}; padding: 2.5rem 2.5rem 2rem; margin: 2rem -2.5rem 0; }
  .kg .prompt-row { display: grid; grid-template-columns: 140px 1fr; gap: 2rem; padding: 0.9rem 0; border-bottom: 1px solid ${stone}; align-items: baseline; }
  .kg .prompt-row:last-child { border-bottom: none; }
  .kg .prompt-answer { font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; color: ${ink}; line-height: 1.75; font-weight: 400; }

  .kg .personal { font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; color: ${ink}; line-height: 1.75; }
  .kg .personal p { margin-bottom: 0.5rem; }

  /* PHOTO GRID */
  .kg .photo-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; background: ${lightGray}; margin: 0 -2rem 0; padding: 4px; outline: 1px solid ${stone}; }
  .kg .photo-block { aspect-ratio: 1/1; background: ${warmGray}; overflow: hidden; display: flex; align-items: center; justify-content: center; position: relative; }
  .kg .photo-block img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.5s ease; }
  .kg .photo-block:hover img { transform: scale(1.02); }
  .kg .photo-headline {
    position: absolute; bottom: 0; left: 0; right: 0; padding: 1.25rem;
    background: linear-gradient(to top, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0) 100%);
    font-family: 'Inter', sans-serif; font-size: 0.65rem; font-weight: 500; letter-spacing: 0.1em;
    text-transform: uppercase; color: ${lightGray}; opacity: 0; transform: translateY(8px);
    transition: opacity 0.4s ease, transform 0.4s ease;
  }
  .kg .photo-block:hover .photo-headline, .kg .photo-block:focus-visible .photo-headline { opacity: 1; transform: translateY(0); }
  .kg .photo-block:focus-visible { outline: 2px solid ${accent}; outline-offset: 2px; }

  /* REVIEW */
  .kg .verify { display: block; margin-top: 0.5rem; border-left: 1px solid ${accent}; padding-left: 0.75rem; font-family: 'Inter', sans-serif; font-size: 0.75rem; line-height: 1.6; color: ${accent}; font-style: normal; font-weight: 400; letter-spacing: 0; text-transform: none; }
  .kg .verify b { font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; margin-right: 0.4rem; }
  .kg .added { font-family: 'Inter', sans-serif; font-size: 0.6rem; letter-spacing: 0.08em; color: ${charcoal}; margin-left: 0.5rem; text-transform: lowercase; }
  .kg .review-list { list-style: none; font-family: 'Inter', sans-serif; font-size: 0.8rem; line-height: 1.6; }
  .kg .review-list li { display: grid; grid-template-columns: 2rem 160px 1fr; gap: 1rem; padding: 0.75rem 0; border-bottom: 1px solid ${stone}; }

  /* COLOPHON */
  .kg .colophon { margin-top: 6rem; padding-top: 3rem; border-top: 1px solid ${stone}; text-align: center; }
  .kg .colophon-mark { font-family: 'Cormorant Garamond', serif; font-size: 2rem; font-weight: 300; color: ${charcoal}; margin-bottom: 1.5rem; }
  .kg .colophon-text { font-family: 'Inter', sans-serif; font-size: 0.65rem; font-weight: 400; letter-spacing: 0.15em; text-transform: uppercase; color: ${accent}; }

  .kg .fade-up { opacity: 0; transform: translateY(32px); transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s cubic-bezier(0.22, 1, 0.36, 1); }
  .kg .fade-up.visible { opacity: 1; transform: translateY(0); }
  @media (prefers-reduced-motion: reduce) {
    .kg .fade-up { opacity: 1; transform: none; transition: none; }
  }

  @media (max-width: 640px) {
    .kg .content { padding: 0 1.5rem 6rem; }
    .kg .credential-item, .kg .prompt-row, .kg .belief, .kg .exploration { grid-template-columns: 1fr; gap: 0.5rem; }
    .kg .belief-text { font-size: 1.4rem; }
    .kg .prompts-wrapper { margin: 2rem -1.5rem 0; padding: 2rem 1.5rem 1.5rem; }
    .kg .feature { margin: 0 -1.5rem; padding: 2rem 1.5rem; grid-template-columns: 1fr; gap: 1.75rem; }
    .kg .feature-media { max-width: 280px; }
    .kg .photo-grid { margin: 0 -1.5rem; grid-template-columns: repeat(2, 1fr); }
    .kg .photo-headline { opacity: 1; transform: none; }
    .kg .connect { gap: 2rem; flex-wrap: wrap; }
    .kg .review-list li { grid-template-columns: 1.5rem 1fr; }
    .kg .review-list li span:last-child { grid-column: 2; }
  }
`

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), delay)
          obs.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return (
    <div ref={ref} className="fade-up">
      {children}
    </div>
  )
}

function SectionHeader({ id, number, title }: { id: string; number: string; title: string }) {
  return (
    <div className="section-header" id={id}>
      <span className="section-number" aria-hidden>
        {number}
      </span>
      <h2 id={`${id}-title`} className="section-title">
        {title}
      </h2>
      <div className="section-line" aria-hidden />
    </div>
  )
}

function Verify({ show, note }: { show: boolean; note?: string }) {
  if (!show || !note) return null
  return (
    <span className="verify">
      <b>Verify</b>
      {note}
    </span>
  )
}

function External({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function Refresh({ review }: { review: boolean }) {
  const portfolioFlags = companies.filter((c) => c.verify)
  const gridItems = appearances.filter((a) => a.image)
  const flags = review ? collectFlags() : []

  return (
    <>
      <style>{styles}</style>
      <div className="kg">
        <div className="grain" aria-hidden />
        <main className="content">
          <header className="masthead">
            <img src={profile.mark || "/placeholder.svg"} alt="KG" className="masthead-logo" />
            <div className="masthead-date">{profile.edition}</div>
          </header>

          <section className="hero" aria-labelledby="hero-name">
            <FadeUp delay={100}>
              <div className="hero-issue">Profile</div>
              <h1 id="hero-name" className="hero-name">
                Kirsten
                <br />
                Green
              </h1>
              <div className="hero-role">{profile.role}</div>
            </FadeUp>
            <FadeUp delay={250}>
              <p className="hero-thesis">
                <em>{opening.lead}</em> {opening.leadRest}
              </p>
              <p className="hero-thesis">{opening.second}</p>
              <blockquote className="pull-quote">
                <p className="pull-quote-text">{opening.close}</p>
              </blockquote>
            </FadeUp>
          </section>

          <section aria-labelledby="believe-title">
            <FadeUp>
              <SectionHeader id="believe" number="01" title="What I Believe" />
              <div>
                {beliefs.map((b) => (
                  <div key={b.theme} className="belief">
                    <span className="belief-label">{b.theme}</span>
                    <p className="belief-text">
                      {b.before}
                      <em>{b.emphasis}</em>
                      {b.after}
                      {b.coda && <span className="belief-coda">{b.coda}</span>}
                    </p>
                  </div>
                ))}
              </div>
              <div className="pull-quote">
                <p className="pull-quote-text">{finalBelief.text}</p>
                <div className="pull-quote-attr">{finalBelief.theme}</div>
              </div>
            </FadeUp>
          </section>

          <section aria-labelledby="work-title">
            <FadeUp>
              <SectionHeader id="work" number="02" title="Track Record" />
              <div className="credentials-grid">
                {trackRecord.map((t) => (
                  <div key={t.label} className="credential-item">
                    <span className="credential-label">{t.label}</span>
                    <span className="credential-value">
                      {t.label === "Forerunner" ? (
                        <>
                          <strong>{t.text.split(". ")[0]}.</strong> {t.text.split(". ").slice(1).join(". ")}
                        </>
                      ) : (
                        t.text
                      )}
                      <Verify show={review} note={t.verify} />
                    </span>
                  </div>
                ))}
                <div className="credential-item">
                  <span className="credential-label">Portfolio</span>
                  <span className="credential-value">
                    <ul className="company-list">
                      {companies.map((c) => (
                        <li key={c.name}>{c.name}</li>
                      ))}
                    </ul>
                    <span className="credential-note">
                      Category leaders and AI-native companies alike, one through line: backing how people want to
                      live next.
                    </span>
                    {review &&
                      portfolioFlags.map((c) => <Verify key={c.name} show note={`${c.name}: ${c.verify}`} />)}
                  </span>
                </div>
              </div>
            </FadeUp>
          </section>

          <section aria-labelledby="show-up-title">
            <FadeUp>
              <SectionHeader id="show-up" number="03" title="How I Show Up" />
              <div className="commitment">
                <p>
                  {showUp.lead} {showUp.leadRest}
                </p>
                <p>{showUp.second}</p>
                <p>
                  {showUp.third} <em>{showUp.close}</em>
                </p>
              </div>
            </FadeUp>
          </section>

          <section aria-labelledby="exploring-title">
            <FadeUp>
              <SectionHeader id="exploring" number="04" title="Things I'm Exploring" />
              <article className="feature">
                {featuredExploration.media && featuredExploration.href && (
                  <a
                    href={featuredExploration.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="feature-media"
                    aria-label={`${featuredExploration.title} (opens in a new tab)`}
                  >
                    <video
                      src={featuredExploration.media.video}
                      poster={featuredExploration.media.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      aria-label={featuredExploration.media.alt}
                    />
                  </a>
                )}
                <div>
                  <div className="feature-meta">
                    <span className="kind-label">Featured project</span>
                    {featuredExploration.credit && (
                      <span className="feature-credit">{featuredExploration.credit}</span>
                    )}
                  </div>
                  <h3 className="feature-title">
                    A Future <em>Worth</em> Building
                  </h3>
                  <p className="feature-body">{featuredExploration.body}</p>
                  {featuredExploration.href && (
                    <External href={featuredExploration.href} className="text-link">
                      {featuredExploration.hrefLabel}
                    </External>
                  )}
                  <Verify show={review} note={featuredExploration.verify} />
                </div>
              </article>

              {explorations.map((e) => (
                <div key={e.title} className="exploration">
                  <span className="kind-label">{e.kind}</span>
                  <div>
                    <h3 className="exploration-title">{e.title}</h3>
                    <p className="exploration-body">{e.body}</p>
                    {e.items && (
                      <ul className="question-list">
                        {e.items.map((q) => (
                          <li key={q}>{q}</li>
                        ))}
                      </ul>
                    )}
                    <Verify show={review} note={e.verify} />
                  </div>
                </div>
              ))}
            </FadeUp>
          </section>

          <section aria-labelledby="conversations-title">
            <FadeUp>
              <SectionHeader id="conversations" number="05" title="Writing & Conversations" />
              <div className="photo-grid">
                {gridItems.map((a) =>
                  a.href ? (
                    <a key={a.title} href={a.href} target="_blank" rel="noopener noreferrer" className="photo-block">
                      <img src={a.image || "/placeholder.svg"} alt={a.alt ?? a.title} />
                      <div className="photo-headline">
                        {a.outlet}: {a.title}
                      </div>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <div key={a.title} className="photo-block">
                      <img src={a.image || "/placeholder.svg"} alt={a.alt ?? a.title} />
                      <div className="photo-headline">{a.title}</div>
                    </div>
                  ),
                )}
              </div>
              {review &&
                gridItems.map((a) => a.verify && <Verify key={a.title} show note={`${a.outlet}: ${a.verify}`} />)}
              <nav className="connect" aria-label="Elsewhere">
                {links.map(({ label, href }) => (
                  <External key={label} href={href}>
                    {label}
                  </External>
                ))}
              </nav>
            </FadeUp>
          </section>

          <section aria-labelledby="short-story-title">
            <FadeUp>
              <SectionHeader id="short-story" number="06" title="The Short Story" />
              <dl className="prompts-wrapper">
                {prompts.map(({ label, answer, added }) => (
                  <div key={label} className="prompt-row">
                    <dt className="prompt-label">
                      {label}
                      {review && added && <span className="added">(new)</span>}
                    </dt>
                    <dd className="prompt-answer">{answer}</dd>
                  </div>
                ))}
              </dl>
            </FadeUp>
          </section>

          <section aria-labelledby="also-title">
            <FadeUp>
              <SectionHeader id="also" number="07" title="Also" />
              <div className="personal">
                {personal.map((p) => (
                  <p key={p.text}>{p.text}</p>
                ))}
              </div>
            </FadeUp>
          </section>

          {review && (
            <section aria-labelledby="review-title">
              <SectionHeader id="review" number="—" title="Review Notes" />
              <ol className="review-list">
                {flags.map((f, i) => (
                  <li key={`${f.where}-${i}`}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span style={{ color: accent, fontWeight: 500 }}>{f.where}</span>
                    <span>{f.note}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <FadeUp>
            <footer className="colophon">
              <div className="colophon-mark">KG</div>
              <div className="colophon-text">San Francisco, California</div>
            </footer>
          </FadeUp>
        </main>
      </div>
    </>
  )
}
