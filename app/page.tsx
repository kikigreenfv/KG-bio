import { redirect } from "next/navigation"

// Review branch only: the current site is preserved unchanged at /current.
export default function Home() {
  redirect("/2027")
}
