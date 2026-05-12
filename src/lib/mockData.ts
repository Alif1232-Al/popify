import { Song, Playlist, Genre, User } from './types'

// Placeholder covers using AIDA images from references
const covers = {
  velvet: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZf5OJMoSX_SBOs0--nA9ohZRbs3QFEirMTbtcPGXgnE5eh6KuIvWX8BEdSvfyQvYY-5r-GTXVxd-vTwI1ouqJwgyqy2UtoslEQJ4HGSt0K9_-hALSNjQg8gQkY19Ddf253vsEcPo6XhYZqwewp3aavj5cNgBVXU7K0X5o8LXvC7QL2eiW0q3ZRInHS6gjLLZs_GfRFqeVVoQdcR_MuxOILh2G4zJ41oKjG4RowJPo1JDhty69bmXkvbJQV4zLYHGpKXTSxh1eTlk',
  neon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeGOkaiE_V-cFVviJRzs6gpOPkTGtNz3SZVTHmlaS3pocEnwxz4U3BCeCD09W7YBSQ9oA_A9oAqhumGnNSehvJU1IfA0EcIos-PB_jrwaoh53AtX9QiiJDioYqZW1mzNTng6ZKXOK7KhNOmdlOms-U7ZIKextLzd6Hww4l5CbceeoPT9dA5gZZLLYJrt_mw6JLquwu1dfFo8nHfrcHf01XFkBydcEODf7z2UdvOSq3EMIoxT5t7UqM80OfohfevF217e0KE7iCVtM',
  silent: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZIZSS2tei28sC4icoZdnwrIPk0B05qC4Y9w5Zi4K1vLC8ntItEixLI4sf2c0-xXPQw58IYdW3CXNE0-c8y09vqOojrvx-2KMzQsbogd7W355fn1Dp6QpOEXMe2Y1363Cl7NHn2Jl06qquA7xlItU8vwmfclC_UKrHE0kX7BevU5-tfSm23_QZfFN785n4NSPzFCNXeuXfc80SCDULRyhHxPijgrFOCYaVB9Sfp21-9NrZA1kJXFzMHhegs3-CNljpYWXWO-5ZUpQ',
  glass: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwFUw_Lec_mfN74Xx1dL8uZF3lXxvpVN95SceBu4yIcvEn2RUyHTjvSe6xmjtmCMUUL0gs6FzNzeUZZ3Pvz3jBA0v12a9nunj_QqUcpZha95hV_LYsNgNPPu63lk_5OAasNniqUiG5YIkZtfcldUbT80PH8CH74Qv7gCi0AaqfLZoVneBtyf1l7R283iMLNFaPrRDCSrOFr79oUkE58UEy6yWU9MixXCDXHWX3Trt154DUSK1Z3qXHYENJoYqvAUX77mRcdSf_Kbg',
  after: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtZ9riXbAPGlKFJ3QJy5PKSj_NJAgYHk6aPqeQ0eJrBkV5ZDi-jL03leL-0Eo-zsUfyhyiU1V9JYmOXRBZhuUK8R_GbtIO3rCclek560GiArifQlrw7QO6Ya1-pBB-DZllKP14pRILw_txBp0JoXJsyCn-4Zot1RetrunBTLSJkuV3QIpTpqRGC5fiO7isSmoWvTyFjM379c3TQVZ_MhR7fhdPXl8Ly5DBClsz8DouOtituA2LfoCyN4qu8fURzJIULUFwxYY34VU',
  lofi: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzAi8NrxhPNAH3DnBFPUmihV0VDdSf9ZoI-dz-Re_NSLHe7__w3jZkx1b9eyGRoW1zFgL0sRfPv5e_KWvaPoJBUkL69Tc-cPSMzgQ_CYL_6lckZ3em77WJJ0f4OZ1TQoXwfTsPmzTApnLM1ytcXWF1sdcg2Enk6ej93YZ7P7uzyFqoSQ1opTKJCTNCp0HSZqPNuzQa4rfB7eQeQqTUDm9pXP8KPJyl9s6p-LYyxD-2TeenhBC1XoXkf8YRBZntOAYUpkN0qDF0BC0',
  ethereal: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaN9HWsn7Kn__kzQZz27qQS2BinphY2OH-SPnYb9h7laKJwWRtEd_kq8JCOQSKIoknI8-0uScrvho67HsKr0QwddUnkonoeL8wPWIU4nx-pdiypduyPqjhzgPdgeuq7WYWNxCPxbbUPTBOuLiI4gkS_3eodYQKc7rdkh5050dRS1uiIOhgh3xBpMZCJXPGdtZ53fcgqFgpWgu3gYSHBQhhuDrkDHNS_W98NDmu9Kuz2tppkL6RXzObTnoOIJESOId1BoRpKc_0Vkg',
  ocean: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeWg_zpJ-fc1rbliqCwXQ2475MQaqUxnptJQppqJjBReqe7WhzuZPD33-3QATHYMmvs-xs0hKwJA8gwq0tarFToZxir5Q-_C1wwp2EDq1pQYtsO4qLBoHhJ2UIw6BCf0CkWRQjatoShtEglJ7cC7TYfXrF5cNr1NgMr2uJ_FpfebZVZ8_VbDIIjvL80so9zpLp44jnebvu-X_bxzDH7dS3ZACALHvFMgAy8E63TK8tJ6cMJtb11UC-EGvEKpHPyROkIseKUfl5emM',
  midnight: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBisnywJUvtlpXkeAEwqAEPAaCE81iBwjpwQ_N6LSXJ-xd42nmJEsWqqU2E6phYH_VRWOBUU09Rwz-THnGa1dR7QORwELdlSALQh2CmM0bDe1y74OsdGyRGOp90xPQBZ4SZKCq-a3yiVRjfNQy0bc-uGVW2FXMeLiOixhdTdnZz4yEEkv2WmKF7zOPJ3UHc0B2UssLTRtUVqfw-rrBpoEn6aLbPFLtQ0seArzBad6kfygotBwfV64LpUIWY_WXXHy8QFDJKrY-Qe9s',
  rainy: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDe2LqWEbS5lYMxXyXPXrEkVZrE1XBXXzmBigJAstD3b9lBmmA0BH92ZF8XorJHH5RDM1aAKae6yKmWak8EL7poCpzt9C_u9rH_HfA77QHaAv2EoEsOK_lxRnTIex2GIVibd3nFRlMf0hav8IE_8zxL_OZ_8j7Yp9vHfjgBLc68xceDQwGzP5sb3R6AKOUTAmyNLhe8yDaKbgygvF3SWym8JzkpH7IPl4D8SpZgkLqUJuAkGTPRZXvw6TxtszLADfcSl9eTKWCZios',
  cosmic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlkE2sxh6pTEjknXFhPD0Ck3Iojz_XdcmQZPXLCSdwwNmoEAVeQVHrbWyYxFqOMg6_D4pHEoNjF9TScqF45l4wTDMVdxfXoblMD-5EgMQpm1xIwvuRg-jXorfbzCWF2GGc77MENsz63X11KPA7JB2Bizb6Uwd0CyyeE3rG-Ucl-zWz4HAJsFT1ouE2_L6Fv3rJEV08Zld1_9WsorWtqfrK_aKU8rv0OYxk5mI4b5I8Q9qFmfOPqbvO8FpdsFlLGonEWrw70nj003U',
  urban: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVEqkcxxEPTH7xIjZISTxWGAy7wY3kFtNFnXLvfDEzMLtLNpMcpNefemkqDVlarjR3KTkl4XWxiwRt1lHXODBvzvBv47q2H8gERwLGqmXfna8tkv54gcNdHSt2MtA0IQckGWgKt4chnlk9vk9UiSENs7yMmtYtVPp1LlUHoCYbSxtJJCg30Dg0H9BXexb-NA_51FJGmDkb8YwHMNPZe8BDHqEnB-vKEKHWwT2ktwmbvo0Q9lJWcyLkPLQamH0zLt9UYJ0I0U1j9DE',
  mood: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvRA5Ve_lGebKfPYcMiYRIdY13zF9FFHxVyVYANdipJ4vbVfcP9X15vsxFqxeUeOlrSVK_wpnDsf-rcvntC9USnOiu9_tAzmAIFUgGsnxiIKDn8wPyOWn0_-qfoh_tkANXo7ffILZeEN65aZZXTN1y9NdLep7p9NS5bVYEPG0mdkOSCjX2n33kJ8NuvhqXIsUBE91-4wsEaZuLIjnHX25J_XXzwdhFKt5fzJBe1WbqLjuy7Wx-d4OOEvd1OxSX_UmqtllkUFVMPnw',
  rainbeats: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRarDu0CegOBvmMRF_Smvw6EXZYwX-pSMotzwDePi3bi2zMpqQjbuFCwnnzLSpuHU_Mf_YQlPCdSNZ5WU_q_zQN49tWwH_P8KZcwxrycu6oL5fDM7lIa-pVMceNRZ7dvjsZkGMij--scaca82EzD7my2JbQWcWsADIbvchgKVDleoDpNqnCqPCMc82AHom3MqMRGz9NPJYw6SWAiCfDDcoe_hr79mKN7Gw7_PTzcoJO5AC1zOZM1Hb1BaRXiFoXNK5GY7fe_m8GbM',
  synthy: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8eJluYNOFsGRZptGVCdPawd8MtlVM6fsV4t9XIxLOOK1HVyibdJ2F3m5AsoQqGxEaaYbDoicQTYL-7air4RsCxDmvBtSv7HrgWyE-bntYTyg_qfXWCPR15ywAhSYeSKHvsPucYs0Hji3xuKDHllhyJg_Rtp_HZ-61lPXO_aNY_IjC1CMsZbxQ3MmVhaAX-89veCy4oE-MzXak9RqyTe-ie82xk1OAtO8AyFnJAKOERs--aWGMPLc86-1jhZYmaNE3ng1L9ODMHEo',
  neonDreams: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDe8WHmbczPhzJe8U16vDg3iB2x36oGsVkm9RvFHS4-zzNJUVMW-U4jgnoRwEkI-Xm1Vt1H3c-InTALHooypYYmeVudLKfXRnWU5Pb6lQPPMRvWogBuDlQZP-hGj6dliBcT_u5cBHZe2PgxMCR-_lR9cErbd1WbuQAncpXCWpICjRkH2hM7HWRqD2nSYRfjXpRLqANfxlQ9fLjfE7QatCe9yOaOM1MpsiuHAdjr0J7YMXa1UPOy-TMccwFblJDGlZH17Bbwp7yGI1k',
  forest: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpT5WliFw3GhaHtp3PsfOQtTC3scU9bTdZ6rUaM4bxMBD9Ht9hUh9f2TDNAOWd0t2NT9hIJjjY71aoQz-KIHlCQa0QTpAPPthBHj2EyGAbOJI1860bi4mu9rhg3U_23njXWjNpEtS1wNv7s1a5W60iTCzDbNRN1JurAUdnu8KvfrI8h4kqby7Qi7UKYn--VCVNYtqNpXrfU9QhudayXg_-uGYJnZ_5amFthzbjPoyeIlbPW4vqrokud8j7t03npxfipfscn32iViI',
  jazz: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvRA5Ve_lGebKfPYcMiYRIdY13zF9FFHxVyVYANdipJ4vbVfcP9X15vsxFqxeUeOlrSVK_wpnDsf-rcvntC9USnOiu9_tAzmAIFUgGsnxiIKDn8wPyOWn0_-qfoh_tkANXo7ffILZeEN65aZZXTN1y9NdLep7p9NS5bVYEPG0mdkOSCjX2n33kJ8NuvhqXIsUBE91-4wsEaZuLIjnHX25J_XXzwdhFKt5fzJBe1WbqLjuy7Wx-d4OOEvd1OxSX_UmqtllkUFVMPnw',
}

