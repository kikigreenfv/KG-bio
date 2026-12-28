import type { Metadata, Viewport } from "next"

export const metadata: Metadata = {
  title: "Kirsten Green | Founder and Managing Partner, Forerunner",
  description:
    "Kirsten Green, Founder and Managing Partner of Forerunner, on technology, human behavior, what is worth building, and the things she\u2019s exploring.",
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: "#EFE9E1",
}

export default function Layout2027({ children }: { children: React.ReactNode }) {
  return children
}
