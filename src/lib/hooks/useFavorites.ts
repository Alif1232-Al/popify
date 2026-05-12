'use client'

import { useState, useEffect, useCallback } from 'react'
import { addFavorite, removeFavorite, getFavoriteIds } from '@/lib/db/favorites'

export function useFavorites(userId: string | undefined) {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    if (!userId) {
      setFavoriteIds(new Set())
      setLoading(false)
      return
    }
    try {
      const ids = await getFavoriteIds(userId)
      setFavoriteIds(new Set(ids))
    } catch {
      setFavoriteIds(new Set())
    }
    setLoading(false)
  }, [userId])

  useEffect(() => {
    refresh()
  }, [refresh])

  const toggle = useCallback(async (songId: string) => {
    if (!userId) return

    const wasFav = favoriteIds.has(songId)
    const prev = new Set(favoriteIds)

    // Optimistic update
    setFavoriteIds(prevSet => {
      const next = new Set(prevSet)
      if (wasFav) next.delete(songId)
      else next.add(songId)
      return next
    })

    try {
      if (wasFav) {
        await removeFavorite(userId, songId)
      } else {
        await addFavorite(userId, songId)
      }
    } catch {
      // Revert on failure
      setFavoriteIds(prev)
    }
  }, [userId, favoriteIds])

  const isFavorite = useCallback((songId: string) => favoriteIds.has(songId), [favoriteIds])

  return { favoriteIds, loading, toggle, isFavorite, refresh }
}