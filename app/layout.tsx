import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ABT Dental - Cabinet Stomatologic București | Implantologie, Ortodonție, Estetică Dentară',
  description: 'Cabinet stomatologic ABT Dental din București oferă servicii complete de implantologie, ortodonție, estetică dentală și tratamente dentare de calitate superioară. Programează-ți consultația!',
  keywords: 'dentist bucuresti, implant dentar, ortodontie, estetica dentara, cabinet stomatologic, tratamente dentare',
  authors: [{ name: 'ABT Dental' }],
  creator: 'ABT Dental',
  publisher: 'ABT Dental',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://abt-dental.ro'),
  alternates: {
    canonical: '/',
    languages: {
      'ro-RO': '/ro',
    },
  },
  openGraph: {
    title: 'ABT Dental - Cabinet Stomatologic București',
    description: 'Servicii complete de implantologie, ortodonție și estetică dentală în București. Experiență de peste 15 ani în stomatologie.',
    url: 'https://abt-dental.ro',
    siteName: 'ABT Dental',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ABT Dental - Cabinet Stomatologic',
      },
    ],
    locale: 'ro_RO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ABT Dental - Cabinet Stomatologic București',
    description: 'Servicii complete de implantologie, ortodonție și estetică dentală în București.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0B63A8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Header />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
