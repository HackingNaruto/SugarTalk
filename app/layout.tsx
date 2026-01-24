import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

// Viewport must be exported separately in Next.js 15
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export const metadata: Metadata = {
  title: "SugerTalk - Premium Platinum Messenger",
  description: "Experience luxury messaging with SugerTalk Premium Platinum.",
  generator: "v0.app",
  keywords: ["messenger", "messaging", "chat", "private messaging", "secure chat", "platinum"],
  authors: [{ name: "SugerTalk Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sugertalk.app",
    siteName: "SugerTalk",
    title: "SugerTalk - Premium Platinum Messenger",
    description: "Luxury messaging with advanced privacy features",
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className={`${geist.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
