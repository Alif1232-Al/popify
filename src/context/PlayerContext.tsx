'use client'

import { createContext, useContext, useState, useCallback, useEffect, useRef, ReactNode } from 'react'
import { Song, PlayerState } from '@/lib/types'

interface PlayerContextType extends PlayerState {
  play: (song: Song, queue?: Song[], index?: number) => void
  pause: () => void
  resume: () => void
  togglePlay: () => void
  next: () => void
  previous: () => void
  shuffleToggle: () => void
  repeatToggle: () => void
  setVolume: (vol: number) => void
  seek: (progress: number) => void
  toggleFullscreen: () => void
  addToQueue: (song: Song) => void
  clearQueue: () => void
}

const initialState: PlayerState = {
  currentSong: null,
  isPlaying: false,
  queue: [],
  queueIndex: -1,
  shuffle: false,
  repeat: 'off',
  volume: 0.7,
  progress: 0,
  duration: 0,
  isFullscreen: false,
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined)

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlayerState>(initialState)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const nextRef = useRef<() => void>(() => {})

  // Initialize audio element once
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio()
      audioRef.current.volume = state.volume
    }
    return () => {
      audioRef.current?.pause()
      audioRef.current = null
    }
  }, [])

  // Update audio source when song changes
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !state.currentSong?.audioUrl) return
    audio.src = state.currentSong.audioUrl
    audio.load()
    if (state.isPlaying) {
      audio.play().catch(() => {})
    }
  }, [state.currentSong?.id])

  // Sync play/pause state
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !state.currentSong?.audioUrl) return
    if (state.isPlaying) {
      audio.play().catch(() => {})
    } else {
      audio.pause()
    }
  }, [state.isPlaying])

  // Sync volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = state.volume
    }
  }, [state.volume])

  // Sync seek
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !state.currentSong?.audioUrl) return
    const target = (state.progress / 100) * audio.duration
    if (Math.abs(audio.currentTime - target) > 0.5) {
      audio.currentTime = target
    }
  }, [state.progress])

  // Track progress from audio element
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onTimeUpdate = () => {
      if (audio.duration) {
        const pct = (audio.currentTime / audio.duration) * 100
        setState(prev => ({ ...prev, progress: Math.min(pct, 100) }))
      }
    }
    const onDurationChange = () => {
      setState(prev => ({ ...prev, duration: audio.duration }))
    }
    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('durationchange', onDurationChange)
    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('durationchange', onDurationChange)
    }
  }, [])

  // Keep nextRef updated
  useEffect(() => {
    nextRef.current = () => {
      setState(prev => {
        if (prev.queue.length === 0 || prev.currentSong === null) return prev
        if (prev.repeat === 'one') {
          return { ...prev, progress: 0 }
        }
        const nextIndex = prev.queueIndex + 1
        if (nextIndex >= prev.queue.length) {
          if (prev.repeat === 'all') {
            return { ...prev, queueIndex: 0, currentSong: prev.queue[0], progress: 0 }
          }
          return { ...prev, isPlaying: false }
        }
        return { ...prev, queueIndex: nextIndex, currentSong: prev.queue[nextIndex], progress: 0 }
      })
    }
  }, [])

  // Handle song end (autoplay next)
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onEnded = () => nextRef.current()
    const onError = () => {
      if (audio.error?.message) {
        nextRef.current()
      }
    }
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('error', onError)
    return () => {
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('error', onError)
    }
  }, [])

  const play = useCallback((song: Song, queue?: Song[], index?: number) => {
    setState(prev => ({
      ...prev,
      currentSong: song,
      isPlaying: true,
      queue: queue || [song],
      queueIndex: index ?? 0,
      progress: 0,
      duration: song.durationSeconds || 0,
    }))
  }, [])

  const pause = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: false }))
  }, [])

  const resume = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: true }))
  }, [])

  const togglePlay = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: !prev.isPlaying }))
  }, [])

  const next = useCallback(() => nextRef.current(), [])

  const previous = useCallback(() => {
    setState(prev => {
      if (prev.queue.length === 0) return prev
      const prevIndex = prev.queueIndex - 1
      if (prevIndex < 0) {
        if (prev.repeat === 'all') {
          const last = prev.queue.length - 1
          return { ...prev, queueIndex: last, currentSong: prev.queue[last], progress: 0 }
        }
        return prev
      }
      return { ...prev, queueIndex: prevIndex, currentSong: prev.queue[prevIndex], progress: 0 }
    })
  }, [])

  const shuffleToggle = useCallback(() => {
    setState(prev => ({ ...prev, shuffle: !prev.shuffle }))
  }, [])

  const repeatToggle = useCallback(() => {
    setState(prev => {
      const modes: ('off' | 'all' | 'one')[] = ['off', 'all', 'one']
      const currentIdx = modes.indexOf(prev.repeat)
      return { ...prev, repeat: modes[(currentIdx + 1) % modes.length] }
    })
  }, [])

  const setVolume = useCallback((vol: number) => {
    setState(prev => ({ ...prev, volume: Math.max(0, Math.min(1, vol)) }))
  }, [])

  const seek = useCallback((progress: number) => {
    setState(prev => ({ ...prev, progress: Math.max(0, Math.min(100, progress)) }))
  }, [])

  const toggleFullscreen = useCallback(() => {
    setState(prev => ({ ...prev, isFullscreen: !prev.isFullscreen }))
  }, [])

  const addToQueue = useCallback((song: Song) => {
    setState(prev => ({ ...prev, queue: [...prev.queue, song] }))
  }, [])

  const clearQueue = useCallback(() => {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.src = ''
    }
    setState(prev => ({ ...prev, queue: [], queueIndex: -1, currentSong: null, isPlaying: false, progress: 0 }))
  }, [])

  return (
    <PlayerContext.Provider value={{
      ...state,
      play, pause, resume, togglePlay,
      next, previous,
      shuffleToggle, repeatToggle,
      setVolume, seek, toggleFullscreen,
      addToQueue, clearQueue,
    }}>
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider')
  return ctx
}