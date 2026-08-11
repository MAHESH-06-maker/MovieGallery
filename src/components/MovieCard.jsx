import React from "react";
import { FaHeart } from "react-icons/fa";
import { useMovieContext } from "../Context/Context";
import Button from "./Button/Button";

// Palette for the geometric illustration placeholders
const POSTER_PALETTES = [
  { bg: '#d95030', shape: '#e8a825', accent: '#6b8f71' },
  { bg: '#2c2a27', shape: '#d95030', accent: '#e8a825' },
  { bg: '#6b8f71', shape: '#fcf9f8', accent: '#d95030' },
  { bg: '#e8a825', shape: '#2c2a27', accent: '#d95030' },
  { bg: '#b83d22', shape: '#fcf9f8', accent: '#e8a825' },
];

// Deterministic palette picker based on movie id
function getPalette(id) {
  const num = typeof id === 'number' ? id : parseInt(String(id).replace(/\D/g, '')) || 0;
  return POSTER_PALETTES[num % POSTER_PALETTES.length];
}

// Mini flat illustration inside the card — geometric mid-century style
const PosterIllustration = ({ movie }) => {
  const pal = getPalette(movie.id);
  const initials = (movie.name || 'MV').slice(0, 2).toUpperCase();
  return (
    <svg width="100%" height="100%" viewBox="0 0 288 384" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <rect width="288" height="384" fill={pal.bg} />
      {/* Grain-like texture dots */}
      <filter id={`grain-${movie.id}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
        <feBlend in="SourceGraphic" mode="multiply" />
      </filter>
      <rect width="288" height="384" filter={`url(#grain-${movie.id})`} opacity="0.12" />

      {/* Geometric shapes */}
      <circle cx="220" cy="60" r="70" fill={pal.shape} opacity="0.18" />
      <circle cx="50" cy="320" r="80" fill={pal.accent} opacity="0.18" />
      <rect x="0" y="250" width="288" height="134" fill="rgba(0,0,0,0.25)" />

      {/* Film reel geometric icon */}
      <circle cx="144" cy="160" r="72" fill="none" stroke={pal.shape} strokeWidth="4" opacity="0.6" />
      <circle cx="144" cy="160" r="28" fill={pal.shape} opacity="0.55" />
      <circle cx="144" cy="160" r="10" fill={pal.bg} opacity="0.9" />
      {/* Reel holes */}
      <circle cx="144" cy="100" r="9" fill={pal.shape} opacity="0.7" />
      <circle cx="144" cy="220" r="9" fill={pal.shape} opacity="0.7" />
      <circle cx="84"  cy="160" r="9" fill={pal.shape} opacity="0.7" />
      <circle cx="204" cy="160" r="9" fill={pal.shape} opacity="0.7" />
      {/* Diagonal corners */}
      <circle cx="103" cy="119" r="8" fill={pal.accent} opacity="0.6" />
      <circle cx="185" cy="119" r="8" fill={pal.accent} opacity="0.6" />
      <circle cx="103" cy="201" r="8" fill={pal.accent} opacity="0.6" />
      <circle cx="185" cy="201" r="8" fill={pal.accent} opacity="0.6" />

      {/* Initials */}
      <text x="144" y="172" textAnchor="middle" dominantBaseline="middle"
        fontSize="26" fontWeight="900" fontFamily="'Archivo Narrow',Arial,sans-serif"
        fill="#fcf9f8" opacity="0.9" letterSpacing="2">{initials}</text>

      {/* Geometric stripe bar (clapperboard-style) at top */}
      <rect x="0" y="0" width="288" height="22" fill={pal.accent} opacity="0.75" />
      <rect x="0" y="0" width="288" height="22" fill="transparent" />
      <polygon points="0,0 20,0 0,22" fill={pal.bg} opacity="0.6" />
      <polygon points="24,0 44,0 24,22 4,22" fill={pal.bg} opacity="0.6" />
      <polygon points="48,0 68,0 48,22 28,22" fill={pal.bg} opacity="0.6" />
      <polygon points="72,0 92,0 72,22 52,22" fill={pal.bg} opacity="0.6" />
      <polygon points="96,0 116,0 96,22 76,22" fill={pal.bg} opacity="0.6" />
      <polygon points="120,0 140,0 120,22 100,22" fill={pal.bg} opacity="0.6" />
      <polygon points="144,0 164,0 144,22 124,22" fill={pal.bg} opacity="0.6" />
      <polygon points="168,0 188,0 168,22 148,22" fill={pal.bg} opacity="0.6" />
      <polygon points="192,0 212,0 192,22 172,22" fill={pal.bg} opacity="0.6" />
      <polygon points="216,0 236,0 216,22 196,22" fill={pal.bg} opacity="0.6" />
      <polygon points="240,0 260,0 240,22 220,22" fill={pal.bg} opacity="0.6" />
      <polygon points="264,0 284,0 264,22 244,22" fill={pal.bg} opacity="0.6" />
    </svg>
  );
};

const MovieCard = ({ movie }) => {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  const favorite = isFavorite(movie.id)

  function onFavoriteClick(e) {
    e.preventDefault()
    if (favorite) {
      removeFromFavorites(movie.id)
    }
    else {
      addToFavorites(movie)
    }
  }

  return (
    <div
      style={{
        width: 288,
        backgroundColor: 'var(--color-cream-dark)',
        border: '2px solid var(--color-cream-border)',
        transition: 'transform 0.25s, box-shadow 0.25s',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'var(--font-main)',
      }}
      className="group"
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '5px 5px 0 var(--color-terracotta)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      {/* Poster — flat geometric illustration */}
      <div style={{ height: 384, overflow: 'hidden', position: 'relative' }}>
        <PosterIllustration movie={movie} />
        {/* If real image exists, overlay it with low opacity for recognition */}
        {movie.image?.medium && (
          <img
            src={movie.image.medium}
            alt={movie.name}
            style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%',
              objectFit: 'cover', zIndex: 1,
            }}
          />
        )}
      </div>

      {/* Card info */}
      <div style={{ padding: '0.875rem 1rem', borderTop: '2px solid var(--color-cream-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <div style={{ minWidth: 0 }}>
          <h2 style={{
            fontFamily: 'var(--font-main)',
            fontWeight: 800,
            fontSize: '0.95rem',
            color: 'var(--color-charcoal)',
            margin: 0,
            letterSpacing: '0.01em',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
            {movie.name}
          </h2>
          <p style={{ fontFamily: 'var(--font-main)', fontSize: '0.78rem', color: 'var(--color-warm-gray)', margin: '0.2rem 0 0', fontWeight: 500, letterSpacing: '0.05em' }}>
            {movie.premiered}
          </p>
        </div>

        <Button
          onClick={onFavoriteClick}
          style={{ background: 'none', border: 'none', padding: '0.25rem', cursor: 'pointer', flexShrink: 0 }}
          className={`text-2xl transition-all duration-200 ${favorite ? '' : ''}`}
        >
          <FaHeart style={{ color: favorite ? 'var(--color-terracotta)' : 'var(--color-cream-border)', transition: 'color 0.2s, transform 0.2s', transform: favorite ? 'scale(1.15)' : 'scale(1)' }} />
        </Button>
      </div>
    </div>
  );
};

export default MovieCard;