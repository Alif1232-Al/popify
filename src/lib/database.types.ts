export interface DbProfile {
  id: string
  name: string
  email: string
  avatar_url: string | null
  created_at: string
}

export interface DbSong {
  id: string
  title: string
  artist: string
  genre: string
  cover_url: string | null
  audio_url: string | null
  source_type: 'upload' | 'internal'
  uploaded_by: string | null
  duration: number
  plays: number
  likes_count: number
  created_at: string
}

export interface DbPlaylist {
  id: string
  name: string
  description: string
  cover_url: string | null
  user_id: string
  is_public: boolean
  created_at: string
}

export interface DbPlaylistSong {
  id: string
  playlist_id: string
  song_id: string
  position: number
  added_at: string
}

export interface DbFavorite {
  id: string
  user_id: string
  song_id: string
  created_at: string
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: DbProfile
        Insert: Omit<DbProfile, 'created_at'>
        Update: Partial<Omit<DbProfile, 'id'>>
      }
      songs: {
        Row: DbSong
        Insert: Omit<DbSong, 'id' | 'plays' | 'likes_count' | 'created_at'>
        Update: Partial<Omit<DbSong, 'id'>>
      }
      playlists: {
        Row: DbPlaylist
        Insert: Omit<DbPlaylist, 'id' | 'created_at'>
        Update: Partial<Omit<DbPlaylist, 'id'>>
      }
      playlist_songs: {
        Row: DbPlaylistSong
        Insert: Omit<DbPlaylistSong, 'id' | 'added_at'>
        Update: Partial<Omit<DbPlaylistSong, 'id'>>
      }
      favorites: {
        Row: DbFavorite
        Insert: Omit<DbFavorite, 'id' | 'created_at'>
        Update: Partial<Omit<DbFavorite, 'id'>>
      }
    }
  }
}