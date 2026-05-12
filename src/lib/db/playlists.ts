import { supabase } from '../supabase'
import type { DbPlaylist, DbPlaylistSong, DbSong } from '../database.types'

export async function getPlaylists(userId: string) {
  const { data, error } = await supabase
    .from('playlists')
    .select('*')
    .or(`user_id.eq.${userId},is_public.eq.true`)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as DbPlaylist[]
}

export async function getUserPlaylists(userId: string) {
  const { data, error } = await supabase
    .from('playlists')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as DbPlaylist[]
}

export async function getPlaylist(id: string) {
  const { data, error } = await supabase
    .from('playlists')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as DbPlaylist
}

export async function getPlaylistSongs(playlistId: string) {
  const { data, error } = await supabase
    .from('playlist_songs')
    .select('song_id')
    .eq('playlist_id', playlistId)
    .order('position', { ascending: true })

  if (error) throw error
  if (!data || data.length === 0) return []

  const songIds = data.map(item => (item as { song_id: string }).song_id)
  if (songIds.length === 0) return []

  const { data: songs, error: songsError } = await supabase
    .from('songs')
    .select('*')
    .in('id', songIds)

  if (songsError) throw songsError
  return (songs || []) as DbSong[]
}

export async function createPlaylist(playlist: {
  name: string
  description?: string
  cover_url?: string
  user_id: string
  is_public?: boolean
}) {
  const { data, error } = await supabase
    .from('playlists')
    .insert({
      name: playlist.name,
      description: playlist.description || '',
      cover_url: playlist.cover_url || null,
      user_id: playlist.user_id,
      is_public: playlist.is_public || false,
    } as never)
    .select()
    .single()

  if (error) throw error
  return data as unknown as DbPlaylist
}

export async function updatePlaylist(
  id: string,
  updates: {
    name?: string
    description?: string
    cover_url?: string
    is_public?: boolean
  }
) {
  const { data, error } = await supabase
    .from('playlists')
    .update(updates as never)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as unknown as DbPlaylist
}

export async function deletePlaylist(id: string) {
  const { error } = await supabase
    .from('playlists')
    .delete()
    .eq('id', id)

  if (error) throw error
}

export async function addSongToPlaylist(
  playlistId: string,
  songId: string,
  position?: number
) {
  const { data, error } = await supabase
    .from('playlist_songs')
    .insert({
      playlist_id: playlistId,
      song_id: songId,
      position: position ?? 0,
    } as never)
    .select()
    .single()

  if (error) throw error
  return data as unknown as DbPlaylistSong
}

export async function removeSongFromPlaylist(playlistId: string, songId: string) {
  const { error } = await supabase
    .from('playlist_songs')
    .delete()
    .eq('playlist_id', playlistId)
    .eq('song_id', songId)

  if (error) throw error
}