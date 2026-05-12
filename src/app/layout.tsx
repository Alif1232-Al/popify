'use client'

import { ReactNode, useEffect } from 'react'
import { Inter } from 'next/font/google'
import { usePathname } from 'next/navigation'
import './globals.css'
import { PlayerProvider } from '@/context/PlayerContext'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import TopBar from '@/components/layout/TopBar'
import BottomNav from '@/components/layout/BottomNav'
import Sidebar from '@/components/layout/Sidebar'
import MiniPlayer from '@/components/layout/MiniPlayer'
import FullscreenPlayerModal from '@/components/player/FullscreenPlayerModal'

const inter = Inter({ subsets: ['latin'] })

const PUBLIC_ROUTES = ['/login', '/landing']

function LayoutShell({ children }: { children: ReactNode }) {
  const { loading, isAuthenticated } = useAuth()
  const pathname = usePathname()
  const isPublic = PUBLIC_ROUTES.includes(pathname)
  const uiReady = !loading && (isPublic || (!isPublic && isAuthenticated))

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }
  }, [])

  if (!uiReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050505]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <p className="text-on-surface-variant/40 font-label-sm">POPIFY</p>
        </div>
      </div>
    )
  }

  if (isPublic) {
    return <>{children}</>
  }

  return (
    <>
      <TopBar />
      <Sidebar />
      <main className="relative z-10 pt-16 pb-36 md:pb-8 md:pl-64 md:pr-0 min-h-screen">
        {children}
      </main>
      <MiniPlayer />
      <FullscreenPlayerModal />
      <BottomNav />
    </>
  )
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/iconLogo.png" />
        <link rel="apple-touch-startup-image" href="/iconLogo.png" />
        <meta name="theme-color" content="#050505" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="POPIFY" />
        <meta name="application-name" content="POPIFY" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#050505" />
        <meta name="msapplication-TileImage" content="/iconLogo.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>POPIFY - Music for Late Night Memories</title>
      </head>
      <body className={`${inter.className} bg-[#050505] text-on-background min-h-screen mesh-gradient-bg`}>
        <div className="fixed inset-0 noise-overlay z-0 pointer-events-none" />
        <AuthProvider>
          <PlayerProvider>
            <LayoutShell>
              {children}
            </LayoutShell>
          </PlayerProvider>
        </AuthProvider>
      </body>
    </html>
  )
}