'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await login(email, password)
      if (!result.success) {
        setError(result.error || 'Invalid credentials')
      }
    } catch {
      setError('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-margin-mobile relative overflow-hidden bg-[#050505]">
      <div className="fixed inset-0 noise-overlay z-0 pointer-events-none" />
      {/* Ambient Glows */}
      <div className="ambient-glow -top-20 -right-20"></div>
      <div className="ambient-glow top-1/2 -left-20" style={{ background: 'radial-gradient(circle, rgba(205, 192, 233, 0.1) 0%, rgba(205, 192, 233, 0) 70%)' }}></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-sm relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-20 h-20 rounded-2xl bg-primary-container flex items-center justify-center mx-auto mb-4 shadow-[0_0_60px_rgba(103,80,164,0.4)]"
          >
            <span className="material-symbols-outlined text-on-primary-container text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>music_note</span>
          </motion.div>
          <h1 className="font-display-lg text-display-lg text-primary mb-2 drop-shadow-[0_0_20px_rgba(207,188,255,0.3)]">POPIFY</h1>
          <p className="text-on-surface-variant font-body-lg">Sign in to your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-label-sm font-label-sm text-primary ml-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface px-md py-3 rounded-xl transition-colors placeholder:text-on-surface-variant/40 outline-none"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-label-sm font-label-sm text-primary ml-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface px-md py-3 rounded-xl transition-colors placeholder:text-on-surface-variant/40 outline-none"
              required
            />
          </div>

          {error && (
            <p className="text-error font-label-sm text-center">{error}</p>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-full bg-primary text-on-primary font-headline-lg-mobile glow-primary hover:opacity-90 transition-all disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </motion.button>
        </form>

        <p className="text-center mt-8 text-on-surface-variant/60 font-label-sm">
          Only authorized users can access this application
        </p>
      </motion.div>
    </div>
  )
}
