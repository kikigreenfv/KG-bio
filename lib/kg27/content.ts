/**
 * All copy for the 2027 refresh lives here so it can be edited without
 * touching layout code. Any entry with a `verify` note is surfaced in
 * review mode (visit /2027?review=1) as a numbered flag.
 */

export type Verifiable = { verify?: string }

export const profile = {
  name: "Kirsten Green",
  role: "Founder and Managing Partner, Forerunner",
  place: "San Francisco",
  edition: "2027",
  mark: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/KG%20favicon-GcLh4RDcGMtTd2rkWeIugN8M4t83KN.jpg",
}

export const opening = {
  lead: "We are living through an extraordinary expansion of human possibility.",
  leadRest:
    "Technology is changing what we are capable of, individually and collectively. What we choose to do with those capabilities will shape how we learn, create, connect, work and experience our lives.",
  second:
    "I\u2019ve spent my career exploring the intersection of technology and human behavior, developing a sense for where the world is going before it\u2019s obvious. Technology expands possibility, but it\u2019s human needs, aspirations, trust and adoption that ultimately determine its value.",
  close:
    "I\u2019m interested in what is worth building, who is compelled to build it, and how I can meaningfully contribute to the journey.",
}

export type Belief = {
  theme: string
  before: string
  emphasis: string
  after: string
  coda?: string
}

export const beliefs: Belief[] = [
  {
    theme: "On rarity",
    before: "",
    emphasis: "Exceptional companies are rare.",
    after: "",
    coda: "Recognizing them requires curiosity, independent judgment and patience.",
  },
  {
    theme: "On what comes next",
    before: "The initial product is often ",
    emphasis: "just the beginning",
    after: " of the opportunity.",
  },
  {
    theme: "On proximity",
    before: "Proximity to founders, customers and evolving markets ",
    emphasis: "compounds",
    after: " the quality of judgment.",
  },
  {
    theme: "On depth",
    before: "Great investing is as much about knowing ",
    emphasis: "where to go deeper",
    after: " as it is about recognizing opportunity.",
  },
]

export const finalBelief = {
  theme: "On focus",
  text: "Fewer things, better.",
}

export type TrackRecordItem = Verifiable & { label: string; text: string }

export const trackRecord: TrackRecordItem[] = [
  {
    label: "Forerunner",
    text: "10+ years. $3B raised. 3 seed investments to public companies, and counting.",
    verify:
      "\u201C10+ years,\u201D \u201C$3B raised\u201D and \u201C3 seed investments to public companies\u201D carried over unchanged from the current site. Confirm each figure is current for 2027.",
  },
  {
    label: "Recognition",
    text: "Midas List \u2014 10 consecutive. Time 100. Forbes\u2019 Most Powerful Women. Vanity Fair\u2019s New Establishment. Barron\u2019s Most Influential Women in Finance. NYT Top 20 Venture Capitalists.",
    verify:
      "\u201CMidas List \u2014 10 consecutive\u201D may have changed with newer lists. Confirm the count and the years for each listed honor.",
  },
]

export type Company = Verifiable & { name: string; url?: string }

/**
 * Companies are listed alphabetically as one collection rather than split
 * into "category leaders" and "AI native." Add `url` to link a name.
 */
export const companies: Company[] = [
  { name: "Bluelabs", verify: "Confirm spelling and current status of Bluelabs." },
  { name: "Chime" },
  { name: "Daydream" },
  { name: "Decagon" },
  { name: "Dollar Shave Club", verify: "Acquired by Unilever (2016). Confirm how you want acquired companies presented." },
  { name: "Faire" },
  { name: "Glossier" },
  { name: "Hims & Hers" },
  { name: "humans&", verify: "Confirm stylization of humans&." },
  { name: "Jet", verify: "Acquired by Walmart (2016). Confirm how you want acquired companies presented." },
  { name: "Mindtrip" },
  { name: "Natural" },
  { name: "SuperMe" },
  { name: "Town" },
  { name: "Wabi" },
  { name: "Warby Parker" },
  { name: "Zeroclick", verify: "Confirm spelling (Zeroclick vs. ZeroClick) and add any 2026 investments." },
]

