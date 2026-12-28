import { SiteHeader } from "@/components/kg27/site-header"
import { Opening } from "@/components/kg27/opening"
import { Beliefs } from "@/components/kg27/beliefs"
import { Work } from "@/components/kg27/work"
import { ShowUp } from "@/components/kg27/show-up"
import { Exploring } from "@/components/kg27/exploring"
import { Conversations } from "@/components/kg27/conversations"
import { ShortStory } from "@/components/kg27/short-story"
import { Colophon } from "@/components/kg27/colophon"
import { ReviewNotes } from "@/components/kg27/review-notes"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ review?: string }>
}) {
  const { review } = await searchParams
  const isReview = review !== undefined && review !== "0"

  return (
    <>
      <div aria-hidden className="kg-grain pointer-events-none fixed inset-0 z-0 opacity-[0.035]" />
      <SiteHeader review={isReview} />
      <main className="relative z-10">
        <Opening />
        <Beliefs />
        <Work review={isReview} />
        <ShowUp />
        <Exploring review={isReview} />
        <Conversations review={isReview} />
        <ShortStory review={isReview} />
      </main>
      <Colophon review={isReview} />
      {isReview && <ReviewNotes />}
    </>
  )
}