const getCover = (key: string) => (covers as Record<string, string>)[key] || covers.velvet

// Mock Songs
export const mockSongs: Song[] = [
  { id: 'song-1', title: 'Velvet Echoes', artist: 'Luna Shadows', genre: 'Lo-fi', album: 'The Blue Hour', coverUrl: getCover('velvet'), duration: '3:42', durationSeconds: 222, plays: 12450, likes: 892 },
  { id: 'song-2', title: 'Neon Raindrops', artist: 'Cyber Drift', genre: 'Electronic', album: 'Digital Dreams', coverUrl: getCover('neon'), duration: '4:15', durationSeconds: 255, plays: 8720, likes: 654 },
  { id: 'song-3', title: 'Silent Strangers', artist: 'The Midnight Society', genre: 'Synthwave', album: 'City Solitude', coverUrl: getCover('silent'), duration: '2:58', durationSeconds: 178, plays: 6320, likes: 421 },
  { id: 'song-4', title: 'Glass & Fog', artist: 'Vapor Wave', genre: 'Ambient', album: 'Atmospheres Vol. 1', coverUrl: getCover('glass'), duration: '5:12', durationSeconds: 312, plays: 4930, likes: 387 },
  { id: 'song-5', title: 'After Hours', artist: 'The Night Walkers', genre: 'Pop', album: 'Midnight Drive', coverUrl: getCover('after'), duration: '4:52', durationSeconds: 292, plays: 21300, likes: 1520 },
  { id: 'song-6', title: 'Lofi Dreams', artist: 'ChilledCow', genre: 'Lo-fi', album: 'Study Beats', coverUrl: getCover('lofi'), duration: '3:30', durationSeconds: 210, plays: 34500, likes: 2840 },
  { id: 'song-7', title: 'Ethereal Voices', artist: 'Aurora', genre: 'Indie', album: 'Celestial', coverUrl: getCover('ethereal'), duration: '4:08', durationSeconds: 248, plays: 15670, likes: 1230 },
  { id: 'song-8', title: 'Ocean Tides', artist: 'Ambient Waves', genre: 'Ambient', album: 'Deep Blue', coverUrl: getCover('ocean'), duration: '6:20', durationSeconds: 380, plays: 8950, likes: 712 },
  { id: 'song-9', title: 'Midnight Rain', artist: 'The After Hours', genre: 'Pop', album: 'Midnight Rain Selections', coverUrl: getCover('midnight'), duration: '3:55', durationSeconds: 235, plays: 18700, likes: 1450 },
  { id: 'song-10', title: 'Starlight Echoes', artist: 'Lunar Collective', genre: 'Electronic', album: 'Cosmic Drift', coverUrl: getCover('cosmic'), duration: '4:45', durationSeconds: 285, plays: 11200, likes: 980 },
  { id: 'song-11', title: 'Neon Dreams', artist: 'Synthwave Duo', genre: 'Synthwave', album: 'Retro Future', coverUrl: getCover('neonDreams'), duration: '3:20', durationSeconds: 200, plays: 14300, likes: 1100 },
  { id: 'song-12', title: 'Quiet Forest', artist: 'Nature Sounds', genre: 'Ambient', album: 'Forest Whispers', coverUrl: getCover('forest'), duration: '7:15', durationSeconds: 435, plays: 6780, likes: 534 },
  { id: 'song-13', title: 'Purple Glow', artist: 'Neon Pulse', genre: 'EDM', album: 'Electric Nights', coverUrl: getCover('neon'), duration: '3:38', durationSeconds: 218, plays: 9200, likes: 745 },
  { id: 'song-14', title: 'City Lights', artist: 'Urban Drift', genre: 'Hip Hop', album: 'Street Dreams', coverUrl: getCover('urban'), duration: '3:05', durationSeconds: 185, plays: 16500, likes: 1340 },
  { id: 'song-15', title: 'Jazz at Midnight', artist: 'The Blue Note Trio', genre: 'Jazz', album: 'Late Night Sessions', coverUrl: getCover('jazz'), duration: '5:40', durationSeconds: 340, plays: 7800, likes: 620 },
  { id: 'song-16', title: 'Acoustic Memories', artist: 'Folk Wanderer', genre: 'Acoustic', album: 'Campfire Tales', coverUrl: getCover('silent'), duration: '4:20', durationSeconds: 260, plays: 5400, likes: 430 },
  { id: 'song-17', title: 'Reggae Sunset', artist: 'Island Vibes', genre: 'Reggae', album: 'Tropical Nights', coverUrl: getCover('ocean'), duration: '3:50', durationSeconds: 230, plays: 6100, likes: 490 },
  { id: 'song-18', title: 'Pop Punk Anthem', artist: 'The Rebels', genre: 'Pop Punk', album: 'Teenage Wasteland', coverUrl: getCover('after'), duration: '2:45', durationSeconds: 165, plays: 18900, likes: 1560 },
  { id: 'song-19', title: 'Dangdut Dancer', artist: 'Rhythm Nusantara', genre: 'Dangdut', album: 'Nostalgia Malam', coverUrl: getCover('rainy'), duration: '4:10', durationSeconds: 250, plays: 8200, likes: 670 },
  { id: 'song-20', title: 'Rock Anthem', artist: 'Crimson Sky', genre: 'Rock', album: 'Rebellion', coverUrl: getCover('silent'), duration: '4:35', durationSeconds: 275, plays: 22100, likes: 1890 },
]

