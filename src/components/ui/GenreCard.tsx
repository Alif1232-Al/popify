'use client'

import { motion } from 'framer-motion'

interface GenreCardProps {
  name: string
  imageUrl: string
  songCount: number
  onClick?: () => void
  large?: boolean
}

export default function GenreCard({ name, imageUrl, songCount, onClick, large = false }: GenreCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`relative rounded-2xl overflow-hidden group cursor-pointer ${
        large ? 'col-span-2 row-span-2' : 'col-span-1'
      }`}
      onClick={onClick}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
      <img
        src={imageUrl}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-[5]"></div>
      <div className={`relative z-20 flex flex-col items-start justify-end ${large ? 'p-lg' : 'p-md'} ${large ? 'aspect-square md:aspect-auto h-full' : 'aspect-square'}`}>
        <span className={`${large ? 'text-display-md font-display-md drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]' : 'text-headline-lg font-headline-lg'} text-white`}>
          {name}
        </span>
        <span className="text-white/60 font-label-sm text-label-sm mt-1">{songCount} song{songCount !== 1 ? 's' : ''}</span>
      </div>
    </motion.div>
  )
}