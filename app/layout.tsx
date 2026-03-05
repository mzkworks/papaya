import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.promptsociety.tv'),
  title: 'Prompt Society — The Best AI Films on the Internet',
  description: 'The best AI-generated films on the internet. Curated, not algorithmic.',
  openGraph: {
    title: 'Prompt Society — The Best AI Films on the Internet',
    description: 'The best AI-generated films on the internet. Curated, not algorithmic.',
    url: 'https://www.promptsociety.tv',
    siteName: 'Prompt Society',
    type: 'website',
    images: [
      {
        url: 'https://www.promptsociety.tv/images/share-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Prompt Society',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prompt Society — The Best AI Films on the Internet',
    description: 'The best AI-generated films on the internet. Curated, not algorithmic.',
    images: ['https://www.promptsociety.tv/images/share-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-dark-base text-white min-h-[100dvh] font-sans antialiased flex flex-col">
        <Header />
        <main className="flex flex-col flex-1">{children}</main>
        <Footer />
        {/* 100% privacy-first analytics */}
        <script async src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
      </body>
    </html>
  )
}
