'use client'

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { User } from '@/lib/types'
import { supabase } from '@/lib/supabase'
import type { AuthError } from '@supabase/supabase-js'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  loading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const PUBLIC_ROUTES = ['/login', '/landing']

function mapSupabaseUser(sbUser: { id: string; email?: string | null }): User {
  const email = sbUser.email || ''
  const name = email.split('@')[0] || 'User'
  const initials = name.slice(0, 2).toUpperCase()
  return {
    id: sbUser.id,
    name,
    email,
    avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6750a4&color=fff&size=128`,
    initials,
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  const isAuthenticated = user !== null

  useEffect(() => {
    const restore = async () => {
      const { data } = await supabase.auth.getSession()
      if (data.session?.user) {
        setUser(mapSupabaseUser(data.session.user))
      }
      setLoading(false)
    }
    restore()

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(mapSupabaseUser(session.user))
      } else {
        setUser(null)
      }
    })

    return () => listener?.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (loading) return

    const isPublic = PUBLIC_ROUTES.includes(pathname)
    if (!isAuthenticated && !isPublic) {
      router.replace('/login')
    }
    if (isAuthenticated && pathname === '/login') {
      router.replace('/')
    }
  }, [loading, isAuthenticated, pathname, router])

  const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      return { success: false, error: (error as AuthError).message }
    }
    return { success: true }
  }, [])

  const logout = useCallback(async () => {
    await supabase.auth.signOut()
    setUser(null)
    router.replace('/login')
  }, [router])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}