'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { usePlayer } from '@/context/PlayerContext'
import { dbSongToSong, GENRE_IMAGES } from '@/lib/helpers'
import { getAllSongs, searchSongs } from '@/lib/db/songs'
import type { Song } from '@/lib/types'

export default function ExplorePage() {
  const [search, setSearch] = useState('')
  const [songs, setSongs] = useState<Song[]>([])
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([])
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)
  const { play } = usePlayer()
  const router = useRouter()

  useEffect(() => {
    getAllSongs()
      .then(dbSongs => setSongs(dbSongs.map(dbSongToSong)))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (!search.trim()) {
      setFilteredSongs([])
      setSearching(false)
      return
    }
    setSearching(true)
    const timer = setTimeout(async () => {
      try {
        const results = await searchSongs(search.trim())
        setFilteredSongs(results.map(dbSongToSong))
      } catch {
        const local = songs.filter(s =>
          s.title.toLowerCase().includes(search.toLowerCase()) ||
          s.artist.toLowerCase().includes(search.toLowerCase()) ||
          s.genre.toLowerCase().includes(search.toLowerCase())
        )
        setFilteredSongs(local)
      }
      setSearching(false)
    }, 300)
    return () => clearTimeout(timer)
  }, [search, songs])

  const genreGroups = useMemo(() => {
    const map = new Map<string, Song[]>()
    for (const song of songs) {
      const g = song.genre
      if (!map.has(g)) map.set(g, [])
      map.get(g)!.push(song)
    }
    return Array.from(map.entries())
      .sort((a, b) => b[1].length - a[1].length)
  }, [songs])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    )
  }

  const discoverySongs = songs.slice(0, 6)

  return (
    <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto pt-6 pb-8">
      {/* Search */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="relative group">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60 group-focus-within:text-primary transition-colors">search</span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="What do you want to listen to?"
            className="w-full h-14 pl-12 pr-4 bg-surface-container-low border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-2xl glass-panel text-body-md transition-all outline-none placeholder:text-on-surface-variant/40"
          />
        </div>
      </motion.section>

      {/* Genre Bento Grid */}
      {!search && genreGroups.length > 0 && (
        <section className="mb-12">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-6 px-1">Browse all</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
            {genreGroups.slice(0, 7).map(([name, genreSongs], i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => router.push(`/explore/${encodeURIComponent(name)}`)}
                className={`${i === 0 ? 'col-span-2 row-span-2' : 'col-span-1'} rounded-2xl overflow-hidden relative aspect-square md:aspect-auto group cursor-pointer glass-panel`}
              >
                {i === 0 && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
                )}
                <img
                  src={GENRE_IMAGES[name] || GENRE_IMAGES.Pop}
                  alt={name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-[5]"></div>
                <div className={`absolute ${i === 0 ? 'bottom-6 left-6' : 'bottom-4 left-4'} z-20`}>
                  <span className={`${i === 0 ? 'text-display-md font-display-md' : 'text-headline-lg font-headline-lg'} text-white drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]`}>
                    {name}
                  </span>
                  <div className={`${i === 0 ? 'mt-2' : 'mt-1'}`}>
                    <span className="text-white/70 font-label-sm">{genreSongs.length} song{genreSongs.length !== 1 ? 's' : ''}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Remaining genres as smaller horizontal chips */}
          {genreGroups.length > 7 && (
            <div className="flex flex-wrap gap-2 mt-4 px-1">
              {genreGroups.slice(7).map(([name, genreSongs]) => (
                <button
                  key={name}
                  onClick={() => router.push(`/explore/${encodeURIComponent(name)}`)}
                  className="px-4 py-2 rounded-full bg-surface-container-highest/60 hover:bg-surface-container-highest border border-white/5 text-on-surface-variant font-label-sm text-label-sm transition-all active:scale-90 flex items-center gap-1.5"
                >
                  {name}
                  <span className="text-on-surface-variant/40">({genreSongs.length})</span>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Empty state */}
      {!search && genreGroups.length === 0 && songs.length === 0 && (
        <section className="mb-12 text-center py-12">
          <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-on-surface-variant text-[32px]">music_note</span>
          </div>
          <p className="text-on-surface-variant/60 font-body-md">No songs yet</p>
          <p className="text-on-surface-variant/40 font-label-sm mt-2">Upload a song to see genres here</p>
        </section>
      )}

      {/* Discovery / Search Results */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6 px-1">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            {search ? 'Search Results' : 'Discovery'}
          </h2>
        </div>

        {search ? (
          <div className="flex flex-col gap-3">
            {searching ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-6 h-6 rounded-full border-2 border-primary border-t-transparent animate-spin" />
              </div>
            ) : filteredSongs.length === 0 ? (
              <p className="text-on-surface-variant/60 text-center py-xl font-body-md">No songs found</p>
            ) : (
              filteredSongs.map((song, i) => (
                <motion.div
                  key={song.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="glass-panel p-3 rounded-2xl flex items-center gap-3 hover:bg-surface-container-high transition-all cursor-pointer group active:scale-[0.98]"
                  onClick={() => play(song)}
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 shadow-md">
                    <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-body-lg text-on-surface font-semibold truncate">{song.title}</h3>
                    <p className="font-label-sm text-on-surface-variant/70 truncate">{song.artist} &middot; {song.genre}</p>
                  </div>
                  <span className="font-label-sm text-on-surface-variant/50">{song.duration}</span>
                </motion.div>
              ))
            )}
          </div>
        ) : (
          <div className="flex overflow-x-auto no-scrollbar gap-4 pb-6 -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0">
            {discoverySongs.length === 0 ? (
              <p className="text-on-surface-variant/60 text-center w-full py-12 font-body-md">No songs yet</p>
            ) : (
              discoverySongs.map((song, i) => (
                <motion.div
                  key={song.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="min-w-[260px] md:min-w-[300px] glass-panel p-4 rounded-2xl group cursor-pointer transition-all hover:bg-surface-container-high active:scale-[0.98]"
                  onClick={() => play(song, songs, i)}
                >
                  <div className="relative aspect-square rounded-xl overflow-hidden mb-4">
                    <img
                      src={song.coverUrl}
                      alt={song.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                    <button className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-primary text-on-primary shadow-xl flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all active:scale-90">
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                    </button>
                  </div>
                  <h3 className="font-body-lg text-on-surface font-semibold mb-1 truncate">{song.title}</h3>
                  <p className="font-label-sm text-on-surface-variant/70 truncate">{song.artist}</p>
                </motion.div>
              ))
            )}
          </div>
        )}
      </section>
    </div>
  )
}