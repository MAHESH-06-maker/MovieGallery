import React, { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Navbar } from '../../components'
import ScrollAnimationBackground from '../../components/ScrollAnimationBackground'
import MobileHeroBackground from '../../components/MobileHeroBackground'
import { popularMoives } from '../../api/MovieApi'

const Home = () => {
  const heroRef = useRef(null)
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 640)

  // Track viewport width to switch hero mode
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true)

        const data = await popularMoives(1)
        setMovies(data.slice(0, 3))
        setError(null)
      } catch (err) {
        console.error('Error fetching movies:', err)
        setError('Failed to load movies')
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [])

  const colors = {
    orange: '#E58A2B',
    orangeDark: '#B96818',
    cream: '#F3EBDD',
    creamSoft: '#E9E0D0',
    dark: '#101010',
    darkSoft: '#171717',
    darkCard: '#1B1A18',
    muted: '#A8A29A',
    border: 'rgba(243, 235, 221, 0.12)',
  }

  // SVG Ticket Mask with inward corner cutouts & scalloped edges
  const ticketMaskStyle = {
    WebkitMaskImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='150' viewBox='0 0 100 150' preserveAspectRatio='none'><path d='M 0 10 A 10 10 0 0 0 10 0 Q 14 3 18 0 Q 22 3 26 0 Q 30 3 34 0 Q 38 3 42 0 Q 46 3 50 0 Q 54 3 58 0 Q 62 3 66 0 Q 70 3 74 0 Q 78 3 82 0 Q 86 3 90 0 A 10 10 0 0 0 100 10 V 140 A 10 10 0 0 0 90 150 Q 86 147 82 150 Q 78 147 74 150 Q 70 147 66 150 Q 62 147 58 150 Q 54 147 50 150 Q 46 147 42 150 Q 38 147 34 150 Q 30 147 26 150 Q 22 147 18 150 Q 14 147 10 150 A 10 10 0 0 0 0 140 Z' fill='black'/></svg>")`,
    maskImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='150' viewBox='0 0 100 150' preserveAspectRatio='none'><path d='M 0 10 A 10 10 0 0 0 10 0 Q 14 3 18 0 Q 22 3 26 0 Q 30 3 34 0 Q 38 3 42 0 Q 46 3 50 0 Q 54 3 58 0 Q 62 3 66 0 Q 70 3 74 0 Q 78 3 82 0 Q 86 3 90 0 A 10 10 0 0 0 100 10 V 140 A 10 10 0 0 0 90 150 Q 86 147 82 150 Q 78 147 74 150 Q 70 147 66 150 Q 62 147 58 150 Q 54 147 50 150 Q 46 147 42 150 Q 38 147 34 150 Q 30 147 26 150 Q 22 147 18 150 Q 14 147 10 150 A 10 10 0 0 0 0 140 Z' fill='black'/></svg>")`,
    WebkitMaskSize: '100% 100%',
    maskSize: '100% 100%',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
  }

  const getRating = (movie) =>
    movie.rating?.average ? movie.rating.average.toFixed(1) : '8.5'

  const getGenres = (movie) => movie.genres?.[0] || 'Cinema'

  const getMovieImage = (movie) =>
    movie.image?.original || movie.image?.medium || '/placeholder.jpg'

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: colors.dark,
        color: colors.cream,
        fontFamily: 'var(--font-main)',
      }}
    >
      <Navbar />

      <main className="relative flex-1">

        {/* =========================================================
            HERO
        ========================================================= */}

        {/* ── MOBILE HERO (static glowing background, no animation) ─ */}
        {isMobile && (
          <section
            className="relative h-screen w-full"
            style={{ backgroundColor: colors.dark }}
          >
            <MobileHeroBackground />

            {/* Same gradient overlay as desktop */}
            <div
              className="absolute inset-0 z-10 pointer-events-none"
              style={{
                background: 'linear-gradient(0deg, rgba(10,10,10,0.35) 0%, transparent 20%)',
              }}
            />

            {/* Hero content — centred for portrait mobile */}
            <div className="absolute inset-x-0 top-1/2 z-30 -translate-y-1/2 px-5">
              <div className="flex flex-col items-start gap-0">

                {/* Eyebrow */}
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-[2px] w-8" style={{ backgroundColor: colors.orangeDark }} />
                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.28em]"
                    style={{ color: '#ddd', textShadow: '0 1px 8px rgba(0,0,0,0.9)' }}
                  >
                    The Digital Cinema Archive
                  </span>
                </div>

                {/* Title */}
                <h1
                  className="text-[clamp(3rem,14vw,5rem)] font-black uppercase leading-[0.82] tracking-[-0.04em]"
                  style={{
                    color: '#f0ece4',
                    textShadow: '0 2px 20px rgba(0,0,0,0.9), 0 1px 3px rgba(0,0,0,0.8)',
                  }}
                >
                  Cinema
                  <span
                    className="block"
                    style={{
                      color: colors.orange,
                      textShadow: '0 2px 20px rgba(0,0,0,0.8)',
                    }}
                  >
                    Archive
                  </span>
                </h1>

                {/* Description */}
                <p
                  className="mt-5 text-xs leading-6 font-medium max-w-[280px]"
                  style={{
                    color: 'rgba(243,235,221,0.75)',
                    textShadow: '0 1px 10px rgba(0,0,0,0.9)',
                  }}
                >
                  Curating the finest in cinematic storytelling. Explore timeless classics and modern masterpieces.
                </p>

                {/* Stats row */}
                <div className="mt-5 flex items-center gap-6">
                  <div>
                    <p className="text-lg font-black" style={{ color: colors.orange }}>500+</p>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: colors.muted }}>Curated Films</p>
                  </div>
                  <div className="h-8 w-px" style={{ backgroundColor: 'rgba(243,235,221,0.2)' }} />
                  <div>
                    <p className="text-lg font-black" style={{ color: '#f0ece4' }}>4.9★</p>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: colors.muted }}>Avg Rating</p>
                  </div>
                </div>

                {/* CTA buttons */}
                <div className="mt-7 flex w-full flex-col gap-3">
                  <Link
                    to="/gallery"
                    className="flex h-13 w-full items-center justify-center text-xs font-black uppercase tracking-[0.18em]"
                    style={{ backgroundColor: colors.orange, color: '#111', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}
                  >
                    Explore Gallery
                  </Link>
                  <Link
                    to="/blogHome"
                    className="flex h-13 w-full items-center justify-center border text-xs font-bold uppercase tracking-[0.16em]"
                    style={{
                      borderColor: 'rgba(243,235,221,0.3)',
                      backgroundColor: 'rgba(16,16,16,0.6)',
                      color: colors.cream,
                      boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    Blog &amp; Reviews
                  </Link>
                </div>

              </div>
            </div>
          </section>
        )}

        {/* ── DESKTOP HERO (scroll-based canvas animation) ────────── */}
        {!isMobile && (
        <section
          ref={heroRef}
          className="relative min-h-[430vh] w-full"
          style={{ backgroundColor: colors.dark }}
        >
          <div className="sticky top-0 h-screen w-full overflow-hidden">

            <ScrollAnimationBackground triggerRef={heroRef} />

            <div
              className="absolute inset-0 z-10 pointer-events-none"
              style={{
                background: `
                  linear-gradient(
                    0deg,
                    rgba(10,10,10,0.3) 0%,
                    transparent 15%
                  )
                `,
              }}
            />

            <div className="absolute inset-x-0 top-1/2 z-30 -translate-y-1/2 px-5 sm:px-10 lg:px-14 xl:px-20">
              <div className="mx-auto flex w-full max-w-[1800px] items-center justify-between gap-6">

                {/* LEFT CONTENT */}
                <div className="w-full max-w-full sm:max-w-[380px] lg:max-w-[440px] mt-6 sm:mt-13">

                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className="h-[2px] w-10"
                      style={{ backgroundColor: colors.orangeDark }}
                    />

                    <span
                      className="text-xs font-bold uppercase tracking-[0.3em]"
                      style={{
                        color: colors.dark,
                        textShadow: '0 2px 10px rgba(255,255,255,0.8)',
                      }}
                    >
                      The Digital Cinema Archive
                    </span>
                  </div>

                  <h1
                    className="text-[clamp(2.4rem,7vw,7rem)] font-black uppercase leading-[0.82] tracking-[-0.045em]"
                    style={{
                      color: colors.dark,
                      textShadow:
                        '0 4px 25px rgba(255,255,255,0.9), 0 1px 3px rgba(255,255,255,0.8)',
                    }}
                  >
                    Cinema

                    <span
                      className="block"
                      style={{
                        color: colors.orangeDark,
                        textShadow: '0 4px 25px rgba(255,255,255,0.7)',
                      }}
                    >
                      Archive
                    </span>
                  </h1>

                  <p
                    className="mt-4 sm:mt-7 text-xs leading-6 font-semibold sm:text-sm sm:leading-7"
                    style={{
                      color: '#222',
                      textShadow: '0 2px 15px rgba(255,255,255,0.9)',
                    }}
                  >
                    Curating the finest in cinematic storytelling. Explore
                    timeless classics and modern masterpieces.
                  </p>

                  <div className="mt-4 sm:mt-7 flex items-center gap-6 sm:gap-8">

                    <div>
                      <p
                        className="text-lg font-black sm:text-2xl"
                        style={{
                          color: colors.orangeDark,
                          textShadow: '0 2px 10px rgba(255,255,255,0.8)',
                        }}
                      >
                        500+
                      </p>

                      <p
                        className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em]"
                        style={{
                          color: '#333',
                          textShadow: '0 2px 10px rgba(255,255,255,0.8)',
                        }}
                      >
                        Curated Films
                      </p>
                    </div>

                    <div
                      className="h-8 w-px"
                      style={{ backgroundColor: 'rgba(16,16,16,0.4)' }}
                    />

                    <div>
                      <p
                        className="text-lg font-black sm:text-2xl"
                        style={{
                          color: colors.dark,
                          textShadow: '0 2px 10px rgba(255,255,255,0.8)',
                        }}
                      >
                        4.9★
                      </p>

                      <p
                        className="mt-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em]"
                        style={{
                          color: '#333',
                          textShadow: '0 2px 10px rgba(255,255,255,0.8)',
                        }}
                      >
                        Average Rating
                      </p>
                    </div>

                  </div>

                </div>

                {/* RIGHT ACTIONS */}
                <div className="hidden shrink-0 flex-col gap-5 sm:flex -mt-10 lg:-mt-16">

                  <Link
                    to="/gallery"
                    className="group flex h-16 w-64 items-center justify-between px-8 text-sm font-black uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-1"
                    style={{
                      backgroundColor: colors.orange,
                      color: '#111',
                      boxShadow:
                        '0 15px 35px rgba(0,0,0,0.4), 0 0 20px rgba(0,0,0,0.15)',
                    }}
                  >
                    <span>Explore Gallery</span>

                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>

                  <Link
                    to="/blogHome"
                    className="group flex h-16 w-64 items-center justify-center border px-6 text-sm font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-1"
                    style={{
                      borderColor: colors.dark,
                      backgroundColor: colors.dark,
                      color: colors.cream,
                      boxShadow:
                        '0 15px 35px rgba(0,0,0,0.4), 0 0 20px rgba(0,0,0,0.15)',
                    }}
                  >
                    Blog & Reviews

                    <span className="pl-7 text-lg transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>

                </div>

              </div>
            </div>
          </div>
        </section>
        )}


        {/* =========================================================
            FEATURED MOVIES
        ========================================================= */}
        <section
          className="relative px-5 py-20 sm:px-8 lg:px-14 xl:px-24 2xl:px-32 lg:py-24"
          style={{
            backgroundColor: colors.dark,
            borderTop: `1px solid ${colors.border}`,
          }}
        >

          <div className="mx-auto w-full max-w-[1800px]">

            {/* SECTION HEADER */}
            <div
              className="mb-10 flex items-end justify-between border-b pb-6"
              style={{
                borderColor: colors.border,
              }}
            >

              <div>

                <div className="mb-3 flex items-center gap-3">

                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full text-[8px]"
                    style={{
                      backgroundColor: colors.orange,
                      color: '#111',
                    }}
                  >
                    ▶
                  </span>

                  <span
                    className="text-[10px] font-black uppercase tracking-[0.28em]"
                    style={{ color: colors.orange }}
                  >
                    Now Screening
                  </span>

                </div>

                <p
                  className="text-sm"
                  style={{ color: colors.muted }}
                >
                  Currently featured in our digital theater.
                </p>

              </div>

              <Link
                to="/gallery"
                className="hidden items-center text-[10px] font-bold uppercase tracking-[0.2em] transition-colors sm:flex hover:opacity-80"
                style={{ color: colors.muted }}
              >
                View All

                <span className="ml-2 text-lg">
                  →
                </span>
              </Link>

            </div>


            {/* =====================================================
                MOVIE GRID
            ===================================================== */}
            <div className="grid gap-8 md:grid-cols-3 lg:gap-10">

              {loading ? (

                [1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-full animate-pulse"
                    style={{
                      ...ticketMaskStyle,
                      backgroundColor: colors.cream,
                      aspectRatio: '100 / 150',
                    }}
                  />
                ))

              ) : error ? (

                <div
                  className="col-span-3 py-16 text-center text-sm"
                  style={{ color: colors.muted }}
                >
                  {error}
                </div>

              ) : (

                movies.map((movie) => (

                  <article
                    key={movie.id}
                    className="group relative transition-transform duration-500 hover:-translate-y-3"
                  >
                    {/* =====================================================
                        LIGHT TICKET SHAPE BACKGROUND
                    ===================================================== */}
                    <div
                      className="p-4 sm:p-5 flex flex-col justify-between"
                      style={{
                        ...ticketMaskStyle,
                        backgroundColor: colors.cream, // Light cream ticket color
                        boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                      }}
                    >

                      {/* TOP TICKET HEADER DETAILS */}
{/* TOP TICKET HEADER DETAILS */}
<div className="mb-3 flex items-center justify-center px-2 pt-1">
  <span className="text-[10px] font-black tracking-[0.2em] text-[#B96818]">
    NO. {String(movie.id)}
  </span>
</div>

                      {/* =====================================================
                          INNER RECTANGULAR MOVIE CARD
                      ===================================================== */}
                      <div
                        className="relative aspect-[2/3] w-full overflow-hidden border border-[#101010]/15"
                        style={{
                          backgroundColor: '#171717',
                        }}
                      >

                        {/* POSTER IMAGE */}
                        <img
                          src={getMovieImage(movie)}
                          alt={movie.name || 'Movie Poster'}
                          className="p-6  absolute inset-0 h-full w-full object-cover transition-transform duration-700 "
                        />

                        {/* Poster gradient overlay */}
                        <div
                          className="absolute inset-0"
                          style={{
                            background: `
                              linear-gradient(
                                180deg,
                                rgba(20,20,20,0.1) 0%,
                                rgba(20,20,20,0.05) 40%,
                                rgba(10,10,10,0.95) 100%
                              )
                            `,
                          }}
                        />

                        {/* RECTANGLE MOVIE INFORMATION */}
                        <div className="absolute bottom-0 left-0 right-0 z-20 p-5 sm:p-6">

                          <div
                            className="mb-3 h-px w-full"
                            style={{
                              backgroundColor: 'rgba(243,235,221,0.2)',
                            }}
                          />

                          <div className="mb-3 flex items-center justify-between gap-3">

                            <span
                              className="px-2.5 py-1 text-[8px] font-black uppercase tracking-[0.16em]"
                              style={{
                                backgroundColor: colors.orange,
                                color: '#111',
                              }}
                            >
                              {getGenres(movie)}
                            </span>

                            <span
                              className="px-2.5 py-1 text-[9px] font-black"
                              style={{
                                backgroundColor: 'rgba(243,235,221,0.15)',
                                color: colors.cream,
                                border: '1px solid rgba(243,235,221,0.2)',
                              }}
                            >
                              ★ {getRating(movie)}
                            </span>

                          </div>

                          <h2
                            className="text-lg sm:text-xl font-black uppercase leading-tight tracking-[0.02em]"
                            style={{
                              color: colors.cream,
                            }}
                          >
                            {movie.name || 'Untitled'}
                          </h2>

                          {movie.premiered && (
                            <p
                              className="mt-1.5 text-[8px] font-bold uppercase tracking-[0.18em]"
                              style={{
                                color: colors.muted,
                              }}
                            >
                              EST. {new Date(movie.premiered).getFullYear()}
                            </p>
                          )}

                        </div>

                      </div>

                      {/* BOTTOM TICKET FOOTER DETAILS */}
                      <div className="mt-3 flex items-center justify-between px-2 pb-1 border-t border-[#101010]/10 pt-2">
                        <span className=" pl-50 text-[8px] font-bold uppercase tracking-[0.18em] text-[#555]">
                          CINEMA ARCHIVE
                        </span>
                        
                      </div>

                    </div>
                  </article>

                ))

              )}

            </div>


            {/* DISCOVER BUTTON */}
            {!loading && !error && (
              <div className="mt-14 text-center">

                <Link
                  to="/gallery"
                  className="inline-flex items-center justify-center px-10 py-5 text-xs font-black uppercase tracking-[0.22em] transition-all duration-300 hover:-translate-y-1"
                  style={{
                    backgroundColor: colors.orange,
                    color: '#111',
                    boxShadow:
                      '0 10px 25px rgba(229,138,43,0.16)',
                  }}
                >
                  Discover More Films →
                </Link>

              </div>
            )}


          </div>


          {/* =========================================================
              FOOTER
          ========================================================= */}

          <footer
            className="mx-auto mt-24 w-full max-w-[1800px] border-t pt-8"
            style={{
              borderColor: colors.border,
            }}
          >

            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

              <div>

                <p
                  className="text-[10px] font-black uppercase tracking-[0.2em]"
                  style={{
                    color: colors.cream,
                  }}
                >
                  🎬 Cinema Archive
                </p>

                <p
                  className="mt-2 text-[8px] font-medium uppercase tracking-[0.15em]"
                  style={{
                    color: colors.muted,
                  }}
                >
                  © 2026 CINEMA ARCHIVE. ALL RIGHTS RESERVED.
                </p>

              </div>

              <div
                className="flex flex-wrap gap-6 text-[8px] font-bold uppercase tracking-[0.18em]"
                style={{
                  color: colors.muted,
                }}
              >

                <Link
                  to="#"
                  className="transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>

                <Link
                  to="#"
                  className="transition-colors hover:text-white"
                >
                  Terms of Service
                </Link>

                <Link
                  to="#"
                  className="transition-colors hover:text-white"
                >
                  Contact
                </Link>

              </div>

            </div>

          </footer>

        </section>

      </main>
    </div>
  )
}

export default Home