'use client'

import { useState, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import { uploadSongAudio, uploadCoverImage } from '@/lib/storage'
import { createSong } from '@/lib/db/songs'

const genres = ['Pop', 'Lo-fi', 'Indie', 'Rock', 'Electronic', 'Jazz', 'Hip Hop', 'Acoustic', 'Reggae', 'Dangdut']

const COVER_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const AUDIO_TYPES = ['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/mp3']
const DEFAULT_COVER = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkbfZMJbnFb1_VTq6vKsZlcFYPF6nyPW6dwe7eR4JzyybQMloK-5U1FYXyqKLlysoFDMC6Gjv80MRHeggzR2rlfJd52w_43919e0bfWsOFWarwkQ5AdqI-kSXz9UknyVjhLYqSDnujtKEw88lB1iiRQiLEEtkZQnecBd2HRsQ60yqrESYvR_xlZ8ED8o6w9_oKRCVjGYmSHbH8tMrPqK6IG1vrzCeQHT9Wl6j5agH4pmdLPbSoEXGqarYMUdqKCJCrk23elUomxvM'

export default function UploadPage() {
  const { user } = useAuth()
  const router = useRouter()

  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('Pop')
  const [dragging, setDragging] = useState(false)
  const [coverPreview, setCoverPreview] = useState<string | null>(null)
  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [uploadPhase, setUploadPhase] = useState<'idle' | 'cover' | 'audio' | 'saving' | 'done' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const coverInputRef = useRef<HTMLInputElement>(null)
  const audioInputRef = useRef<HTMLInputElement>(null)

  const handleCoverSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!COVER_TYPES.includes(file.type)) return
    setCoverFile(file)
    setCoverPreview(URL.createObjectURL(file))
  }

  const triggerCoverPicker = () => {
    coverInputRef.current?.click()
  }

  const handleAudioSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!AUDIO_TYPES.includes(file.type)) {
      setErrorMsg('Only MP3, WAV, and FLAC files are supported.')
      return
    }
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg('Maximum file size is 15MB.')
      return
    }
    setAudioFile(file)
    setErrorMsg('')
  }

  const triggerAudioPicker = () => {
    audioInputRef.current?.click()
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(true)
  }

  const handleDragLeave = () => setDragging(false)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (!file) return
    if (!AUDIO_TYPES.includes(file.type)) {
      setErrorMsg('Only MP3, WAV, and FLAC files are supported.')
      return
    }
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg('Maximum file size is 15MB.')
      return
    }
    setAudioFile(file)
    setErrorMsg('')
  }

  const handlePublish = useCallback(async () => {
    if (!title.trim() || !artist.trim()) {
      setErrorMsg('Please enter a title and artist.')
      return
    }
    if (!audioFile) {
      setErrorMsg('Please select an audio file.')
      return
    }
    if (!user) return

    setErrorMsg('')
    setUploadPhase('cover')

    try {
      let coverUrl: string | undefined
      let audioUrl: string

      // 1. Upload cover image (if selected)
      if (coverFile) {
        setUploadPhase('cover')
        const cover = await uploadCoverImage(coverFile, user.id)
        coverUrl = cover.url
      }

      // 2. Upload audio
      setUploadPhase('audio')
      const audio = await uploadSongAudio(audioFile, user.id)
      audioUrl = audio.url

      // 3. Save song metadata
      setUploadPhase('saving')
      await createSong({
        title: title.trim(),
        artist: artist.trim(),
        genre: selectedGenre,
        cover_url: coverUrl,
        audio_url: audioUrl,
        source_type: 'upload',
        uploaded_by: user.id,
        duration: 0,
      })

      setUploadPhase('done')

      // Redirect to home after short delay
      setTimeout(() => router.push('/'), 1500)
    } catch (err) {
      setUploadPhase('error')
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed. Please try again.')
    }
  }, [title, artist, selectedGenre, audioFile, coverFile, user, router])

  const progressValue =
    uploadPhase === 'cover' ? 25 :
    uploadPhase === 'audio' ? 60 :
    uploadPhase === 'saving' ? 90 :
    uploadPhase === 'done' ? 100 : 0

  const progressLabel =
    uploadPhase === 'cover' ? 'Uploading cover...' :
    uploadPhase === 'audio' ? 'Uploading song...' :
    uploadPhase === 'saving' ? 'Saving...' :
    uploadPhase === 'done' ? 'Published!' : ''

  return (
    <div className="px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto pt-6 pb-8">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-lg"
      >
        <h2 className="font-display-md text-display-md text-on-surface mb-1">Share your sound</h2>
        <p className="text-on-surface-variant font-body-lg">Upload your latest tracks to the world of Popify.</p>
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Upload Zone */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`glass-card rounded-2xl p-md flex flex-col items-center justify-center min-h-[340px] border-dashed border-2 transition-all cursor-pointer group ${
              dragging ? 'border-primary bg-primary/5' : 'border-primary/20 hover:border-primary/50'
            }`}
          >
            <div className="w-16 h-16 rounded-full bg-primary-container/30 flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-primary text-[32px]">cloud_upload</span>
            </div>
            <h3 className="font-headline-lg text-headline-lg mb-1">Drag & Drop Music</h3>
            <p className="text-on-surface-variant text-center max-w-[280px] font-body-md">
              {audioFile ? audioFile.name : 'Support for MP3, WAV, and FLAC. Maximum file size 15MB.'}
            </p>

            {/* Progress Bar */}
            {uploadPhase !== 'idle' && uploadPhase !== 'error' && (
              <div className="w-full mt-6">
                <div className="flex justify-between items-center mb-1 px-1">
                  <span className="text-label-sm font-label-sm text-primary">{progressLabel}</span>
                  <span className="text-label-sm font-label-sm text-primary">{progressValue}%</span>
                </div>
                <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary glow-primary rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progressValue}%` }}
                  ></div>
                </div>
              </div>
            )}

            {uploadPhase === 'done' && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-primary font-body-md"
              >
                Track published successfully!
              </motion.p>
            )}

            {uploadPhase === 'idle' && !audioFile && (
              <button
                onClick={triggerAudioPicker}
                className="mt-6 px-8 py-3 rounded-full bg-primary text-on-primary font-headline-lg-mobile glow-primary hover:opacity-90 active:scale-95 transition-all"
              >
                Select File
              </button>
            )}

            {uploadPhase === 'idle' && audioFile && (
              <button
                onClick={triggerAudioPicker}
                className="mt-4 px-6 py-2 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm hover:bg-surface-bright transition-colors active:scale-95"
              >
                Change File
              </button>
            )}

            <input
              ref={audioInputRef}
              type="file"
              accept="audio/mpeg,audio/wav,audio/flac,audio/mp3"
              onChange={handleAudioSelect}
              className="hidden"
            />

            {uploadPhase === 'error' && (
              <p className="mt-4 text-error font-label-sm text-center">{errorMsg}</p>
            )}
          </motion.div>
        </div>

        {/* Cover Preview */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-2xl overflow-hidden p-1 h-full flex flex-col"
          >
            <div className="relative aspect-square rounded-xl overflow-hidden group">
              <input
                ref={coverInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleCoverSelect}
                className="hidden"
              />
              <AnimatePresence mode="wait">
                <motion.img
                  key={coverPreview || 'default'}
                  src={coverPreview || DEFAULT_COVER}
                  alt="Album Art Preview"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={triggerCoverPicker}
                  disabled={uploadPhase !== 'idle'}
                  className="bg-surface/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 text-on-surface flex items-center gap-2 hover:bg-surface/60 transition-colors active:scale-95"
                >
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                  <span className="text-label-sm font-label-sm">Change Cover</span>
                </button>
              </div>
            </div>
            <div className="p-4 text-center">
              <span className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest">
                {coverPreview ? 'Cover Selected' : 'Artwork Preview'}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Form Details */}
        <div className="lg:col-span-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-2xl p-md grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* Track Title */}
            <div className="space-y-1">
              <label className="text-label-sm font-label-sm text-primary ml-1">Song Title</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Midnight Melancholy"
                disabled={uploadPhase !== 'idle'}
                className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface px-4 py-3 rounded-xl transition-colors placeholder:text-on-surface-variant/40 outline-none disabled:opacity-50"
              />
            </div>

            {/* Artist Name */}
            <div className="space-y-1">
              <label className="text-label-sm font-label-sm text-primary ml-1">Artist Name</label>
              <input
                type="text"
                value={artist}
                onChange={e => setArtist(e.target.value)}
                placeholder="Lofi Dreamer"
                disabled={uploadPhase !== 'idle'}
                className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface px-4 py-3 rounded-xl transition-colors placeholder:text-on-surface-variant/40 outline-none disabled:opacity-50"
              />
            </div>

            {/* Genre Selector */}
            <div className="md:col-span-2">
              <label className="text-label-sm font-label-sm text-primary mb-2 block ml-1">Select Genre</label>
              <div className="flex flex-wrap gap-2">
                {genres.map(g => (
                  <button
                    key={g}
                    onClick={() => setSelectedGenre(g)}
                    disabled={uploadPhase !== 'idle'}
                    className={`px-4 py-1.5 rounded-full font-label-sm text-label-sm transition-all active:scale-90 disabled:opacity-50 ${
                      selectedGenre === g
                        ? 'bg-primary text-on-primary glow-primary'
                        : 'bg-surface-container-highest/60 hover:bg-surface-container-highest border border-white/5 text-on-surface-variant'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Error message */}
            {errorMsg && uploadPhase === 'idle' && (
              <div className="md:col-span-2">
                <p className="text-error font-label-sm">{errorMsg}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="md:col-span-2 flex justify-end gap-3 mt-4">
              <button
                onClick={handlePublish}
                disabled={uploadPhase !== 'idle' || !audioFile}
                className="px-8 py-3 rounded-full bg-primary text-on-primary font-headline-lg-mobile glow-primary hover:opacity-90 active:scale-95 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                {uploadPhase !== 'idle' ? 'Uploading...' : 'Publish Track'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}