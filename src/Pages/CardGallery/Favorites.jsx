import React from "react";
import { useMovieContext } from "../../Context/Context";
import { MovieCard } from "../../components";

const Favorites = () => {
  const { favorites } = useMovieContext();

  return (
    <div
      style={{ minHeight: '100vh', backgroundColor: 'var(--color-cream)', padding: '2.5rem 1.5rem', fontFamily: 'var(--font-main)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Geometric accent */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: 160, height: 160, borderBottom: '80px solid transparent', borderRight: '160px solid rgba(217,80,48,0.06)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* Heading */}
        <div
          style={{
            marginBottom: "2.5rem",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontFamily: "var(--font-main)",
              fontWeight: 800,
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              color: "var(--color-charcoal)",
              textTransform: "uppercase",
              letterSpacing: "-0.01em",
              margin: 0,
            }}
          >
            My Favorites
          </h1>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              marginTop: "0.5rem",
            }}
          >
            <div
              style={{
                width: 32,
                height: 2,
                backgroundColor:
                  "var(--color-terracotta)",
              }}
            />

            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                backgroundColor:
                  "var(--color-terracotta)",
              }}
            />

            <div
              style={{
                width: 32,
                height: 2,
                backgroundColor:
                  "var(--color-terracotta)",
              }}
            />
          </div>
        </div>


        {favorites.length === 0 ? (
          <div className="flex items-center justify-center" style={{ height: '60vh' }}>
            <div style={{ textAlign: 'center' }}>
              {/* Film reel icon */}
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ margin: '0 auto 1.25rem', display: 'block', opacity: 0.35 }}>
                <circle cx="40" cy="40" r="36" stroke="var(--color-charcoal)" strokeWidth="3" />
                <circle cx="40" cy="40" r="12" stroke="var(--color-charcoal)" strokeWidth="3" />
                <circle cx="40" cy="40" r="4" fill="var(--color-charcoal)" />
                <rect x="38" y="4" width="4" height="20" fill="var(--color-charcoal)" />
                <rect x="38" y="56" width="4" height="20" fill="var(--color-charcoal)" />
                <rect x="4" y="38" width="20" height="4" fill="var(--color-charcoal)" />
                <rect x="56" y="38" width="20" height="4" fill="var(--color-charcoal)" />
              </svg>
              <h2 style={{ fontFamily: 'var(--font-main)', fontWeight: 800, fontSize: '1.25rem', color: 'var(--color-charcoal)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>
                No Movies in Favorites
              </h2>
              <p style={{ marginTop: '0.5rem', color: 'var(--color-warm-gray)', fontFamily: 'var(--font-main)', fontSize: '0.95rem' }}>
                Your favorite movies will appear here.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
            {favorites.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
