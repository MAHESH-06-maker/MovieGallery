import React, { useState } from "react";
import { FaHeart, FaTimes } from "react-icons/fa";
import { useMovieContext } from "../Context/Context";
import Button from "./Button/Button";

// Palette for the geometric illustration placeholders
const POSTER_PALETTES = [
  { bg: '#d95030', shape: '#e8a825', accent: '#6b8f71', text: '#fcf9f8' },
  { bg: '#2c2a27', shape: '#d95030', accent: '#e8a825', text: '#fcf9f8' },
  { bg: '#6b8f71', shape: '#fcf9f8', accent: '#d95030', text: '#2c2a27' },
  { bg: '#e8a825', shape: '#2c2a27', accent: '#d95030', text: '#2c2a27' },
  { bg: '#b83d22', shape: '#fcf9f8', accent: '#e8a825', text: '#fcf9f8' },
];

// Deterministic palette picker based on movie id
function getPalette(id) {
  const num = typeof id === 'number' ? id : parseInt(String(id).replace(/\D/g, '')) || 0;
  return POSTER_PALETTES[num % POSTER_PALETTES.length];
}

// Helper to strip HTML tags from summary string if present
const formatSummary = (html) => {
  if (!html) return "No summary available for this movie.";
  return html.replace(/<\/?[^>]+(>|$)/g, "");
};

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
      <circle cx="84" cy="160" r="9" fill={pal.shape} opacity="0.7" />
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

