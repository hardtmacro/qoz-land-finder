import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'QOZ Land Finder — Qualified Opportunity Zone Properties Near Alpharetta, GA',
  description:
    'Discover QOZ 2.0 eligible land and lot properties near Alpharetta, GA. Crawls CREXI and LoopNet for commercial land matching Qualified Opportunity Zone criteria.',
  keywords: [
    'QOZ',
    'Qualified Opportunity Zone',
    'land for sale',
    'Alpharetta GA',
    'commercial land',
    'CREXI',
    'LoopNet',
    'investment property',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans min-h-screen bg-surface-950">
        <div className="fixed inset-0 bg-grid-pattern bg-grid pointer-events-none opacity-50" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  )
}
