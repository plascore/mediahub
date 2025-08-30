import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { PlayerRoot } from '@/components/PlayerRoot'
import { Navigation } from '@/components/Navigation'
import { AuthProvider } from '@/lib/auth'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MediaHub - Your Personal Media Library',
  description: 'Collect, organize, and play all media you love - images, videos, music, and writing',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <div className="min-h-screen bg-background text-foreground">
            <Navigation />
            <main className="pb-24">
              {children}
            </main>
            <PlayerRoot />
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}
