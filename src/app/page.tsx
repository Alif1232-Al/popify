'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { usePlayer } from '@/context/PlayerContext'
import SongCard from '@/components/ui/SongCard'
import TrackList from '@/components/ui/TrackList'
import { dbSongToSong } from '@/lib/helpers'
import { getAllSongs } from '@/lib/db/songs'
import type { Song } from '@/lib/types'

export default function HomePage() {
  const { play } = usePlayer()
  const [greeting] = useState(() => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 18) return 'Good Afternoon'
    return 'Good Evening'
  })

  const [songs, setSongs] = useState<Song[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllSongs()
      .then(dbSongs => setSongs(dbSongs.map(dbSongToSong)))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const featuredSongs = songs.slice(0, 3)
  const latestSongs = songs.slice(0, 6)
  const trending = [...songs].sort((a, b) => b.plays - a.plays)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto pt-6 pb-8">
      {/* Greeting + Quick Play */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-xl"
      >
        <div className="flex items-center justify-between mb-md">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">{greeting}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {featuredSongs.length === 0 ? (
            <p className="text-on-surface-variant/60 font-body-md col-span-3 text-center py-8">No songs yet</p>
          ) : (
            featuredSongs.map((song, i) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => play(song, songs, i)}
                className="glass-card p-3 rounded-2xl flex items-center gap-3 group cursor-pointer hover:bg-white/[0.08] transition-all active:scale-[0.97]"
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden shadow-lg flex-shrink-0">
                  <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-semibold block truncate">{song.title}</span>
                  <span className="font-label-sm text-on-surface-variant/60 truncate block">{song.artist}</span>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); play(song, songs, i) }}
                  className="ml-auto w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-[0_0_15px_rgba(207,188,255,0.4)] flex-shrink-0 active:scale-90"
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </button>
              </motion.div>
            ))
          )}
        </div>
      </motion.section>

      {/* Latest */}
      <section className="mb-xl overflow-hidden">
        <div className="flex justify-between items-end mb-md px-1">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Latest Uploads</h2>
        </div>
        {latestSongs.length === 0 ? (
          <p className="text-on-surface-variant/60 text-center py-12 font-body-md">No songs yet</p>
        ) : (
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1 -mx-margin-mobile px-margin-mobile">
            {latestSongs.map((song, i) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <SongCard song={song} queue={songs} index={i} />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Trending Now */}
      {trending.length > 0 && (
        <section className="mb-xl">
          <div className="flex items-center justify-between mb-md px-1">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Trending Now</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
            {/* Featured Large */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden glass-card h-72 md:h-auto group"
            >
              <img
                src={trending[0].coverUrl}
                alt="Featured"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent flex flex-col justify-end p-lg">
                <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-label-sm w-fit mb-2 backdrop-blur-md border border-primary/30">
                  TOP TRENDING
                </span>
                <h3 className="font-display-md text-display-md text-white mb-1">{trending[0].artist}</h3>
                <p className="text-on-surface-variant mb-4 max-w-xs font-body-md">{trending[0].title}</p>
                <button
                  onClick={() => play(trending[0], songs, 0)}
                  className="bg-primary text-on-primary px-lg py-3 rounded-full font-headline-lg-mobile w-fit hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(207,188,255,0.3)]"
                >
                  Listen Now
                </button>
              </div>
            </motion.div>

            {/* Trending Ranks */}
            {trending.slice(1, 5).map((song, i) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="md:col-span-2 glass-card rounded-2xl p-4 flex items-center gap-4 hover:bg-white/[0.05] transition-all cursor-pointer active:scale-[0.98]"
                onClick={() => play(song, songs, songs.indexOf(song))}
              >
                <span className="text-display-md text-on-surface-variant/[0.12] font-bold min-w-[36px]">{String(i + 2).padStart(2, '0')}</span>
                <div className="w-12 h-12 rounded-lg bg-surface-container flex-shrink-0 overflow-hidden shadow-md">
                  <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow min-w-0">
                  <h4 className="font-body-lg text-on-surface font-medium truncate">{song.title}</h4>
                  <p className="text-label-sm text-on-surface-variant truncate">{song.artist}</p>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant/60 hover:text-primary transition-colors">more_vert</span>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* All Songs */}
      {songs.length > 0 && (
        <section className="mb-gutter">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-md px-1">All Songs</h2>
          <TrackList songs={songs} showAlbum={false} compact />
        </section>
      )}
    </div>
  )
}