'use client'

import { Song } from '@/lib/types'
import { usePlayer } from '@/context/PlayerContext'

interface SongCardProps {
  song: Song
  queue?: Song[]
  index?: number
}

export default function SongCard({ song, queue, index }: SongCardProps) {
  const { play, currentSong, isPlaying, togglePlay } = usePlayer()
  const isActive = currentSong?.id === song.id

  const handlePlay = () => {
    if (isActive) {
      togglePlay()
    } else {
      play(song, queue, index)
    }
  }

  return (
    <div className="min-w-[160px] md:min-w-[200px] flex flex-col gap-1 group cursor-pointer" onClick={handlePlay}>
      <div className="relative aspect-square rounded-2xl overflow-hidden glass-card">
        <img
          src={song.coverUrl}
          alt={song.title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          {isActive && isPlaying ? (
            <span className="material-symbols-outlined text-white text-5xl drop-shadow-lg" style={{ fontVariationSettings: "'FILL' 1" }}>pause_circle</span>
          ) : (
            <span className="material-symbols-outlined text-white text-5xl drop-shadow-lg" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
          )}
        </div>
        {isActive && (
          <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(207,188,255,0.8)]"></div>
        )}
      </div>
      <h3 className="font-headline-lg-mobile text-on-surface font-semibold truncate mt-1">{song.title}</h3>
      <p className="text-on-surface-variant/60 text-label-sm truncate">{song.artist}</p>
    </div>
  )
}
