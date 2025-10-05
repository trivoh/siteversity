import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { Providers } from "./providers"
import { Header } from "./components/layout/Header"
import { Footer } from "./components/layout/Footer"
import NextTopLoader from "nextjs-toploader"
import { Toaster } from "react-hot-toast"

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
  metadataBase: new URL("https://siteversity.com"),
  title: {
    default: "Siteversity - Professional Tech, Health & Politics Blog",
    template: "%s | Siteversity",
  },
  description:
    "Stay informed with Siteversity's expert insights on technology, health, and politics. Professional journalism and in-depth analysis you can trust.",
  keywords: ["technology news", "health articles", "political analysis", "professional blog", "expert insights"],
  authors: [{ name: "Siteversity Editorial Team" }],
  creator: "Siteversity",
  publisher: "Siteversity",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://siteversity.com",
    siteName: "Siteversity",
    title: "Siteversity - Professional Tech, Health & Politics Blog",
    description: "Stay informed with expert insights on technology, health, and politics.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Siteversity - Professional Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Siteversity - Professional Blog",
    description: "Expert insights on technology, health, and politics.",
    images: ["/og-image.jpg"],
    creator: "@siteversity",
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
    yandex: "your-yandex-verification-code",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="canonical" href="https://siteversity.com" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <NextTopLoader
          color="#2563eb"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
        />
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 pt-16 lg:pt-20">{children}</main>
            <Footer />
          </div>
        </Providers>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#363636",
              color: "#fff",
            },
          }}
        />
      </body>
    </html>
  )
}
