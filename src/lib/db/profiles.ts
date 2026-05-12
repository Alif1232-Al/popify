import { supabase } from '../supabase'
import type { DbProfile } from '../database.types'

export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) throw error
  return data as DbProfile
}

export async function updateProfile(
  userId: string,
  updates: { name?: string; avatar_url?: string }
) {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates as never)
    .eq('id', userId)
    .select()
    .single()

  if (error) throw error
  return data as unknown as DbProfile
}