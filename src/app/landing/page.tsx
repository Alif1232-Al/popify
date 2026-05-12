'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const genres = [
  { name: 'Rainy Night', subtitle: 'COZY ATMOSPHERES', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDe2LqWEbS5lYMxXyXPXrEkVZrE1XBXXzmBigJAstD3b9lBmmA0BH92ZF8XorJHH5RDM1aAKae6yKmWak8EL7poCpzt9C_u9rH_HfA77QHaAv2EoEsOK_lxRnTIex2GIVibd3nFRlMf0hav8IE_8zxL_OZ_8j7Yp9vHfjgBLc68xceDQwGzP5sb3R6AKOUTAmyNLhe8yDaKbgygvF3SWym8JzkpH7IPl4D8SpZgkLqUJuAkGTPRZXvw6TxtszLADfcSl9eTKWCZios' },
  { name: 'Midnight Lo-fi', subtitle: 'STUDY & CHILL', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPKKV-wNT-4sqyUcjRAhYJ5_H204Dvy_9NrFbezIIWV_zFkwHuIAvhkZV_qXrFe-n6Xlh3PTOPslsj89qQL0CRLryDglkbby9Sawib2Y-WNra7b_vtCDDMvX9DTRp7u0iSSTJScxCt1G83p7AL3PVC12o4NnKEBlwnFhaNVFyGQOUmV7yo599aDOEMfQy4NWjWamjFT6cJw5EMMY2qlZpgJ1iCZ5HPpg0GGYX-htRfIoCLddMjUb_djXtP-dp5aqjH4e6ZFMX-9X8' },
  { name: 'Ethereal Echoes', subtitle: 'AMBIENT TEXTURES', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlkE2sxh6pTEjknXFhPD0Ck3Iojz_XdcmQZPXLCSdwwNmoEAVeQVHrbWyYxFqOMg6_D4pHEoNjF9TScqF45l4wTDMVdxfXoblMD-5EgMQpm1xIwvuRg-jXorfbzCWF2GGc77MENsz63X11KPA7JB2Bizb6Uwd0CyyeE3rG-Ucl-zWz4HAJsFT1ouE2_L6Fv3rJEV08Zld1_9WsorWtqfrK_aKU8rv0OYxk5mI4b5I8Q9qFmfOPqbvO8FpdsFlLGonEWrw70nj003U' },
  { name: 'Urban Solitude', subtitle: 'CITY ESCAPISM', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVEqkcxxEPTH7xIjZISTxWGAy7wY3kFtNFnXLvfDEzMLtLNpMcpNefemkqDVlarjR3KTkl4XWxiwRt1lHXODBvzvBv47q2H8gERwLGqmXfna8tkv54gcNdHSt2MtA0IQckGWgKt4chnlk9vk9UiSENs7yMmtYtVPp1LlUHoCYbSxtJJCg30Dg0H9BXexb-NA_51FJGmDkb8YwHMNPZe8BDHqEnB-vKEKHWwT2ktwmbvo0Q9lJWcyLkPLQamH0zLt9UYJ0I0U1j9DE' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <div className="fixed inset-0 noise-overlay z-0 pointer-events-none" />
      {/* Ambient Background Glows */}
      <div className="ambient-glow -top-20 -right-20"></div>
      <div className="ambient-glow top-1/2 -left-20" style={{ background: 'radial-gradient(circle, rgba(205, 192, 233, 0.1) 0%, rgba(205, 192, 233, 0) 70%)' }}></div>

      {/* Hero Section */}
      <section className="relative z-10 px-margin-mobile md:px-margin-desktop py-xl md:py-24 text-center max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4">
            <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full font-label-sm text-label-sm border border-primary/20 backdrop-blur-sm">
              NOW STREAMING ATMOSPHERES
            </span>
          </div>
          <h1 className="font-display-lg text-display-lg md:text-[80px] leading-tight mb-4 tracking-tighter text-on-surface">
            Music for Late Night <br /> <span className="text-primary italic">Memories</span>
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto mb-8">
            Curated soundscapes for the quiet hours. From the soft patter of rain against glass to the hum of a distant midnight highway.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="bg-primary text-on-primary font-label-sm text-label-sm h-14 px-8 rounded-full flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-[0_0_32px_rgba(207,188,255,0.2)]"
            >
              Get Started
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
            <Link
              href="/login"
              className="glass-card text-on-surface font-label-sm text-label-sm h-14 px-8 rounded-full flex items-center gap-2 hover:bg-white/5 active:scale-95 transition-transform"
            >
              Sign In
              <span className="material-symbols-outlined">login</span>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* App Preview */}
      <section className="relative z-10 px-margin-mobile md:px-margin-desktop py-lg max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-12 gap-gutter"
        >
          <div className="md:col-span-8 glass-card rounded-[32px] overflow-hidden relative min-h-[400px] group">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTCqCBY-NdvcYE5DwZkW9xmuLRB5SXAL6SGJXj8XNfMFEanc-M7N0bkPRo6mPwwfMyVuVvvQeB79YqHv91z_5Tiq9HIgbDvN2cXYasedPvlbKCIYuaOMc3mnZ2qyxWw5NVIZZqEh5EgOzqR0gc540pLR41iJJGri_oSuT5TG6KJFQx4Ov2l42d5pvvYDoIIvYEYfnZ9PnWnsdUmbY1Mq7FIjvdeXET2vlKzrkqKwkgt7ql7Of3EzxBzwMnRDgZrmhBZLpyHST6Gnc"
              alt="App Interface"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60"></div>
            <div className="absolute bottom-lg left-lg">
              <div className="glass-card p-4 rounded-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-primary-container">equalizer</span>
                </div>
                <div>
                  <p className="font-label-sm text-label-sm text-primary">NOW PLAYING</p>
                  <p className="font-headline-lg text-headline-lg">Midnight Rain.mp3</p>
                </div>
              </div>
            </div>
          </div>
          <div className="md:col-span-4 glass-card rounded-[32px] p-lg flex flex-col justify-end min-h-[400px] relative overflow-hidden">
            <div className="absolute inset-0">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCig_2Jsxu54hyA6ghJ49Ht6ce4v9Cxxkq8iTvu6aw-6v4F1cDCLZzrZQnk_n7GDXHtlhBnFC5q650yqlumORpTZm1QE_j_THgULp_YFz_tG9uOJdafadQXCsG7QZkDjKKjAsq2W3L2twSbwB3ysGmoQ5n-QXvagk73ICKH7qzXSmuqBkQHkqAiCkTGzNcgzX1ef9JJN2ZyQ0FgojZDCRFS6WfXUV9AobUozh-l2XZ1khGDegRhN-YkIELSRZVi0i1ZYKTj7p4VK8g"
                alt="Music Visualizer"
                className="w-full h-full object-cover opacity-30"
              />
            </div>
            <div className="relative z-10">
              <h3 className="font-headline-lg text-headline-lg mb-3">Deep Focus</h3>
              <p className="text-on-surface-variant font-body-md mb-4">Ambient textures designed to melt away distractions.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-variant/50 text-on-surface-variant font-label-sm text-[10px]">64 TRACKS</span>
                <span className="px-3 py-1 rounded-full bg-surface-variant/50 text-on-surface-variant font-label-sm text-[10px]">8 HOURS</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Genre Showcase */}
      <section className="relative z-10 px-margin-mobile md:px-margin-desktop py-xl max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-end justify-between mb-lg">
            <div>
              <h2 className="font-display-md text-display-md mb-1">Late Night Vibes</h2>
              <p className="text-on-surface-variant font-body-md">Choose your mood for the next hour.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
            {genres.map((genre, i) => (
              <motion.div
                key={genre.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-square rounded-[24px] overflow-hidden mb-3 relative glass-card">
                  <img
                    src={genre.cover}
                    alt={genre.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-2xl active:scale-90">
                      <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                    </div>
                  </div>
                </div>
                <h4 className="font-headline-lg text-headline-lg mb-1">{genre.name}</h4>
                <p className="text-on-surface-variant font-label-sm">{genre.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-margin-mobile md:px-margin-desktop py-xl max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card rounded-[32px] p-xl md:p-2xl"
        >
          <h2 className="font-display-md text-display-md mb-4">Ready to escape into music?</h2>
          <p className="text-on-surface-variant font-body-lg mb-8 max-w-xl mx-auto">Install POPIFY for the full experience with background playback and lock screen controls.</p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="bg-primary text-on-primary font-label-sm text-label-sm h-14 px-8 rounded-full flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all"
            >
              Install POPIFY PWA
              <span className="material-symbols-outlined">download</span>
            </Link>
            <Link
              href="/login"
              className="glass-card text-on-surface font-label-sm text-label-sm h-14 px-8 rounded-full flex items-center gap-2 hover:bg-white/5 active:scale-95 transition-transform"
            >
              Explore Library
              <span className="material-symbols-outlined">explore</span>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-margin-mobile md:px-margin-desktop py-xl text-center border-t border-white/5 mt-xl">
        <p className="font-display-md text-display-md text-primary mb-4 drop-shadow-[0_0_12px_rgba(207,188,255,0.3)]">POPIFY</p>
        <p className="text-on-surface-variant/40 font-label-sm">Music for Late Night Memories &copy; 2026</p>
      </footer>
    </div>
  )
}
