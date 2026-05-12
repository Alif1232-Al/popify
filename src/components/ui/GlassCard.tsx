'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface GlassCardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  hover?: boolean
}

export default function GlassCard({ children, className = '', onClick, hover = true }: GlassCardProps) {
  const Component = motion.div as any
  return (
    <Component
      whileHover={hover ? { y: -4 } : {}}
      transition={{ duration: 0.2 }}
      className={`glass-card rounded-xl ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      {children}
    </Component>
  )
}
