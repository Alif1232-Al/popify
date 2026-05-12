'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { createPlaylist } from '@/lib/db/playlists'

interface Props {
  open: boolean
  userId: string
  onClose: () => void
  onCreated: () => void
}

export default function CreatePlaylistModal({ open, userId, onClose, onCreated }: Props) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setSaving(true)
    setError('')
    try {
      await createPlaylist({
        name: name.trim(),
        description: description.trim(),
        user_id: userId,
        is_public: false,
      })
      setName('')
      setDescription('')
      onCreated()
      onClose()
    } catch {
      setError('Failed to create playlist')
    }
    setSaving(false)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="w-full max-w-md glass-card rounded-2xl p-6"
            onClick={e => e.stopPropagation()}
          >
            <h2 className="font-display-md text-display-md text-on-surface mb-1">Create Playlist</h2>
            <p className="font-body-md text-on-surface-variant mb-5">Give your playlist a name</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-label-sm font-label-sm text-primary ml-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="My awesome playlist"
                  className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface px-4 py-3 rounded-xl transition-colors placeholder:text-on-surface-variant/40 outline-none"
                  autoFocus
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-label-sm font-label-sm text-primary ml-1">Description (optional)</label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="What's this playlist about?"
                  rows={2}
                  className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface px-4 py-3 rounded-xl transition-colors placeholder:text-on-surface-variant/40 outline-none resize-none"
                />
              </div>

              {error && <p className="text-error font-label-sm">{error}</p>}

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 rounded-full bg-surface-container-highest text-on-surface-variant font-headline-lg-mobile hover:bg-surface-bright transition-colors active:scale-95"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || !name.trim()}
                  className="px-6 py-3 rounded-full bg-primary text-on-primary font-headline-lg-mobile glow-primary hover:opacity-90 active:scale-95 transition-all disabled:opacity-40"
                >
                  {saving ? 'Creating...' : 'Create'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}