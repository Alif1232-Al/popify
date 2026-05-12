'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import { usePlayer } from '@/context/PlayerContext'
import { useFavorites } from '@/lib/hooks/useFavorites'
import TrackList from '@/components/ui/TrackList'
import { dbSongToSong } from '@/lib/helpers'
import type { Song } from '@/lib/types'

export default function FavoritesPage() {
  const { user } = useAuth()
  const { play } = usePlayer()
  const { favoriteIds, refresh } = useFavorites(user?.id)
  const [songs, setSongs] = useState<Song[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user || favoriteIds.size === 0) {
      setSongs([])
      setLoading(false)
      return
    }
    const fetchFavs = async () => {
      setLoading(true)
      try {
        const { getFavoriteSongs } = await import('@/lib/db/favorites')
        const dbSongs = await getFavoriteSongs(user.id)
        setSongs(dbSongs.map(dbSongToSong))
      } catch {
        setSongs([])
      }
      setLoading(false)
    }
    fetchFavs()
  }, [user, favoriteIds])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto pt-6 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-xl"
      >
        <div className="flex items-center gap-5 mb-5">
          <div className="w-28 h-28 rounded-2xl overflow-hidden shadow-2xl relative">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBisnywJUvtlpXkeAEwqAEPAqCE81iBwjpwQ_N6LSXJ-xd42nmJEsWqqU2E6phYH_VRWOBUU09Rwz-THnGa1dR7QORwELdlSALQh2CmM0bDe1y74OsdGyRGOp90xPQBZ4SZKCq-a3yiVRjfNQy0bc-uGVW2FXMeLiOixhdTdnZz4yEEkv2WmKF7zOPJ3UHc0B2UssLTRtUVqfw-rrBpoEn6aLbPFLtQ0seArzBad6kfygotBwfV64LpUIWY_WXXHy8QFDJKrY-Qe9s"
              alt="Favorites"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
          </div>
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary mb-1 block">Liked Songs</span>
            <h1 className="font-display-md text-display-md text-on-surface">Your Favorites</h1>
            <p className="text-on-surface-variant font-body-md mt-1">{songs.length} song{songs.length !== 1 ? 's' : ''}</p>
          </div>
        </div>

        {songs.length > 0 && (
          <button
            onClick={() => play(songs[0], songs, 0)}
            className="bg-primary text-on-primary font-headline-lg h-14 px-10 rounded-full flex items-center gap-2 play-button-glow hover:scale-105 transition-transform active:scale-95"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
            Play All
          </button>
        )}
      </motion.div>

      {/* Track List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {songs.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-on-surface-variant text-[32px]">favorite</span>
            </div>
            <p className="text-on-surface-variant/60 font-body-md">No favorites yet</p>
            <p className="text-on-surface-variant/40 font-label-sm mt-2">Tap the heart icon on any song to add it here</p>
          </div>
        ) : (
          <TrackList songs={songs} />
        )}
      </motion.div>
    </div>
  )
}