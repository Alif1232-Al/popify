'use client'

import Link from 'next/link'
import { Playlist } from '@/lib/types'

interface PlaylistCardProps {
  playlist: Playlist
}

export default function PlaylistCard({ playlist }: PlaylistCardProps) {
  return (
    <Link
      href={`/playlist?id=${playlist.id}`}
      className="group block"
    >
      <div className="relative aspect-square rounded-2xl overflow-hidden glass-card mb-2">
        <img
          src={playlist.coverUrl}
          alt={playlist.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-primary/90 text-on-primary flex items-center justify-center shadow-[0_0_24px_rgba(207,188,255,0.4)]">
            <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
          </div>
        </div>
      </div>
      <h3 className="font-headline-lg-mobile text-on-surface font-semibold truncate">{playlist.name}</h3>
      <p className="text-on-surface-variant/60 text-label-sm truncate">{playlist.songCount} songs</p>
    </Link>
  )
}
