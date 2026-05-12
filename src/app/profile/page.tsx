'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import TrackList from '@/components/ui/TrackList'
import PlaylistCard from '@/components/ui/PlaylistCard'
import { dbSongToSong } from '@/lib/helpers'
import { getSongsByUser } from '@/lib/db/songs'
import { getUserPlaylists } from '@/lib/db/playlists'
import type { Song, Playlist } from '@/lib/types'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const [uploadedSongs, setUploadedSongs] = useState<Song[]>([])
  const [playlists, setPlaylists] = useState<Playlist[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      setLoading(false)
      return
    }
    Promise.all([
      getSongsByUser(user.id),
      getUserPlaylists(user.id),
    ])
      .then(([dbSongs, dbPlaylists]) => {
        setUploadedSongs(dbSongs.map(dbSongToSong))
        setPlaylists(dbPlaylists.map(db => ({
          id: db.id,
          name: db.name,
          description: db.description,
          coverUrl: db.cover_url || '',
          songs: [],
          creator: user.name,
          isPublic: db.is_public,
          songCount: 0,
        })))
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto pt-6 pb-8">
      {/* Profile Header */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row items-start md:items-end gap-lg mb-xl"
      >
        <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-2xl border-2 border-primary/20">
          {user ? (
            <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-surface-container flex items-center justify-center text-headline-lg text-on-surface-variant">?</div>
          )}
        </div>
        <div className="flex-1">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary mb-1 block">Profile</span>
          <h1 className="font-display-lg text-display-lg text-on-surface mb-1">{user?.name || 'User'}</h1>
          <p className="font-body-md text-on-surface-variant">{user?.email || ''}</p>
          <div className="flex items-center gap-5 mt-4">
            <div className="flex items-center gap-2">
              <span className="font-headline-lg text-headline-lg text-primary">{uploadedSongs.length}</span>
              <span className="font-label-sm text-on-surface-variant/60">Songs</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-headline-lg text-headline-lg text-primary">{playlists.length}</span>
              <span className="font-label-sm text-on-surface-variant/60">Playlists</span>
            </div>
          </div>
        </div>
        <button
          onClick={logout}
          className="glass-card h-12 px-6 rounded-full flex items-center gap-2 text-on-surface-variant hover:bg-white/10 hover:text-error transition-all active:scale-95"
        >
          <span className="material-symbols-outlined text-[20px]">logout</span>
          <span className="font-label-sm">Sign Out</span>
        </button>
      </motion.section>

      {/* Your Playlists */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-xl"
      >
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-md">Your Playlists</h2>
        {playlists.length === 0 ? (
          <p className="text-on-surface-variant/60 text-center py-8 font-body-md">No playlists yet</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter">
            {playlists.map((playlist, i) => (
              <motion.div
                key={playlist.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                <PlaylistCard playlist={playlist} />
              </motion.div>
            ))}
          </div>
        )}
      </motion.section>

      {/* Uploaded Songs */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-md">Uploaded Songs</h2>
        {uploadedSongs.length === 0 ? (
          <p className="text-on-surface-variant/60 text-center py-8 font-body-md">No uploaded songs yet</p>
        ) : (
          <TrackList songs={uploadedSongs} />
        )}
      </motion.section>
    </div>
  )
}