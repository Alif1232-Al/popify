'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { usePlayer } from '@/context/PlayerContext'
import TrackList from '@/components/ui/TrackList'
import { dbSongToSong, GENRE_IMAGES } from '@/lib/helpers'
import { getSongsByGenre } from '@/lib/db/songs'
import type { Song } from '@/lib/types'

export default function GenrePage() {
  const params = useParams()
  const router = useRouter()
  const genre = decodeURIComponent(params.genre as string)
  const [songs, setSongs] = useState<Song[]>([])
  const [loading, setLoading] = useState(true)
  const { play } = usePlayer()

  useEffect(() => {
    getSongsByGenre(genre)
      .then(dbSongs => setSongs(dbSongs.map(dbSongToSong)))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [genre])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto pt-6 pb-8">
      <button
        onClick={() => router.push('/explore')}
        className="text-primary hover:opacity-80 transition-opacity mb-md flex items-center gap-2 active:scale-95"
      >
        <span className="material-symbols-outlined">arrow_back</span>
        <span className="font-label-sm">Back to Explore</span>
      </button>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row gap-lg mb-xl items-end"
      >
        <div className="w-full md:w-72 aspect-square rounded-2xl overflow-hidden shadow-2xl relative group">
          <img
            src={GENRE_IMAGES[genre] || GENRE_IMAGES.Pop}
            alt={genre}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
        </div>
        <div className="flex-1 flex flex-col items-start">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Genre</span>
          <h2 className="font-display-lg text-display-lg mb-1 text-on-surface drop-shadow-md">{genre}</h2>
          <p className="font-body-md text-on-surface-variant mb-4">{songs.length} song{songs.length !== 1 ? 's' : ''}</p>
          {songs.length > 0 && (
            <div className="flex items-center gap-4">
              <button
                onClick={() => play(songs[0], songs, 0)}
                className="bg-primary text-on-primary font-headline-lg h-14 px-10 rounded-full flex items-center gap-2 play-button-glow hover:scale-105 transition-transform active:scale-95"
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                Play All
              </button>
            </div>
          )}
        </div>
      </motion.section>

      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        {songs.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-on-surface-variant text-[32px]">music_note</span>
            </div>
            <p className="text-on-surface-variant/60 font-body-md">No songs in this genre yet</p>
            <p className="text-on-surface-variant/40 font-label-sm mt-2">Upload a song with this genre to see it here</p>
          </div>
        ) : (
          <TrackList songs={songs} />
        )}
      </motion.section>
    </div>
  )
}