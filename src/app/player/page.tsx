'use client'

import { motion } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import { usePlayer } from '@/context/PlayerContext'
import { useFavorites } from '@/lib/hooks/useFavorites'
import { formatTime } from '@/lib/helpers'

export default function FullscreenPlayerPage() {
  const { user } = useAuth()
  const { isFavorite, toggle: toggleFav } = useFavorites(user?.id)
  const {
    currentSong,
    isPlaying,
    togglePlay,
    next,
    previous,
    shuffle,
    repeat,
    shuffleToggle,
    repeatToggle,
    volume,
    setVolume,
    toggleFullscreen,
    progress,
    duration,
    seek,
  } = usePlayer()

  const currentSec = (progress / 100) * duration

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const pct = (x / rect.width) * 100
    seek(Math.max(0, Math.min(100, pct)))
  }

  if (!currentSong) {
    return (
      <div className="min-h-screen flex items-center justify-center px-margin-mobile bg-[#050505]">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-on-surface-variant text-[40px]">music_note</span>
          </div>
          <p className="text-on-surface-variant font-body-lg">No song selected</p>
          <p className="text-on-surface-variant/60 font-label-sm mt-2">Choose a song to start listening</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-margin-mobile pt-16 pb-8 overflow-hidden bg-[#050505]">
      {/* Background Layer */}
      <div className="fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110 blur-3xl opacity-40"
          style={{ backgroundImage: `url(${currentSong.coverUrl})` }}
        ></div>
        <div className="absolute inset-0 player-gradient"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 flex items-center justify-between px-margin-mobile h-16 bg-surface/80 backdrop-blur-xl border-b border-white/10">
        <button
          onClick={toggleFullscreen}
          className="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95"
        >
          <span className="material-symbols-outlined">expand_more</span>
        </button>
        <div className="flex flex-col items-center">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant/60">Now Playing</span>
          <span className="font-label-sm text-label-sm text-primary truncate max-w-[160px]">{currentSong.title}</span>
        </div>
        <button className="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95">
          <span className="material-symbols-outlined">more_vert</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center w-full max-w-lg mx-auto flex-1">
        {/* Album Art */}
        <motion.div
          key={currentSong.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="relative w-full aspect-square group"
        >
          <div className="absolute inset-0 bg-primary/20 rounded-xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-700"></div>
          <img
            src={currentSong.coverUrl}
            alt={currentSong.title}
            className="relative w-full h-full object-cover rounded-xl shadow-[0_24px_64px_rgba(0,0,0,0.6)] border border-white/5"
          />
        </motion.div>

        {/* Song Info */}
        <motion.div
          key={`info-${currentSong.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full mt-6 text-left flex justify-between items-end"
        >
          <div>
            <h1 className="font-display-md text-display-md text-on-surface leading-none mb-1 truncate">{currentSong.title}</h1>
            <p className="font-body-lg text-on-surface-variant">{currentSong.artist}</p>
          </div>
          <button
            onClick={e => { e.stopPropagation(); if (currentSong) toggleFav(currentSong.id) }}
            className={`active:scale-90 transition-transform ${currentSong && isFavorite(currentSong.id) ? 'text-primary' : 'text-on-surface-variant'}`}
          >
            <span className="material-symbols-outlined" style={currentSong && isFavorite(currentSong.id) ? { fontVariationSettings: "'FILL' 1" } : {}}>favorite</span>
          </button>
        </motion.div>

        {/* Progress Bar */}
        <div className="w-full mt-6">
          <div
            className="relative h-1.5 w-full bg-surface-variant rounded-full overflow-hidden cursor-pointer group"
            onClick={handleSeek}
          >
            <div
              className="absolute top-0 left-0 h-full bg-primary rounded-full shadow-[0_0_12px_rgba(207,188,255,0.6)] transition-[width] duration-200 ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-primary shadow-[0_0_8px_rgba(207,188,255,0.8)] opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ left: `${progress}%`, marginLeft: '-7px' }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="font-label-sm text-label-sm text-on-surface-variant/60">{formatTime(currentSec)}</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant/60">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="w-full mt-8 flex items-center justify-between">
          <button
            onClick={shuffleToggle}
            className={`transition-colors active:scale-90 ${shuffle ? 'text-primary' : 'text-on-surface-variant/60 hover:text-primary'}`}
          >
            <span className="material-symbols-outlined text-[22px]">shuffle</span>
          </button>

          <div className="flex items-center gap-6">
            <button
              onClick={previous}
              className="text-on-surface hover:text-primary transition-colors active:scale-90"
            >
              <span className="material-symbols-outlined text-[32px]">skip_previous</span>
            </button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={togglePlay}
              className="w-20 h-20 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-[0_0_32px_rgba(207,188,255,0.4)] active:scale-95 transition-transform hover:shadow-[0_0_48px_rgba(207,188,255,0.5)]"
            >
              <span className="material-symbols-outlined text-[48px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </motion.button>

            <button
              onClick={next}
              className="text-on-surface hover:text-primary transition-colors active:scale-90"
            >
              <span className="material-symbols-outlined text-[32px]">skip_next</span>
            </button>
          </div>

          <button
            onClick={repeatToggle}
            className={`transition-colors active:scale-90 ${repeat !== 'off' ? 'text-primary' : 'text-on-surface-variant/60 hover:text-primary'}`}
          >
            <span className="material-symbols-outlined text-[22px]">
              {repeat === 'one' ? 'repeat_one' : 'repeat'}
            </span>
          </button>
        </div>

        {/* Volume */}
        <div className="w-full mt-6 flex items-center gap-3">
          <span className="material-symbols-outlined text-on-surface-variant/60 text-[18px]">
            {volume === 0 ? 'volume_off' : volume < 0.5 ? 'volume_down' : 'volume_up'}
          </span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={e => setVolume(parseFloat(e.target.value))}
            className="w-full h-1 appearance-none bg-surface-variant rounded-full outline-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-[0_0_8px_rgba(207,188,255,0.5)]"
          />
        </div>

        {/* Footer Actions */}
        <div className="w-full mt-8 flex items-center justify-center gap-6">
          <button className="flex items-center gap-1 text-on-surface-variant hover:text-on-surface transition-colors active:scale-95">
            <span className="material-symbols-outlined text-sm">devices</span>
            <span className="font-label-sm text-label-sm">Available Devices</span>
          </button>
          <button className="text-on-surface-variant hover:text-on-surface transition-colors active:scale-95">
            <span className="material-symbols-outlined">share</span>
          </button>
        </div>
      </main>
    </div>
  )
}