// Mock Playlists
export const mockPlaylists: Playlist[] = [
  {
    id: 'playlist-1',
    name: 'Midnight Rain Solitude',
    description: 'A curated collection of atmospheric synth-pop and lo-fi beats designed for the quiet hours of a rainy evening.',
    coverUrl: getCover('midnight'),
    songs: [mockSongs[0], mockSongs[1], mockSongs[2], mockSongs[3], mockSongs[8]],
    creator: 'POPIFY',
    isPublic: true,
    songCount: 5,
  },
  {
    id: 'playlist-2',
    name: 'Late Night Vibes',
    description: 'Smooth tracks for those who stay up late.',
    coverUrl: getCover('urban'),
    songs: [mockSongs[4], mockSongs[5], mockSongs[6], mockSongs[14]],
    creator: 'POPIFY',
    isPublic: true,
    songCount: 4,
  },
  {
    id: 'playlist-3',
    name: 'Deep Focus',
    description: 'Ambient textures designed to melt away distractions.',
    coverUrl: getCover('glass'),
    songs: [mockSongs[3], mockSongs[7], mockSongs[11]],
    creator: 'POPIFY',
    isPublic: true,
    songCount: 3,
  },
  {
    id: 'playlist-4',
    name: 'Lo-fi Study Beats',
    description: 'Perfect background music for studying or working.',
    coverUrl: getCover('lofi'),
    songs: [mockSongs[5], mockSongs[0], mockSongs[8]],
    creator: 'POPIFY',
    isPublic: true,
    songCount: 3,
  },
  {
    id: 'playlist-5',
    name: 'Electronic Dreams',
    description: 'Pulsing electronic and synthwave tracks.',
    coverUrl: getCover('neon'),
    songs: [mockSongs[1], mockSongs[9], mockSongs[10], mockSongs[12]],
    creator: 'POPIFY',
    isPublic: true,
    songCount: 4,
  },
  {
    id: 'playlist-6',
    name: 'My Favorites',
    description: 'Your personally curated collection.',
    coverUrl: getCover('after'),
    songs: [mockSongs[4], mockSongs[6], mockSongs[8], mockSongs[14], mockSongs[17]],
    creator: 'You',
    isPublic: false,
    songCount: 5,
  },
]

