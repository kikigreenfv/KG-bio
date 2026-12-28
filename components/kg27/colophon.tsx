import { links, profile } from "@/lib/kg27/content"
import { Container, TextLink } from "./primitives"

export function Colophon({ review }: { review: boolean }) {
  return (
    <footer className="relative z-10 border-t border-stone">
      <Container className="flex flex-col gap-12 py-16 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          <p className="font-serif text-4xl font-light tracking-tight text-ink">{profile.name}</p>
          <p className="font-label text-sm leading-relaxed text-ink/60">
            {profile.role}. {profile.place}.
          </p>
        </div>
        <nav aria-label="Elsewhere">
          <ul className="flex flex-wrap gap-8">
            {links.map((l) => (
              <li key={l.label}>
                <TextLink href={l.href}>{l.label}</TextLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container className="flex flex-col gap-2 pb-10 md:flex-row md:justify-between">
        <p className="font-label text-xs text-ink/50">
          {"\u00A9"} {profile.edition} {profile.name}
        </p>
        <a
          href={review ? "/2027" : "/2027?review=1#review-notes"}
          className="font-label text-xs text-ink/50 underline-offset-4 hover:text-wine hover:underline"
        >
          {review ? "Hide review notes" : "Review notes"}
        </a>
      </Container>
    </footer>
  )
}
