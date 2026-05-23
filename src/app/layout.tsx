import type { Metadata } from 'next'
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '600', '700', '800'],
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500'],
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Derin Sezgin — Business Analyst & Automation Engineer',
  description: 'Business Analyst + Software Developer. End-to-end solutions spanning process analysis, automated workflows, and SaaS product development.',
  keywords: ['Business Analyst', 'Automation', 'n8n', 'Veeva Vault', 'Flutter', 'SaaS'],
  authors: [{ name: 'Derin Sezgin' }],
  openGraph: {
    title: 'Derin Sezgin — Business Analyst & Automation Engineer',
    description: 'Business Analyst + Software Developer. End-to-end solutions.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" data-lang="tr" className={`${syne.variable} ${dmSans.variable} ${jetbrains.variable}`}>
      <body className="font-body antialiased">
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