// Mock Genres
export const mockGenres: Genre[] = [
  { id: 'genre-1', name: 'Pop', imageUrl: getCover('after'), color: 'from-pink-500/30', songCount: 24 },
  { id: 'genre-2', name: 'Rock', imageUrl: getCover('silent'), color: 'from-red-500/30', songCount: 18 },
  { id: 'genre-3', name: 'Pop Punk', imageUrl: getCover('neonDreams'), color: 'from-orange-500/30', songCount: 12 },
  { id: 'genre-4', name: 'Reggae', imageUrl: getCover('ocean'), color: 'from-green-500/30', songCount: 8 },
  { id: 'genre-5', name: 'Dangdut', imageUrl: getCover('rainy'), color: 'from-yellow-500/30', songCount: 10 },
  { id: 'genre-6', name: 'Indie', imageUrl: getCover('ethereal'), color: 'from-purple-500/30', songCount: 20 },
  { id: 'genre-7', name: 'Lo-fi', imageUrl: getCover('lofi'), color: 'from-indigo-500/30', songCount: 30 },
  { id: 'genre-8', name: 'EDM', imageUrl: getCover('neon'), color: 'from-cyan-500/30', songCount: 15 },
  { id: 'genre-9', name: 'Jazz', imageUrl: getCover('jazz'), color: 'from-amber-500/30', songCount: 11 },
  { id: 'genre-10', name: 'Acoustic', imageUrl: getCover('forest'), color: 'from-emerald-500/30', songCount: 9 },
  { id: 'genre-11', name: 'Hip Hop', imageUrl: getCover('urban'), color: 'from-violet-500/30', songCount: 22 },
]

