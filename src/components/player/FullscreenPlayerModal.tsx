'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import { usePlayer } from '@/context/PlayerContext'
import { useFavorites } from '@/lib/hooks/useFavorites'
import { formatTime } from '@/lib/helpers'

export default function FullscreenPlayerModal() {
  const { user } = useAuth()
  const { isFavorite, toggle: toggleFav } = useFavorites(user?.id)
  const {
    currentSong,
    isPlaying,
    isFullscreen,
    progress,
    duration,
    volume,
    shuffle,
    repeat,
    togglePlay,
    next,
    previous,
    shuffleToggle,
    repeatToggle,
    setVolume,
    seek,
    toggleFullscreen,
  } = usePlayer()

  const currentSec = (progress / 100) * duration

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const pct = (x / rect.width) * 100
    seek(Math.max(0, Math.min(100, pct)))
  }

  return (
    <AnimatePresence>
      {isFullscreen && currentSong && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 35 }}
          className="fixed inset-0 z-[100] flex flex-col bg-[#050505] md:hidden"
        >
          {/* Background blur */}
          <div
            className="absolute inset-0 bg-cover bg-center scale-110 blur-3xl opacity-30"
            style={{ backgroundImage: `url(${currentSong.coverUrl})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90" />

          {/* Top bar */}
          <div className="relative z-10 flex items-center justify-between px-5 pt-12 pb-4">
            <button
              onClick={toggleFullscreen}
              className="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95"
            >
              <span className="material-symbols-outlined">expand_more</span>
            </button>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant/60">Now Playing</span>
            <button
              onClick={() => { if (currentSong) toggleFav(currentSong.id) }}
              className={`active:scale-90 transition-transform ${isFavorite(currentSong.id) ? 'text-primary' : 'text-on-surface-variant/60'}`}
            >
              <span className="material-symbols-outlined" style={isFavorite(currentSong.id) ? { fontVariationSettings: "'FILL' 1" } : {}}>favorite</span>
            </button>
          </div>

          {/* Cover */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
            <motion.div
              key={currentSong.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-sm aspect-square rounded-2xl overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
            >
              <img
                src={currentSong.coverUrl}
                alt={currentSong.title}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Song info */}
            <div className="w-full max-w-sm mt-6 text-left">
              <h2 className="font-display-md text-display-md text-on-surface truncate">{currentSong.title}</h2>
              <p className="font-body-lg text-on-surface-variant mt-0.5">{currentSong.artist}</p>
            </div>

            {/* Progress bar */}
            <div className="w-full max-w-sm mt-6">
              <div
                className="relative h-1.5 w-full bg-surface-variant rounded-full overflow-hidden cursor-pointer group"
                onClick={handleSeek}
              >
                <div
                  className="absolute top-0 left-0 h-full bg-primary rounded-full shadow-[0_0_12px_rgba(207,188,255,0.6)]"
                  style={{ width: `${progress}%` }}
                />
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
            <div className="w-full max-w-sm mt-6 flex items-center justify-between">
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
                  className="w-20 h-20 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-[0_0_32px_rgba(207,188,255,0.4)] active:scale-95 transition-transform"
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
            <div className="w-full max-w-sm mt-6 mb-4 flex items-center gap-3">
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
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}