import { supabase } from '../supabase'
import type { DbSong, DbFavorite } from '../database.types'

export async function getFavoriteSongs(userId: string) {
  const { data, error } = await supabase
    .from('favorites')
    .select('song_id')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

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

export async function addFavorite(userId: string, songId: string) {
  const { data, error } = await supabase
    .from('favorites')
    .insert({ user_id: userId, song_id: songId } as never)
    .select()
    .single()

  if (error) throw error
  return data as unknown as DbFavorite
}

export async function removeFavorite(userId: string, songId: string) {
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('song_id', songId)

  if (error) throw error
}

export async function isFavorite(userId: string, songId: string) {
  const { data, error } = await supabase
    .from('favorites')
    .select('id')
    .eq('user_id', userId)
    .eq('song_id', songId)
    .maybeSingle()

  if (error) throw error
  return data !== null
}

export async function getFavoriteIds(userId: string) {
  const { data, error } = await supabase
    .from('favorites')
    .select('song_id')
    .eq('user_id', userId)

  if (error) throw error
  return (data || []).map(item => (item as { song_id: string }).song_id)
}