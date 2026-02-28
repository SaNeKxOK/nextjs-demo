import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    template: '%s | DevHub',
    default: 'DevHub — Next.js Reference Project',
  },
  description:
    'A comprehensive Next.js study project demonstrating App Router, Server Components, data fetching, and Server Actions.',
  keywords: ['Next.js', 'React', 'TypeScript', 'App Router', 'Server Components'],
  authors: [{ name: 'DevHub Team' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'DevHub',
    title: 'DevHub — Next.js Reference Project',
    description:
      'A comprehensive Next.js study project demonstrating App Router, Server Components, data fetching, and Server Actions.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen flex-col`}
      >
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