export const showUp = {
  lead: "I like to get deep into ideas, connect dots across disciplines and work through what could be possible with ambitious people.",
  leadRest:
    "I\u2019m at my best when there is mutual trust, intellectual curiosity and a shared appetite to do something extraordinary.",
  second:
    "I\u2019m optimistic by nature, competitive by instinct and steady under pressure. I believe in productive disagreement, high standards and the value of showing up consistently over the long arc of building something meaningful.",
  third: "I take the responsibility of being someone\u2019s partner seriously.",
  close: "And I genuinely love the work.",
}

export type Exploration = Verifiable & {
  kind: "Project" | "Essay" | "Experiment" | "Questions"
  title: string
  body: string
  href?: string
  hrefLabel?: string
  credit?: string
  media?: { video?: string; poster: string; alt: string; caption?: string }
  items?: string[]
  source?: string
}

export const featuredExploration: Exploration = {
  kind: "Project",
  title: "A Future Worth Building",
  body: "A participatory exploration of the future we actually want to live in. An invitation to exercise our imaginations, envision everyday life 20 years from now and consider what it will take to make that future a reality.",
  href: "https://www.ourfutureworthbuilding.com/",
  hrefLabel: "ourfutureworthbuilding.com",
  credit: "With Eurie Kim",
  verify:
    "Credit line \u201CWith Eurie Kim\u201D is taken from the project site (\u201CKirsten & Eurie\u201D). Confirm the wording you prefer.",
  media: {
    video: "/2027/ofwb-good-day.mp4",
    poster: "/2027/ofwb-good-day.jpg",
    alt: "Artwork from A Future Worth Building: a soft sky fading from blue to rose to sand, a loose constellation of white dots, and the words \u201CIt\u2019s 20 years from now. Things have gone beautifully right. You\u2019re living in a future you love. Tell me about a good day.\u201D",
    caption: "Tell me about a good day.",
  },
}

export const explorations: Exploration[] = [
  {
    kind: "Questions",
    title: "Questions I\u2019m sitting with",
    body: "Asked in the opening of A Future Worth Building, and still open.",
    source: "From the project\u2019s introduction",
    items: [
      "What will become of art and creativity?",
      "Will we feel more connected to one another or more alone?",
      "Beyond greater convenience and productivity, what would it mean to live a richer human life?",
    ],
    verify:
      "These questions are quoted from the A Future Worth Building introduction as a placeholder. Replace with the questions you most want to feature.",
  },
]

export type Appearance = Verifiable & {
  outlet: string
  title: string
  format: "Writing" | "Conversation" | "Talk" | "Podcast" | "Video"
  href?: string
  image?: string
  alt?: string
}

export const appearances: Appearance[] = [
  {
    outlet: "Substack",
    title: "Writing, as it happens",
    format: "Writing",
    href: "https://kirstengreen.substack.com",
  },
  {
    outlet: "The Generalist",
    title: "Letters to a Young Investor",
    format: "Writing",
    href: "https://www.generalist.com/p/kirsten-green-3",
    image: "/2027/generalist-kg.jpg",
    alt: "Illustrated cover for Letters to a Young Investor featuring a portrait of Kirsten Green",
  },
  {
    outlet: "Y Combinator",
    title: "In conversation with Garry Tan",
    format: "Conversation",
    href: "https://www.youtube.com/watch?v=xFQ5mIJdxhA",
    image: "/2027/gary-kg.jpg",
    alt: "Kirsten Green seated at a table mid-conversation",
    verify: "The current site spells this \u201CGary Tan\u201D; YC\u2019s CEO spells it \u201CGarry.\u201D Corrected here \u2014 please confirm.",
  },
  {
    outlet: "Fortune Brainstorm Tech",
    title: "Winning with consumers in AI",
    format: "Talk",
    href: "https://fortune.com/videos/watch/brainstorm-tech-2024%3A-winning-with-consumers-in-ai/89fcd760-16f0-4edb-ad91-bcba8124b552",
    image: "/2027/fortune-tech-kg.jpg",
    alt: "Kirsten Green speaking on stage at Fortune Brainstorm Tech",
  },
  {
    outlet: "TechCrunch",
    title: "AI has opened a new era in venture capital",
    format: "Video",
    href: "https://techcrunch.com/video/ai-has-opened-a-new-era-in-venture-capital-according-to-forerunner-founder-kirsten-green/",
    image: "/2027/techcrunch-kg.jpg",
    alt: "Kirsten Green presenting on stage",
  },
  {
    outlet: "Humans in the Loop",
    title: "Humans in the Loop, 2025",
    format: "Conversation",
    image: "/2027/humans-loop-kg.jpg",
    alt: "Kirsten Green in conversation on stage at Humans in the Loop",
    verify: "No link on the current site. Add a recording URL if one exists.",
  },
  {
    outlet: "Money 20/20",
    title: "On stage at Money 20/20",
    format: "Conversation",
    image: "/2027/money2020-kg.jpg",
    alt: "Kirsten Green in conversation on stage at Money 20/20",
    verify: "No link or year on the current site. Add the session title, year and a recording URL if available.",
  },
]

