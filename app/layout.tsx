import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const lazydog = localFont({
  src: '../public/fonts/Lazydog.otf',
  variable: '--font-lazydog',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'That Doughnut Place | Fresh American Artisan Doughnuts | Glynneath',
  description: 'Award-winning, handmade American-style doughnuts made fresh daily in Glynneath, South Wales. Find us at markets and events across South Wales.',
  keywords: 'doughnuts, donuts, artisan, South Wales, Glynneath, fresh, handmade, American doughnuts, markets',
  icons: {
    icon: '/images/lightning-icon.png',
    apple: '/images/lightning-icon.png',
    shortcut: '/images/lightning-icon.png',
  },
  openGraph: {
    title: 'That Doughnut Place',
    description: 'Fresh American Artisan Doughnuts made daily',
    images: ['/images/tdp-logo-500x500.png'],
    type: 'website',
    locale: 'en_GB',
    siteName: 'That Doughnut Place',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'That Doughnut Place',
    description: 'Fresh American Artisan Doughnuts made daily',
    images: ['/images/tdp-logo-500x500.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={lazydog.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FoodEstablishment",
              "name": "That Doughnut Place",
              "description": "Award-winning artisan doughnut business",
              "logo": "https://thatdoughnutplace.co.uk/images/tdp-logo-500x500.png",
              "image": "https://thatdoughnutplace.co.uk/images/tdp-logo-500x500.png",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Glynneath",
                "addressRegion": "South Wales",
                "postalCode": "SA11 5DA",
                "addressCountry": "GB"
              },
              "email": "hello@thatdoughnutplace.co.uk",
              "servesCuisine": "Doughnuts",
              "priceRange": "££",
              "url": "https://thatdoughnutplace.co.uk",
              "sameAs": [
                "https://instagram.com/thatdoughnutplace",
                "https://facebook.com/thatdoughnutplace"
              ]
            })
          }}
        />
      </head>
      <body className={`antialiased`}>{children}</body>
    </html>
  )
}

