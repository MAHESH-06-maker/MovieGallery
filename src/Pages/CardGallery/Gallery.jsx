import React, { useEffect, useRef, useState } from "react";
import { LoadingCard, MovieCard } from "../../components";
import { popularMoives, searchMovies } from "../../api/MovieApi";
import { FaSearch } from "react-icons/fa";

const Gallery = () => {
  const [movies, setMovies] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [loading, setLoading] = useState(false);
  const [search, setsearch] = useState("");
  const [error, seterror] = useState("");
  const loadingCards = [1, 2, 3, 4];

  async function loadMovies() {
    setLoading(true);
    seterror("");
    try {
      const data = await popularMoives(pageNo);
      // Append new movies
      setMovies((prev) => [...prev, ...data]);
    } catch (err) {
      console.log(err)
      seterror("Failed to load movies.");
    } finally {
      setLoading(false);
    }
  }

  async function searchMoviesbyUser() {
    setLoading(true);
    seterror("");
    try {
      const data = await searchMovies(search);
      setMovies(data);
    } catch (err) {
      console.log(err);
      seterror("Failed to search.")
    } finally {
      setLoading(false);
    }
  }

  // Skip the very first render so only the second useEffect loads movies on mount.
  // Without this guard, both effects fire simultaneously on mount and loadMovies()
  // gets called twice, causing duplicate keys from the same TVmaze page.
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return; // let the second useEffect handle the initial load
    }
    if (search.trim() === "") {
      setMovies([]);
      if (pageNo === 1) {
        loadMovies(); // pageNo won't change so second effect won't fire
      } else {
        setPageNo(1); // triggers the second useEffect which calls loadMovies()
      }
      return;
    }
    // Wait 500ms before calling API
    const dealyDebounce = setTimeout(() => {
      searchMoviesbyUser();
    }, 500)
    // Cleanup function to clear timeout if user types again before 500ms
    return () => clearTimeout(dealyDebounce);
  }, [search]);

  // Load movies whenever page changes (initial mount + infinite scroll).
  // search is intentionally excluded from deps — the first useEffect is the
  // sole handler for search-related reloads. Including search here caused a
  // double-fetch (and duplicate key warnings) every time search was cleared.
  useEffect(() => {
    if (search !== "") return;
    loadMovies();
  }, [pageNo]); // eslint-disable-line react-hooks/exhaustive-deps

  // Infinite Scroll
  useEffect(() => {

    function handleScroll() {

      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;

      if (search === "" &&
        scrollTop + windowHeight + 100 >= fullHeight &&
        !loading
      ) {
        setPageNo((prev) => prev + 1);
      }
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, [loading, search]);

  return (
    <div
      className="flex-1 px-8 py-10"
      style={{ backgroundColor: 'var(--color-cream)', fontFamily: 'var(--font-main)', position: 'relative', overflow: 'hidden', minHeight: '100vh' }}
    >

      {/* ── Keyframe animations ──────────────────────────────────── */}
      <style>{`
        @keyframes glr-orb1 {
          0%   { transform: translate(0%,   0%)  scale(1);    opacity: 0.55; }
          25%  { transform: translate(8%,  14%)  scale(1.12); opacity: 0.72; }
          55%  { transform: translate(-6%, 22%)  scale(0.92); opacity: 0.48; }
          80%  { transform: translate(14%, -6%)  scale(1.18); opacity: 0.65; }
          100% { transform: translate(0%,   0%)  scale(1);    opacity: 0.55; }
        }
        @keyframes glr-orb2 {
          0%   { transform: translate(0%,   0%)   scale(1);    opacity: 0.45; }
          30%  { transform: translate(-12%, 10%)  scale(1.22); opacity: 0.60; }
          65%  { transform: translate(8%,  -18%)  scale(0.85); opacity: 0.38; }
          100% { transform: translate(0%,   0%)   scale(1);    opacity: 0.45; }
        }
        @keyframes glr-orb3 {
          0%   { transform: translate(0%,   0%)   scale(1.08); opacity: 0.38; }
          40%  { transform: translate(18%, -12%)  scale(0.80); opacity: 0.55; }
          75%  { transform: translate(-10%, 16%)  scale(1.20); opacity: 0.42; }
          100% { transform: translate(0%,   0%)   scale(1.08); opacity: 0.38; }
        }
        @keyframes glr-orb4 {
          0%   { transform: translate(0%,   0%)   scale(0.90); opacity: 0.30; }
          50%  { transform: translate(-20%, -14%) scale(1.35); opacity: 0.50; }
          100% { transform: translate(0%,   0%)   scale(0.90); opacity: 0.30; }
        }
        @keyframes glr-orb5 {
          0%   { transform: translate(0%,  0%)   scale(1);    opacity: 0.28; }
          45%  { transform: translate(12%, 20%)  scale(1.28); opacity: 0.48; }
          85%  { transform: translate(-14%,-8%)  scale(0.82); opacity: 0.22; }
          100% { transform: translate(0%,  0%)   scale(1);    opacity: 0.28; }
        }
        @keyframes glr-drift {
          0%, 100% { opacity: 0.14; }
          50%       { opacity: 0.26; }
        }
      `}</style>

      {/* ── Glow orb layer (fixed, behind everything) ─────────────── */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }} aria-hidden="true">

        {/* Orb 1 — Terracotta, top-left */}
        <div style={{
          position: 'absolute', top: '-10%', left: '-12%',
          width: '50%', height: '50%',
          background: 'radial-gradient(circle at 40% 40%, rgba(217,80,48,0.18) 0%, rgba(184,61,34,0.07) 45%, transparent 70%)',
          filter: 'blur(56px)',
          animation: 'glr-orb1 10s ease-in-out infinite',
          willChange: 'transform, opacity',
        }} />

        {/* Orb 2 — Mustard, bottom-right */}
        <div style={{
          position: 'absolute', bottom: '-14%', right: '-14%',
          width: '58%', height: '58%',
          background: 'radial-gradient(circle at 55% 55%, rgba(232,168,37,0.20) 0%, rgba(200,140,20,0.08) 45%, transparent 70%)',
          filter: 'blur(62px)',
          animation: 'glr-orb2 13s ease-in-out infinite',
          willChange: 'transform, opacity',
        }} />

        {/* Orb 3 — Sage, top-right */}
        <div style={{
          position: 'absolute', top: '0%', right: '-8%',
          width: '42%', height: '42%',
          background: 'radial-gradient(circle at 50% 50%, rgba(107,143,113,0.16) 0%, rgba(78,107,83,0.06) 45%, transparent 70%)',
          filter: 'blur(50px)',
          animation: 'glr-orb3 15s ease-in-out infinite',
          willChange: 'transform, opacity',
        }} />

        {/* Orb 4 — Deep terracotta, centre-bottom */}
        <div style={{
          position: 'absolute', bottom: '8%', left: '20%',
          width: '46%', height: '38%',
          background: 'radial-gradient(circle at 50% 60%, rgba(184,61,34,0.14) 0%, rgba(217,80,48,0.05) 50%, transparent 70%)',
          filter: 'blur(68px)',
          animation: 'glr-orb4 11s ease-in-out infinite',
          willChange: 'transform, opacity',
        }} />

        {/* Orb 5 — Mustard warm mid-page accent */}
        <div style={{
          position: 'absolute', top: '38%', left: '-5%',
          width: '38%', height: '34%',
          background: 'radial-gradient(circle at 45% 45%, rgba(232,168,37,0.14) 0%, rgba(217,80,48,0.05) 50%, transparent 70%)',
          filter: 'blur(48px)',
          animation: 'glr-orb5 17s ease-in-out infinite',
          willChange: 'transform, opacity',
        }} />

        {/* Film grain texture overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.80' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.045'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat', backgroundSize: '180px 180px', opacity: 0.6,
        }} />

        {/* Faint scanlines for cinematic texture */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(44,42,39,0.025) 3px, rgba(44,42,39,0.025) 4px)',
        }} />

      </div>

      {/* ── Decorative corner accents (upgraded) ──────────────────── */}
      {/* Top-right — terracotta triangle */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: 220, height: 220, borderBottom: '110px solid transparent', borderRight: '220px solid rgba(217,80,48,0.07)', pointerEvents: 'none', zIndex: 1 }} />
      {/* Bottom-left — mustard triangle */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: 160, height: 160, borderTop: '80px solid transparent', borderLeft: '160px solid rgba(232,168,37,0.08)', pointerEvents: 'none', zIndex: 1 }} />
      {/* Top-left — sage accent dot cluster */}
      <div style={{ position: 'absolute', top: 24, left: 24, width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(107,143,113,0.35)', pointerEvents: 'none', zIndex: 1, boxShadow: '16px 0 0 rgba(107,143,113,0.22), 0 16px 0 rgba(107,143,113,0.22), 16px 16px 0 rgba(107,143,113,0.15)' }} />
      {/* Bottom-right — terracotta accent dot cluster */}
      <div style={{ position: 'absolute', bottom: 24, right: 24, width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(217,80,48,0.30)', pointerEvents: 'none', zIndex: 1, boxShadow: '-16px 0 0 rgba(217,80,48,0.18), 0 -16px 0 rgba(217,80,48,0.18), -16px -16px 0 rgba(217,80,48,0.12)' }} />

      {/* ── Page content (sits above the glow layer) ──────────────── */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        {/* Page heading */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontFamily: 'var(--font-main)', fontWeight: 800, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--color-charcoal)', textTransform: 'uppercase', letterSpacing: '-0.01em', margin: 0 }}>
            Movie Gallery
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', marginTop: '0.5rem' }}>
            <div style={{ width: 32, height: 2, backgroundColor: 'var(--color-terracotta)' }} />
            <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'var(--color-terracotta)' }} />
            <div style={{ width: 32, height: 2, backgroundColor: 'var(--color-terracotta)' }} />
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex justify-center mb-10">
          <div style={{ position: 'relative', width: '100%', maxWidth: 520 }}>
            <FaSearch
              style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-warm-gray)', fontSize: '1rem' }}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setsearch(e.target.value)}
              placeholder="Search movies, shows and more..."
              style={{
                width: '100%',
                height: 52,
                paddingLeft: 48,
                paddingRight: 16,
                border: '2px solid var(--color-cream-border)',
                backgroundColor: 'var(--color-cream-dark)',
                color: 'var(--color-charcoal)',
                fontFamily: 'var(--font-main)',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'border-color 0.2s, box-shadow 0.2s',
              }}
              onFocus={e => { e.target.style.borderColor = 'var(--color-terracotta)'; e.target.style.boxShadow = '0 0 0 3px rgba(217,80,48,0.12)'; }}
              onBlur={e => { e.target.style.borderColor = 'var(--color-cream-border)'; e.target.style.boxShadow = 'none'; }}
            />
          </div>
        </div>

        {error ? (
          <div style={{ textAlign: 'center', padding: '2.5rem 0' }}>
            <h2 style={{ color: 'var(--color-terracotta)', fontSize: '1.2rem', fontWeight: 700, fontFamily: 'var(--font-main)' }}>{error}</h2>
          </div>
        ) : movies.length === 0 && !loading && search !== "" ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem', opacity: 0.6 }}>🎬</div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-charcoal)', fontFamily: 'var(--font-main)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>No movies found</h2>
            <p style={{ color: 'var(--color-warm-gray)', marginTop: '0.5rem', fontFamily: 'var(--font-main)' }}>Try searching for '{search}' yielded no results.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

        {/* skeleton loading */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center mt-8">
            {loadingCards.map((card) => (
              <LoadingCard key={card} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