export type Prompt = { label: string; answer: string; added?: boolean }

export const prompts: Prompt[] = [
  { label: "Self-made", answer: "Curiosity first, credentials second." },
  { label: "Rewired by", answer: "Learning to trust the trajectory before the proof." },
  { label: "Increasingly drawn to", answer: "Depth over breadth.", added: true },
  { label: "Superpower", answer: "Connecting dots others haven\u2019t linked yet." },
  { label: "Contrarian bet", answer: "Formed early, researched hard, trusted anyway." },
  { label: "Relationship with certainty", answer: "Comfortable without it.", added: true },
  { label: "Who I back", answer: "Drive, belief, agency \u2014 everything else is workable." },
  { label: "What energizes me", answer: "Possibility in the company of ambitious people.", added: true },
  { label: "What I owe them", answer: "Showing up, every time." },
  { label: "Bar I hold", answer: "Silly high \u2014 for ideas, for effort, not for perfection." },
  { label: "Definition of progress", answer: "More human possibility, more human agency.", added: true },
  { label: "Internal weather", answer: "Intense, rarely visible." },
  { label: "Still learning", answer: "Where to direct my intensity.", added: true },
  { label: "Biggest adventure", answer: "Internal, always." },
  { label: "Underestimated", answer: "Consistently. Still useful." },
  { label: "Guiding principle", answer: "Fewer things, better.", added: true },
]

export const personal: (Verifiable & { text: string })[] = [
  { text: "Married to my long-time forever love. Two seriously awesome kids \u2014 lucky me." },
  { text: "Art, drawing, journaling, fashion. Someday, more of this." },
  { text: "Ideal day: outside, moving, a long unfolding conversation." },
  { text: "My heart lives in San Francisco." },
]

export const links = [
  { label: "Writing", href: "https://kirstengreen.substack.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/kirstengreen" },
  { label: "X", href: "https://x.com/kirstenagreen" },
]

export const sections = [
  { id: "believe", label: "Beliefs" },
  { id: "work", label: "Work" },
  { id: "show-up", label: "Showing up" },
  { id: "exploring", label: "Exploring" },
  { id: "conversations", label: "Writing" },
  { id: "short-story", label: "Short story" },
]

export const generalNotes: string[] = [
  "New connective copy written for this draft: the Work intro sentence, the portfolio note (\u201Cone through line\u201D), the Exploring intro, and small section asides. Edit freely.",
  "\u201CTwo seriously awesome kids\u201D and other Also lines are carried over unchanged.",
  "Page metadata on the current site still says \u201C10+ years, $3B raised, Midas List \u2014 10 consecutive.\u201D Update it alongside the track record once confirmed.",
  "The \u201CFewer things, better.\u201D line appears as both a belief and a Short Story entry, as requested. Keep or drop the echo.",
]

export function collectFlags() {
  const flags: { where: string; note: string }[] = []
  trackRecord.forEach((t) => t.verify && flags.push({ where: `Work \u2014 ${t.label}`, note: t.verify }))
  companies.forEach((c) => c.verify && flags.push({ where: `Portfolio \u2014 ${c.name}`, note: c.verify }))
  if (featuredExploration.verify)
    flags.push({ where: `Exploring \u2014 ${featuredExploration.title}`, note: featuredExploration.verify })
  explorations.forEach((e) => e.verify && flags.push({ where: `Exploring \u2014 ${e.title}`, note: e.verify }))
  appearances.forEach((a) => a.verify && flags.push({ where: `Writing \u2014 ${a.outlet}`, note: a.verify }))
  generalNotes.forEach((n) => flags.push({ where: "General", note: n }))
  return flags
}
