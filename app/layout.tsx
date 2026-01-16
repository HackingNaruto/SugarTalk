import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SugerTalk - Premium Platinum Messenger",
  description:
    "Experience luxury messaging with SugerTalk Premium Platinum. Secure, private, and beautifully designed with glassmorphism.",
  generator: "v0.app",
  keywords: ["messenger", "messaging", "chat", "private messaging", "secure chat", "platinum"],
  authors: [{ name: "SugerTalk Team" }],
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
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sugertalk.app",
    siteName: "SugerTalk",
    title: "SugerTalk - Premium Platinum Messenger",
    description: "Luxury messaging with advanced privacy features",
  },
  twitter: {
    card: "summary_large_image",
    title: "SugerTalk - Premium Platinum Messenger",
    description: "Experience the luxury of secure messaging",
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${_geist.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
