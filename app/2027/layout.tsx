import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-kg-serif",
  display: "swap",
})

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-kg-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Kirsten Green",
  description:
    "Kirsten Green, Founder and Managing Partner of Forerunner, on technology, human behavior, what is worth building, and the things she\u2019s exploring.",
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: "#efe9e1",
}

export default function Layout2027({ children }: { children: React.ReactNode }) {
  return (
    <div className={`kg27 ${serif.variable} ${sans.variable} min-h-screen bg-paper text-ink antialiased`}>
      {children}
    </div>
  )
}
