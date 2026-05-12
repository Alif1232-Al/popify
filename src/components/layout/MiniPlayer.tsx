'use client'

import { usePlayer } from '@/context/PlayerContext'
import { motion, AnimatePresence } from 'framer-motion'
import { formatTime } from '@/lib/helpers'

export default function MiniPlayer() {
  const { currentSong, isPlaying, progress, duration, togglePlay, next, previous, toggleFullscreen, seek } = usePlayer()

  if (!currentSong) return null

  const currentSec = (progress / 100) * duration

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const pct = (x / rect.width) * 100
    seek(Math.max(0, Math.min(100, pct)))
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed bottom-[72px] md:bottom-0 md:left-64 left-0 right-0 md:w-[calc(100%-16rem)] z-30 px-3 md:px-0"
        onClick={toggleFullscreen}
      >
        <div className="relative glass-card rounded-2xl border border-primary/10 shadow-[0_8px_32px_rgba(0,0,0,0.6)] cursor-pointer hover:bg-surface-container/70 transition-colors overflow-hidden">
          {/* Progress bar - clickable */}
          <div
            className="absolute top-0 left-0 right-0 h-1 bg-white/5 cursor-pointer group"
            onClick={handleSeek}
          >
            <div
              className="h-full bg-primary shadow-[0_0_8px_rgba(207,188,255,0.8)] transition-[width] duration-200 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center gap-2.5 px-3 py-2.5 pt-3.5 min-w-0">
            {/* Cover */}
            <div className="w-10 h-10 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
              <img src={currentSong.coverUrl} alt={currentSong.title} className="w-full h-full object-cover" />
            </div>

            {/* Info - flex-shrink to prevent overflow */}
            <div className="flex-1 min-w-0 mr-1">
              <h4 className="text-sm font-semibold text-on-surface truncate leading-tight">{currentSong.title}</h4>
              <p className="text-[11px] text-primary truncate leading-tight mt-0.5">{currentSong.artist}</p>
            </div>

            {/* Time on desktop */}
            <div className="hidden md:flex items-center gap-1 mr-1 flex-shrink-0">
              <span className="text-[11px] text-on-surface-variant/50">{formatTime(currentSec)}</span>
              <span className="text-[11px] text-on-surface-variant/30">/</span>
              <span className="text-[11px] text-on-surface-variant/50">{formatTime(duration)}</span>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-1 flex-shrink-0" onClick={e => e.stopPropagation()}>
              <button
                onClick={previous}
                className="w-9 h-9 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors active:scale-90 rounded-full"
              >
                <span className="material-symbols-outlined text-[20px]">skip_previous</span>
              </button>
              <button
                onClick={togglePlay}
                className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center active:scale-90 transition-transform shadow-[0_0_16px_rgba(207,188,255,0.3)] flex-shrink-0"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>
              <button
                onClick={next}
                className="w-9 h-9 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors active:scale-90 rounded-full"
              >
                <span className="material-symbols-outlined text-[20px]">skip_next</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}