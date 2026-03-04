import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Prompt Society — The Best AI Films on the Internet',
  description: 'Discover and watch the best AI-generated videos. Curated, not algorithmic.',
  openGraph: {
    title: 'Prompt Society — The Best AI Films on the Internet',
    description: 'Discover and watch the best AI-generated videos. Curated, not algorithmic.',
    type: 'website',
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
      </body>
    </html>
  )
}
