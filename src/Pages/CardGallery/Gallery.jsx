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
      style={{ backgroundColor: 'var(--color-cream)', fontFamily: 'var(--font-main)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Geometric decorative corner shapes */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: 200, height: 200, borderBottom: '100px solid transparent', borderRight: '200px solid rgba(217,80,48,0.05)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: 140, height: 140, borderTop: '70px solid transparent', borderLeft: '140px solid rgba(232,168,37,0.06)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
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
