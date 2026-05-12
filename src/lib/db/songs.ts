import { supabase } from '../supabase'
import type { DbSong } from '../database.types'

export async function getAllSongs() {
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as DbSong[]
}

export async function getSongsByGenre(genre: string) {
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .eq('genre', genre)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as DbSong[]
}

export async function getSong(id: string) {
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as DbSong
}

export async function getSongsByUser(userId: string) {
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .eq('uploaded_by', userId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as DbSong[]
}

export async function createSong(song: {
  title: string
  artist: string
  genre: string
  cover_url?: string
  audio_url?: string
  source_type?: 'upload' | 'internal'
  uploaded_by: string
  duration?: number
}) {
  const { data, error } = await supabase
    .from('songs')
    .insert({
      title: song.title,
      artist: song.artist,
      genre: song.genre,
      cover_url: song.cover_url || null,
      audio_url: song.audio_url || null,
      source_type: song.source_type || 'upload',
      uploaded_by: song.uploaded_by,
      duration: song.duration || 0,
    } as never)
    .select()
    .single()

  if (error) throw error
  return data as unknown as DbSong
}

export async function updateSong(
  id: string,
  updates: {
    title?: string
    artist?: string
    genre?: string
    cover_url?: string
    audio_url?: string
    duration?: number
  }
) {
  const { data, error } = await supabase
    .from('songs')
    .update(updates as never)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as unknown as DbSong
}

export async function deleteSong(id: string) {
  const { error } = await supabase
    .from('songs')
    .delete()
    .eq('id', id)

  if (error) throw error
}

export async function incrementPlays(id: string) {
  const { error } = await supabase.rpc('increment_song_plays' as never, {
    song_id: id,
  } as never)

  if (error) throw error
}

export async function searchSongs(query: string) {
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .or(
      `title.ilike.%${query}%,artist.ilike.%${query}%,genre.ilike.%${query}%`
    )
    .order('created_at', { ascending: false })
    .limit(50)

  if (error) throw error
  return data as DbSong[]
}