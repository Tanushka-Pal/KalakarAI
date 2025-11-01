import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Kalakar AI - Handmade Marketplace & AI Social Media",
    template: "%s | Kalakar AI",
  },
  description:
    "Sell handmade products and manage your social media presence with AI-powered tools. Join 10,000+ artisans building their brands with intelligent automation.",
  keywords: [
    "handmade",
    "marketplace",
    "artisan",
    "crafts",
    "AI social media",
    "pottery",
    "textiles",
    "woodwork",
    "jewelry",
  ],
  authors: [{ name: "Kalakar AI Team" }],
  creator: "Kalakar AI",
  publisher: "Kalakar AI",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://kalakarai.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kalakar AI - Handmade Marketplace & AI Social Media",
    description: "Sell handmade products and manage your social media presence with AI-powered tools",
    url: "https://kalakarai.com",
    siteName: "Kalakar AI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kalakar AI - Handmade Marketplace",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalakar AI - Handmade Marketplace & AI Social Media",
    description: "Sell handmade products and manage your social media presence with AI-powered tools",
    images: ["/og-image.jpg"],
    creator: "@kalakarai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#d2b48c" />
      </head>
      <body className={`font-sans ${inter.variable} ${playfair.variable} antialiased`}>
        <Suspense
          fallback={
            <div className="min-h-screen bg-background flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          }
        >
          {children}
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
