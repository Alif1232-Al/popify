export interface Song {
  id: string
  title: string
  artist: string
  genre: string
  album?: string
  coverUrl: string
  audioUrl?: string
  duration: string
  durationSeconds: number
  plays: number
  likes: number
  uploadedBy?: string
  createdAt?: string
}

export interface Playlist {
  id: string
  name: string
  description: string
  coverUrl: string
  songs: Song[]
  creator: string
  isPublic: boolean
  songCount: number
  totalDuration?: string
}

export interface Genre {
  id: string
  name: string
  imageUrl: string
  color: string
  songCount: number
}

export interface User {
  id: string
  name: string
  email: string
  avatarUrl: string
  initials: string
}

export interface PlayerState {
  currentSong: Song | null
  isPlaying: boolean
  queue: Song[]
  queueIndex: number
  shuffle: boolean
  repeat: 'off' | 'all' | 'one'
  volume: number
  progress: number
  duration: number
  isFullscreen: boolean
}
