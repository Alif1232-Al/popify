import type { DbSong } from './database.types'
import type { Song } from './types'

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds < 0) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function dbSongToSong(db: DbSong): Song {
  return {
    id: db.id,
    title: db.title,
    artist: db.artist,
    genre: db.genre,
    coverUrl: db.cover_url || '',
    audioUrl: db.audio_url || undefined,
    duration: formatDuration(db.duration),
    durationSeconds: db.duration,
    plays: db.plays,
    likes: db.likes_count,
    uploadedBy: db.uploaded_by || undefined,
    createdAt: db.created_at,
    album: '',
  }
}

export const GENRE_IMAGES: Record<string, string> = {
  Pop: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtZ9riXbAPGlKFJ3QJy5PKSj_NJAgYHk6aPqeQ0eJrBkV5ZDi-jL03leL-0Eo-zsUfyhyiU1V9JYmOXRBZhuUK8R_GbtIO3rCclek560GiArifQlrw7QO6Ya1-pBB-DZllKP14pRILw_txBp0JoXJsyCn-4Zot1RetrunBTLSJkuV3QIpTpqRGC5fiO7isSmoWvTyFjM379c3TQVZ_MhR7fhdPXl8Ly5DBClsz8DouOtituA2LfoCyN4qu8fURzJIULUFwxYY34VU',
  Rock: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZIZSS2tei28sC4icoZdnwrIPk0B05qC4Y9w5Zi4K1vLC8ntItEixLI4sf2c0-xXPQw58IYdW3CXNE0-c8y09vqOojrvx-2KMzQsbogd7W355fn1Dp6QpOEXMe2Y1363Cl7NHn2Jl06qquA7xlItU8vwmfclC_UKrHE0kX7BevU5-tfSm23_QZfFN785n4NSPzFCNXeuXfc80SCDULRyhHxPijgrFOCYaVB9Sfp21-9NrZA1kJXFzMHhegs3-CNljpYWXWO-5ZUpQ',
  'Lo-fi': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzAi8NrxhPNAH3DnBFPUmihV0VDdSf9ZoI-dz-Re_NSLHe7__w3jZkx1b9eyGRoW1zFgL0sRfPv5e_KWvaPoJBUkL69Tc-cPSMzgQ_CYL_6lckZ3em77WJJ0f4OZ1TQoXwfTsPmzTApnLM1ytcXWF1sdcg2Enk6ej93YZ7P7uzyFqoSQ1opTKJCTNCp0HSZqPNuzQa4rfB7eQeQqTUDm9pXP8KPJyl9s6p-LYyxD-2TeenhBC1XoXkf8YRBZntOAYUpkN0qDF0BC0',
  Electronic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeGOkaiE_V-cFVviJRzs6gpOPkTGtNz3SZVTHmlaS3pocEnwxz4U3BCeCD09W7YBSQ9oA_A9oAqhumGnNSehvJU1IfA0EcIos-PB_jrwaoh53AtX9QiiJDioYqZW1mzNTng6ZKXOK7KhNOmdlOms-U7ZIKextLzd6Hww4l5CbceeoPT9dA5gZZLLYJrt_mw6JLquwu1dfFo8nHfrcHf01XFkBydcEODf7z2UdvOSq3EMIoxT5t7UqM80OfohfevF217e0KE7iCVtM',
  Indie: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaN9HWsn7Kn__kzQZz27qQS2BinphY2OH-SPnYb9h7laKJwWRtEd_kq8JCOQSKIoknI8-0uScrvho67HsKr0QwddUnkonoeL8wPWIU4nx-pdiypduyPqjhzgPdgeuq7WYWNxCPxbbUPTBOuLiI4gkS_3eodYQKc7rdkh5050dRS1uiIOhgh3xBpMZCJXPGdtZ53fcgqFgpWgu3gYSHBQhhuDrkDHNS_W98NDmu9Kuz2tppkL6RXzObTnoOIJESOId1BoRpKc_0Vkg',
  Jazz: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvRA5Ve_lGebKfPYcMiYRIdY13zF9FFHxVyVYANdipJ4vbVfcP9X15vsxFqxeUeOlrSVK_wpnDsf-rcvntC9USnOiu9_tAzmAIFUgGsnxiIKDn8wPyOWn0_-qfoh_tkANXo7ffILZeEN65aZZXTN1y9NdLep7p9NS5bVYEPG0mdkOSCjX2n33kJ8NuvhqXIsUBE91-4wsEaZuLIjnHX25J_XXzwdhFKt5fzJBe1WbqLjuy7Wx-d4OOEvd1OxSX_UmqtllkUFVMPnw',
}

