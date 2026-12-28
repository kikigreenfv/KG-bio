import { Refresh } from "@/components/kg27/refresh"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ review?: string }>
}) {
  const { review } = await searchParams
  const isReview = review !== undefined && review !== "0"

  return <Refresh review={isReview} />
}
