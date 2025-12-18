import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./global.css"
import AnimatedCursorComponent from "../components/AnimatedCursor"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "</undefined> - Where undefined ideas become working systems",
  description:
    "Professional IT team portfolio. Three students building production-ready systems, specializing in full-stack development and transforming concepts into scalable applications.",
  generator: "v0.app",
  keywords: ["web development", "IT students", "full-stack", "Next.js", "TypeScript", "custom systems"],
  authors: [{ name: "Undefined Team" }],
  openGraph: {
    title: "</undefined> - Where undefined ideas become working systems",
    description: "Professional IT team portfolio showcasing our projects and expertise in building working systems.",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased`}>
        <AnimatedCursorComponent />
        {children}
        <Analytics />
        <Script
          src="https://cdn.jotfor.ms/agent/embedjs/019b31d2609e7147a865c59ef71a4d716944/embed.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