// Internal Scalable Ticket Component
const TicketShape = ({ movie, isModal = false, onClose, favorite, onFavoriteClick }) => {
  const pal = getPalette(movie.id);
  const ticketId = String(movie.id || "0000").padStart(6, "0");

  const cornerSize = isModal ? 20 : 16;
  const cornerCutout = cornerSize - 1;

  // Dynamic Mask for Corner Cutouts based on ticket size
  const maskStyle = {
    WebkitMaskImage: `
      radial-gradient(circle ${cornerSize}px at top left, transparent ${cornerCutout}px, black ${cornerSize}px),
      radial-gradient(circle ${cornerSize}px at top right, transparent ${cornerCutout}px, black ${cornerSize}px),
      radial-gradient(circle ${cornerSize}px at bottom left, transparent ${cornerCutout}px, black ${cornerSize}px),
      radial-gradient(circle ${cornerSize}px at bottom right, transparent ${cornerCutout}px, black ${cornerSize}px)
    `,
    maskImage: `
      radial-gradient(circle ${cornerSize}px at top left, transparent ${cornerCutout}px, black ${cornerSize}px),
      radial-gradient(circle ${cornerSize}px at top right, transparent ${cornerCutout}px, black ${cornerSize}px),
      radial-gradient(circle ${cornerSize}px at bottom left, transparent ${cornerCutout}px, black ${cornerSize}px),
      radial-gradient(circle ${cornerSize}px at bottom right, transparent ${cornerCutout}px, black ${cornerSize}px)
    `
  };

  if (isModal) {
    // -------------------------------------------------------------
    // LANDSCAPE TICKET (MODAL VIEW)
    // -------------------------------------------------------------
    return (
      <div
        style={{
          width: '92vw',
          maxWidth: 780,
          maxHeight: '90vh',
          backgroundColor: '#ffffff',
          padding: '16px',
          position: 'relative',
          fontFamily: 'var(--font-main, sans-serif)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
          transition: 'all 0.3s ease-in-out',
          display: 'flex',
          flexDirection: 'column',
          ...maskStyle
        }}
      >
        {/* Top Scalloped Perforation */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 24,
          right: 24,
          height: 8,
          backgroundImage: 'radial-gradient(circle 4px at 4px 0, transparent 4px, #ffffff 4px)',
          backgroundSize: '8px 8px',
          backgroundRepeat: 'repeat-x',
          zIndex: 5
        }} />

        {/* Bottom Scalloped Perforation */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 24,
          right: 24,
          height: 8,
          backgroundImage: 'radial-gradient(circle 4px at 4px 6px, transparent 4px, #ffffff 4px)',
          backgroundSize: '8px 8px',
          backgroundRepeat: 'repeat-x',
          zIndex: 5
        }} />

        {/* Inner Ticket Body */}
        <div style={{
          backgroundColor: pal.bg,
          border: `3px solid ${pal.accent}`,
          borderRadius: '12px',
          padding: '24px',
          color: '#ffffff',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: 'calc(90vh - 32px)',
          overflowY: 'auto',
        }}>
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              background: 'rgba(0,0,0,0.6)',
              border: `2px solid ${pal.accent}`,
              color: '#fff',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              transition: 'transform 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <FaTimes size={14} />
          </button>

          {/* Two-Column Layout Wrapper */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-stretch w-full">
            
            {/* LEFT COLUMN: Ticket Stub (Poster & Serial) */}
            <div className="flex flex-col items-center gap-4 w-full md:w-[280px] shrink-0">
              <div style={{
                textAlign: 'center',
                letterSpacing: '0.25em',
                fontWeight: 900,
                fontSize: '1.2rem',
                color: pal.shape,
                textShadow: '1px 1px 0px rgba(0,0,0,0.3)',
                borderBottom: `2px dashed ${pal.accent}`,
                paddingBottom: '8px',
                width: '100%'
              }}>
                TICKET #{ticketId}
              </div>

              <div style={{
                width: '100%',
                aspectRatio: '210 / 295',
                overflow: 'hidden',
                position: 'relative',
                borderRadius: '8px',
                border: `3px solid ${pal.accent}`,
                boxShadow: '0 8px 16px rgba(0,0,0,0.3)'
              }}>
                <PosterIllustration movie={movie} />
                {movie.image?.medium && (
                  <img
                    src={movie.image.medium}
                    alt={movie.name}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      zIndex: 1,
                    }}
                  />
                )}
              </div>
            </div>

            {/* VERTICAL TEAR LINE (Visible only on medium/larger screens) */}
            <div className="hidden md:block w-px border-l-2 border-dashed" style={{ borderColor: pal.accent, opacity: 0.6, margin: '0 4px' }} />

            {/* RIGHT COLUMN: Ticket Body (Details & Description) */}
            <div className="flex flex-col justify-between flex-1 gap-4">
              
              {/* Header Info */}
              <div className="flex flex-col gap-2">
                <h2 style={{
                  fontWeight: 900,
                  fontSize: '1.8rem',
                  margin: 0,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  color: '#ffffff',
                  lineHeight: '1.1',
                  textAlign: 'left'
                }}>
                  {movie.name}
                </h2>
                
                <p style={{
                  fontSize: '0.9rem',
                  margin: 0,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: pal.shape,
                  textAlign: 'left'
                }}>
                  RELEASED: {movie.premiered || "N/A"}
                </p>

                {/* Genre & Rating Row */}
                <div className="flex flex-wrap items-center gap-3 mt-1">
                  {movie.genres && movie.genres.map((g, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em]"
                      style={{
                        backgroundColor: pal.accent,
                        color: pal.bg,
                      }}
                    >
                      {g}
                    </span>
                  ))}

                  {movie.rating?.average && (
                    <span
                      className="px-2.5 py-1 text-[10px] font-black"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.15)',
                        color: '#ffffff',
                        border: '1px solid rgba(255,255,255,0.2)',
                      }}
                    >
                      ★ {movie.rating.average.toFixed(1)}
                    </span>
                  )}
                </div>
              </div>

              {/* Description Summary */}
              <div style={{
                backgroundColor: 'rgba(0, 0, 0, 0.25)',
                padding: '16px 20px',
                borderRadius: '8px',
                fontSize: '1rem',
                lineHeight: '1.6',
                color: '#ffffff',
                textAlign: 'left',
                borderLeft: `4px solid ${pal.shape}`,
                overflowY: 'auto',
                flexGrow: 1,
                minHeight: '120px',
                maxHeight: '260px'
              }}>
                <p style={{ margin: 0, fontWeight: 500 }}>{formatSummary(movie.summary)}</p>
              </div>

              {/* Action Footer */}
              <div style={{
                borderTop: `2px dashed ${pal.accent}`,
                paddingTop: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
                <span style={{
                  fontSize: '1rem',
                  fontWeight: 800,
                  letterSpacing: '0.18em',
                  color: pal.shape
                }}>
                  ADMIT ONE
                </span>

                <Button
                  onClick={onFavoriteClick}
                  style={{ background: 'none', border: 'none', padding: '0.25rem', cursor: 'pointer' }}
                  className="text-2xl transition-all duration-200"
                >
                  <FaHeart style={{
                    color: favorite ? 'var(--color-terracotta, #e83a59)' : 'rgba(255,255,255,0.4)',
                    transition: 'color 0.2s, transform 0.2s',
                    transform: favorite ? 'scale(1.2)' : 'scale(1)',
                    fontSize: '1.6rem'
                  }} />
                </Button>
              </div>

            </div>

          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // VERTICAL TICKET (STANDARD GRID VIEW)
  // -------------------------------------------------------------
  return (
    <div
      style={{
        width: '100%',
        maxWidth: 350,
        backgroundColor: '#ffffff',
        padding: '12px',
        position: 'relative',
        fontFamily: 'var(--font-main, sans-serif)',
        boxShadow: '0 10px 20px rgba(0,0,0,0.15)',
        transition: 'all 0.3s ease-in-out',
        display: 'flex',
        flexDirection: 'column',
        ...maskStyle
      }}
    >
      {/* Top Scalloped Perforation */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 20,
        right: 20,
        height: 6,
        backgroundImage: 'radial-gradient(circle 4px at 4px 0, transparent 4px, #ffffff 4px)',
        backgroundSize: '8px 8px',
        backgroundRepeat: 'repeat-x',
        zIndex: 5
      }} />

      {/* Bottom Scalloped Perforation */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 20,
        right: 20,
        height: 6,
        backgroundImage: 'radial-gradient(circle 4px at 4px 6px, transparent 4px, #ffffff 4px)',
        backgroundSize: '8px 8px',
        backgroundRepeat: 'repeat-x',
        zIndex: 5
      }} />

      {/* Inner Ticket Body */}
      <div style={{
        backgroundColor: pal.bg,
        border: `3px solid ${pal.accent}`,
        borderRadius: '12px',
        padding: '12px',
        color: '#ffffff',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        overflowY: 'visible',
      }}>

        {/* Top Ticket Stub Serial */}
        <div style={{
          textAlign: 'center',
          borderBottom: `2px dashed ${pal.accent}`,
          paddingBottom: '6px',
          letterSpacing: '0.25em',
          fontWeight: 900,
          fontSize: '1.1rem',
          color: pal.shape,
          textShadow: '1px 1px 0px rgba(0,0,0,0.3)',
          flexShrink: 0
        }}>
          TICKET #{ticketId}
        </div>

        {/* Scaled Responsive Poster Area */}
        <div style={{
          width: '100%',
          aspectRatio: '210 / 295',
          overflow: 'hidden',
          position: 'relative',
          borderRadius: '8px',
          border: `2px solid ${pal.accent}`,
          flexShrink: 0
        }}>
          <PosterIllustration movie={movie} />
          {movie.image?.medium && (
            <img
              src={movie.image.medium}
              alt={movie.name}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                zIndex: 1,
              }}
            />
          )}
        </div>

        {/* Title & Premiere Section */}
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <h2 style={{
            fontWeight: 900,
            fontSize: '1.05rem',
            margin: '0 0 2px 0',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            color: '#ffffff'
          }}>
            {movie.name}
          </h2>
          <p style={{
            fontSize: '0.75rem',
            margin: 0,
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: pal.shape
          }}>
            RELEASED: {movie.premiered || "N/A"}
          </p>
        </div>

        {/* Bottom Ticket Stub Footer */}
        <div style={{
          borderTop: `2px dashed ${pal.accent}`,
          paddingTop: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0
        }}>
          <span style={{
            fontSize: '0.85rem',
            fontWeight: 800,
            letterSpacing: '0.18em',
            color: pal.shape
          }}>
            ADMIT ONE
          </span>

          <Button
            onClick={onFavoriteClick}
            style={{ background: 'none', border: 'none', padding: '0.25rem', cursor: 'pointer', flexShrink: 0 }}
            className="text-2xl transition-all duration-200"
          >
            <FaHeart style={{
              color: favorite ? 'var(--color-terracotta, #e83a59)' : 'rgba(255,255,255,0.4)',
              transition: 'color 0.2s, transform 0.2s',
              transform: favorite ? 'scale(1.2)' : 'scale(1)',
              fontSize: '1.4rem'
            }} />
          </Button>
        </div>

      </div>
    </div>
  );
};

const MovieCard = ({ movie }) => {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  const favorite = isFavorite(movie.id);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function onFavoriteClick(e) {
    e.stopPropagation();
    if (favorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  }

  return (
    <>
      {/* Standard Grid Ticket Card */}
      <div
        onClick={() => setIsModalOpen(true)}
        style={{
          display: 'block',
          width: '100%',
          maxWidth: 350,
          cursor: 'pointer',
          transition: 'transform 0.25s',
        }}
        className="group"
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; }}
      >
        <TicketShape
          movie={movie}
          favorite={favorite}
          onFavoriteClick={onFavoriteClick}
        />
      </div>

      {/* Centered Enlarged Ticket Overlay */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.82)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '16px',
            zIndex: 99999,
            overflowY: 'auto'
          }}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <TicketShape
              movie={movie}
              isModal={true}
              onClose={() => setIsModalOpen(false)}
              favorite={favorite}
              onFavoriteClick={onFavoriteClick}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default MovieCard;