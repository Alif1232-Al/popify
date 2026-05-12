'use client'

import { Song } from '@/lib/types'
import { usePlayer } from '@/context/PlayerContext'
import { useAuth } from '@/context/AuthContext'
import { useFavorites } from '@/lib/hooks/useFavorites'

interface TrackListProps {
  songs: Song[]
  showIndex?: boolean
  showAlbum?: boolean
  compact?: boolean
  onRemoveFromPlaylist?: (songId: string) => void
}

export default function TrackList({ songs, showIndex = true, showAlbum = true, compact = false, onRemoveFromPlaylist }: TrackListProps) {
  const { play, currentSong, isPlaying, togglePlay } = usePlayer()
  const { user } = useAuth()
  const { isFavorite, toggle } = useFavorites(user?.id)

  const handlePlay = (song: Song, index: number) => {
    if (currentSong?.id === song.id) {
      togglePlay()
    } else {
      play(song, songs, index)
    }
  }

  return (
    <div className="flex flex-col gap-base">
      {songs.map((song, index) => {
        const isActive = currentSong?.id === song.id
        const fav = isFavorite(song.id)
        return (
          <div
            key={song.id}
            onClick={() => handlePlay(song, index)}
            className={`grid grid-cols-[40px_1fr_40px_60px${onRemoveFromPlaylist ? '_40px' : ''}] ${!compact && showAlbum && !onRemoveFromPlaylist ? 'md:grid-cols-[40px_1fr_1fr_40px_60px]' : ''} ${!compact && showAlbum && onRemoveFromPlaylist ? 'md:grid-cols-[40px_1fr_1fr_40px_60px_40px]' : ''} gap-gutter px-md py-2.5 items-center rounded-xl hover:bg-white/5 transition-all group cursor-pointer ${
              isActive ? 'active-row-glow' : ''
            }`}
          >
            {/* Index / Play Button */}
            <div className={`text-center font-label-sm ${isActive ? 'text-primary' : 'text-on-surface-variant/60'}`}>
              <span className="group-hover:hidden">{isActive ? (
                <div className="flex items-center justify-center gap-0.5">
                  <div className="w-0.5 bg-primary music-bar rounded-full" style={{ animationDelay: '0s' }}></div>
                  <div className="w-0.5 bg-primary music-bar rounded-full" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-0.5 bg-primary music-bar rounded-full" style={{ animationDelay: '0.4s' }}></div>
                </div>
              ) : index + 1}</span>
              <span className={`material-symbols-outlined hidden group-hover:block text-[20px] ${isActive ? 'text-primary' : 'text-on-surface'}`}
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {isActive && isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </div>

            {/* Title + Artist */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 shadow-md">
                <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover" />
              </div>
              <div className="truncate">
                <p className={`font-body-md truncate ${isActive ? 'text-primary font-medium' : 'text-on-surface'}`}>{song.title}</p>
                <p className="font-label-sm text-on-surface-variant/80 truncate">{song.artist}</p>
              </div>
            </div>

            {/* Favorite */}
            <div className="flex justify-center">
              <button
                onClick={e => { e.stopPropagation(); toggle(song.id) }}
                className={`transition-all active:scale-90 ${fav ? 'text-primary' : 'text-on-surface-variant/30 hover:text-on-surface-variant/60'}`}
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={fav ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  favorite
                </span>
              </button>
            </div>

            {/* Album (desktop only) */}
            {!compact && showAlbum && (
              <div className="hidden md:block font-body-md text-on-surface-variant/60 truncate">{song.album}</div>
            )}

            {/* Duration */}
            <div className="text-right font-label-sm text-on-surface-variant/60">{song.duration}</div>

            {/* Remove from playlist */}
            {onRemoveFromPlaylist && (
              <div className="flex justify-center">
                <button
                  onClick={e => { e.stopPropagation(); onRemoveFromPlaylist(song.id) }}
                  className="text-on-surface-variant/30 hover:text-error transition-colors active:scale-90"
                >
                  <span className="material-symbols-outlined text-[18px]">remove_circle</span>
                </button>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}