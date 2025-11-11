import type React from "react"
import type { Metadata } from "next"
import { Inter, Lora } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const lora = Lora({ subsets: ["latin"], variable: "--font-serif" })

export const metadata: Metadata = {
  title: "Bien vivre sa ménopause - Guide complet",
  description:
    "Un guide bienveillant pour comprendre, apaiser et se réinventer durant la ménopause. Découvrez des solutions naturelles pour retrouver équilibre et sérénité.",
  generator: "v0.app",
  keywords: ["ménopause", "bien-être féminin", "santé naturelle", "guide ménopause", "hormones naturelles"],
  openGraph: {
    title: "Bien vivre sa ménopause - Guide complet",
    description: "Un guide bienveillant pour comprendre, apaiser et se réinventer durant la ménopause.",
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
    <html lang="fr">
      <body className={`${inter.variable} ${lora.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
