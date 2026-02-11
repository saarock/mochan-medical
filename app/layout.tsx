import React from 'react'
import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import { ThemeProvider } from 'next-themes'

import './globals.css'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'Shankat Mochan Pharmacy | Premium Healthcare Solutions',
  description:
    'Your trusted pharmacy in Kathmandu. Quality medicines, surgical supplies, general medicine, and derma/cosmetics.',
  generator: 'v0.app',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={outfit.variable}>
      <body className="font-sans antialiased bg-background text-foreground grain">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
