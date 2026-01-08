import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Navbar } from '@/components/shared/navbar'
import { ThemeProvider } from '@/components/shared/theme-provider'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'VTON MVP - Virtual Try-On Platform',
  description: 'Virtual Try-On platform for Jewelry and Fashion',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} min-h-screen bg-background font-sans antialiased`}
      >
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
