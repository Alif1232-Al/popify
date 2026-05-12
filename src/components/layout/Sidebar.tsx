'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

const navItems = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/explore', label: 'Explore', icon: 'explore' },
  { href: '/playlist', label: 'Library', icon: 'library_music' },
  { href: '/favorites', label: 'Favorites', icon: 'favorite' },
  { href: '/upload', label: 'Upload', icon: 'cloud_upload' },
  { href: '/profile', label: 'Profile', icon: 'person' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, isAuthenticated } = useAuth()

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 z-50 flex-col bg-surface/90 backdrop-blur-xl border-r border-white/5">
      {/* Logo */}
      <div className="h-16 flex items-center px-margin-mobile border-b border-white/5">
        <Link href={isAuthenticated ? '/' : '/landing'} className="flex items-center gap-3 active:scale-95 transition-transform">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_12px_rgba(207,188,255,0.3)]">
            <span className="material-symbols-outlined text-[18px] text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>music_note</span>
          </div>
          <h1 className="font-display-md text-display-md tracking-tighter text-primary">POPIFY</h1>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-md px-3 space-y-0.5">
        {navItems.map(item => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all active:scale-95 ${
                isActive
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-on-surface-variant/60 hover:text-primary hover:bg-white/5'
              }`}
            >
              <span
                className="material-symbols-outlined text-[22px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              <span className={`font-body-md ${isActive ? 'font-medium' : ''}`}>{item.label}</span>
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_rgba(207,188,255,0.6)]" />}
            </Link>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-white/5">
        <Link href="/profile" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 transition-colors active:scale-95">
          <div className="w-9 h-9 rounded-full overflow-hidden border border-primary/20">
            {user ? (
              <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-surface-container flex items-center justify-center text-label-sm">?</div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-body-md text-on-surface truncate">{user?.name || 'User'}</p>
            <p className="font-label-sm text-on-surface-variant/60 truncate">View Profile</p>
          </div>
        </Link>
      </div>
    </aside>
  )
}
