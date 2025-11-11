import type { Metadata } from 'next'
import { DefaultSeo } from 'next-seo'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'FindingMENA - Connect with Top Agencies',
  description: 'Discover and connect with award-winning agencies across the MENA region',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