// Mock Trending (for the trending section)
export const mockTrending = [
  { id: 'trend-1', rank: 1, song: mockSongs[4] },
  { id: 'trend-2', rank: 2, song: mockSongs[5] },
  { id: 'trend-3', rank: 3, song: mockSongs[8] },
  { id: 'trend-4', rank: 4, song: mockSongs[17] },
  { id: 'trend-5', rank: 5, song: mockSongs[10] },
]

// Mock User
export const mockUser: User = {
  id: 'user-1',
  name: 'Alex F.',
  email: 'alex@popify.app',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD4bbFjXUOT0llYSC4AEy1cbzkTsCZyVtZ5YsO7HJq7NSSl7iXo87Vxmf3k7W10hrGOGrxzDs3nKiqqjpBj-dGN3zraB1BNG6VPFba8zPYpyzGgL5s8c3b9pMgKj3gm4Wpb1ALGg-vwnQ2zrfaewNxB0hjUiRvq9gTQaIOwP6XFcO9o-y96JPoc1kTwfsuBR0enCtxup7_Bx2xLiv327qhHnY5Hfhhfia_O6hh3bD9s_tOY_lXsE-ergu_t3BRHtkHhBOLWWGPbhY',
  initials: 'AF',
}

// Mood Sections for Home
export const moodSections = [
  { id: 'mood-1', name: 'Midnight Jazz', coverUrl: getCover('jazz'), color: 'bg-purple-900/30' },
  { id: 'mood-2', name: 'Rainy Beats', coverUrl: getCover('rainbeats'), color: 'bg-blue-900/30' },
  { id: 'mood-3', name: 'Synthesized', coverUrl: getCover('synthy'), color: 'bg-cyan-900/30' },
]

// Recently Played
export const recentlyPlayed = mockSongs.slice(0, 6)

// Discovery/Recommended songs
export const recommendedSongs = mockSongs.slice(6, 12)
