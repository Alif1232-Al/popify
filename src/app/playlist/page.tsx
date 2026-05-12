'use client'

import { useState, useEffect, Suspense } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams, useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { usePlayer } from '@/context/PlayerContext'
import TrackList from '@/components/ui/TrackList'
import PlaylistCard from '@/components/ui/PlaylistCard'
import CreatePlaylistModal from '@/components/playlist/CreatePlaylistModal'
import { dbSongToSong } from '@/lib/helpers'
import { getUserPlaylists, getPlaylist, getPlaylistSongs, removeSongFromPlaylist, addSongToPlaylist } from '@/lib/db/playlists'
import { getAllSongs } from '@/lib/db/songs'
import type { Song, Playlist as PlaylistType } from '@/lib/types'
import type { DbPlaylist } from '@/lib/database.types'

function PlaylistContent() {
  const { user } = useAuth()
  const searchParams = useSearchParams()
  const router = useRouter()
  const playlistId = searchParams.get('id')
  const [playlists, setPlaylists] = useState<PlaylistType[]>([])
  const [allSongs, setAllSongs] = useState<Song[]>([])
  const [activePlaylist, setActivePlaylist] = useState<{
    db: DbPlaylist
    songs: Song[]
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [showAddSong, setShowAddSong] = useState(false)
  const { play } = usePlayer()

  const fetchData = () => {
    if (!user) return
    Promise.all([
      getUserPlaylists(user.id),
      getAllSongs(),
    ])
      .then(([dbPlaylists, dbSongs]) => {
        const allSongsList = dbSongs.map(dbSongToSong)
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
        setAllSongs(allSongsList)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchData() }, [user])

  useEffect(() => {
    if (!playlistId) {
      setActivePlaylist(null)
      return
    }
    setLoading(true)
    Promise.all([
      getPlaylist(playlistId),
      getPlaylistSongs(playlistId),
    ])
      .then(([dbPlaylist, dbSongs]) => {
        setActivePlaylist({ db: dbPlaylist, songs: dbSongs.map(dbSongToSong) })
      })
      .catch(() => setActivePlaylist(null))
      .finally(() => setLoading(false))
  }, [playlistId])

  const handleAddSongToPlaylist = async (songId: string) => {
    if (!playlistId) return
    try {
      await addSongToPlaylist(playlistId, songId)
      const songs = await getPlaylistSongs(playlistId)
      setActivePlaylist(prev => prev ? { ...prev, songs: songs.map(dbSongToSong) } : null)
      setShowAddSong(false)
    } catch {}
  }

  const handleRemoveSong = async (songId: string) => {
    if (!playlistId) return
    try {
      await removeSongFromPlaylist(playlistId, songId)
      setActivePlaylist(prev => prev ? { ...prev, songs: prev.songs.filter(s => s.id !== songId) } : null)
    } catch {}
  }

  const songsNotInPlaylist = allSongs.filter(s => !activePlaylist?.songs.find(ps => ps.id === s.id))

  if (activePlaylist) {
    return (
      <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto pt-6 pb-8">
        <button
          onClick={() => { router.push('/playlist'); setActivePlaylist(null) }}
          className="text-primary hover:opacity-80 transition-opacity mb-md flex items-center gap-2 active:scale-95"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          <span className="font-label-sm">Back to Library</span>
        </button>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row gap-lg mb-xl items-end"
        >
          <div className="w-full md:w-72 aspect-square rounded-2xl overflow-hidden shadow-2xl relative group">
            <img
              src={activePlaylist.db.cover_url || allSongs[0]?.coverUrl || ''}
              alt={activePlaylist.db.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
          </div>
          <div className="flex-1 flex flex-col items-start">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">
              {activePlaylist.db.is_public ? 'Public Playlist' : 'Private Playlist'}
            </span>
            <h2 className="font-display-lg text-display-lg mb-1 text-on-surface drop-shadow-md">{activePlaylist.db.name}</h2>
            <p className="font-body-md text-on-surface-variant mb-4 max-w-2xl">{activePlaylist.db.description}</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  if (activePlaylist.songs.length > 0) {
                    play(activePlaylist.songs[0], activePlaylist.songs, 0)
                  }
                }}
                className="bg-primary text-on-primary font-headline-lg h-12 px-8 rounded-full flex items-center gap-2 play-button-glow hover:scale-105 transition-transform active:scale-95"
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                Play All
              </button>
              <button
                onClick={() => setShowAddSong(true)}
                className="glass-card h-12 w-12 rounded-full flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors border border-white/10 active:scale-90"
              >
                <span className="material-symbols-outlined text-[20px]">playlist_add</span>
              </button>
            </div>
          </div>
        </motion.section>

        {/* Add song panel */}
        {showAddSong && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="glass-card rounded-2xl p-4 mb-6 overflow-hidden"
          >
            <h3 className="font-headline-lg-mobile text-on-surface mb-3">Add Song</h3>
            {songsNotInPlaylist.length === 0 ? (
              <p className="text-on-surface-variant/60 font-body-md text-center py-4">All songs are already in this playlist</p>
            ) : (
              <div className="flex flex-col gap-2 max-h-48 overflow-y-auto no-scrollbar">
                {songsNotInPlaylist.map(song => (
                  <button
                    key={song.id}
                    onClick={() => handleAddSongToPlaylist(song.id)}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 transition-colors text-left"
                  >
                    <div className="w-9 h-9 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-body-md text-on-surface truncate">{song.title}</p>
                      <p className="font-label-sm text-on-surface-variant/70 truncate">{song.artist}</p>
                    </div>
                    <span className="material-symbols-outlined text-primary text-[20px]">add</span>
                  </button>
                ))}
              </div>
            )}
            <button
              onClick={() => setShowAddSong(false)}
              className="mt-3 text-on-surface-variant/60 font-label-sm hover:text-on-surface transition-colors"
            >
              Cancel
            </button>
          </motion.div>
        )}

        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          {activePlaylist.songs.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-on-surface-variant text-[32px]">library_music</span>
              </div>
              <p className="text-on-surface-variant/60 font-body-md">No songs in this playlist</p>
              <p className="text-on-surface-variant/40 font-label-sm mt-2">Tap the + button to add songs</p>
            </div>
          ) : (
            <TrackList
              songs={activePlaylist.songs}
              onRemoveFromPlaylist={handleRemoveSong}
            />
          )}
        </motion.section>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto pt-6 pb-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-lg">
          <h2 className="font-display-md text-display-md text-on-surface">Your Library</h2>
          {user && (
            <button
              onClick={() => setShowCreate(true)}
              className="text-primary font-label-sm flex items-center gap-1 hover:underline opacity-80 hover:opacity-100 transition-opacity active:scale-95"
            >
              <span className="material-symbols-outlined text-[20px]">add</span>
              New Playlist
            </button>
          )}
        </div>

        {playlists.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-on-surface-variant text-[32px]">library_music</span>
            </div>
            <p className="text-on-surface-variant/60 font-body-md">No playlists yet</p>
            <p className="text-on-surface-variant/40 font-label-sm mt-2">Create your first playlist to get started</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter">
            {playlists.map((playlist, i) => (
              <motion.div
                key={playlist.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <PlaylistCard playlist={playlist} />
              </motion.div>
            ))}
          </div>
        )}

        {allSongs.length > 0 && (
          <>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-xl mb-md">All Songs</h2>
            <TrackList songs={allSongs} />
          </>
        )}
      </motion.div>

      <CreatePlaylistModal
        open={showCreate}
        userId={user?.id || ''}
        onClose={() => setShowCreate(false)}
        onCreated={fetchData}
      />
    </div>
  )
}

export default function PlaylistPage() {
  return (
    <Suspense fallback={
      <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto pt-6 pb-8">
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
        </div>
      </div>
    }>
      <PlaylistContent />
    </Suspense>
  )
}