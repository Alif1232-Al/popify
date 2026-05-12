'use client'

import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'

export default function TopBar() {
  const { user, isAuthenticated } = useAuth()

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-margin-mobile h-16">
      <div className="flex items-center gap-xs">
        {isAuthenticated && user ? (
          <Link href="/profile" className="w-8 h-8 rounded-full overflow-hidden border border-primary/20 active:scale-95 transition-transform hover:opacity-80">
            <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
          </Link>
        ) : (
          <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container text-label-sm">
            ?
          </div>
        )}
      </div>
      <Link href={isAuthenticated ? '/' : '/landing'} className="active:scale-95 transition-transform">
        <h1 className="font-display-md text-display-md tracking-tighter text-primary drop-shadow-[0_0_12px_rgba(207,188,255,0.3)]">POPIFY</h1>
      </Link>
      <Link href="/explore" className="text-primary hover:opacity-80 transition-opacity active:scale-95">
        <span className="material-symbols-outlined">search</span>
      </Link>
    </header>
  )
}
