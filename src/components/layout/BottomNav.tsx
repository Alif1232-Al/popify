'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/explore', label: 'Explore', icon: 'explore' },
  { href: '/playlist', label: 'Library', icon: 'library_music' },
  { href: '/upload', label: 'Upload', icon: 'cloud_upload' },
  { href: '/favorites', label: 'Favorites', icon: 'favorite' },
  { href: '/profile', label: 'Profile', icon: 'person' },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="md:hidden fixed bottom-0 w-full z-40 rounded-t-xl bg-surface-container/60 backdrop-blur-2xl border-t border-white/5 shadow-[0_-8px_32px_rgba(0,0,0,0.4)] flex items-center justify-between px-2 pb-1 h-[64px]">
      {navItems.map(item => {
        const isActive = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center min-w-0 flex-1 py-1 active:scale-90 transition-transform duration-200 ${
              isActive
                ? 'text-primary drop-shadow-[0_0_12px_rgba(207,188,255,0.4)]'
                : 'text-on-surface-variant/60 hover:text-primary'
            }`}
          >
            <span
              className="material-symbols-outlined text-[20px] leading-none"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              {item.icon}
            </span>
            <span className={`text-[10px] leading-tight mt-0.5 font-medium ${isActive ? 'text-primary' : 'text-on-surface-variant/60'}`}>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
