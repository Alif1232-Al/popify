import { supabase } from './supabase'

const SONG_BUCKET = 'songs'
const COVER_BUCKET = 'covers'

export async function uploadSongAudio(
  file: File,
  userId: string,
  onProgress?: (percent: number) => void
) {
  const ext = file.name.split('.').pop()
  const path = `${userId}/${crypto.randomUUID()}.${ext}`

  const { data, error } = await supabase.storage
    .from(SONG_BUCKET)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    })

  if (error) throw error

  const { data: urlData } = supabase.storage
    .from(SONG_BUCKET)
    .getPublicUrl(data.path)

  return { path: data.path, url: urlData.publicUrl }
}

export async function uploadCoverImage(
  file: File,
  userId: string
) {
  const ext = file.name.split('.').pop()
  const path = `${userId}/${crypto.randomUUID()}.${ext}`

  const { data, error } = await supabase.storage
    .from(COVER_BUCKET)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    })

  if (error) throw error

  const { data: urlData } = supabase.storage
    .from(COVER_BUCKET)
    .getPublicUrl(data.path)

  return { path: data.path, url: urlData.publicUrl }
}

export async function deleteSongAudio(path: string) {
  const { error } = await supabase.storage
    .from(SONG_BUCKET)
    .remove([path])

  if (error) throw error
}

export async function deleteCoverImage(path: string) {
  const { error } = await supabase.storage
    .from(COVER_BUCKET)
    .remove([path])

  if (error) throw error
}

export function getSongAudioUrl(path: string) {
  const { data } = supabase.storage
    .from(SONG_BUCKET)
    .getPublicUrl(path)

  return data.publicUrl
}

export function getCoverImageUrl(path: string) {
  const { data } = supabase.storage
    .from(COVER_BUCKET)
    .getPublicUrl(path)

  return data.publicUrl
}