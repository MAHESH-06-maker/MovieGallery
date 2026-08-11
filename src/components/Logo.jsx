import React from 'react'

const Logo = ({ width = '100px' }) => {
  return (
    <div className='flex items-center gap-2' style={{ fontFamily: 'var(--font-main)' }}>
      {/* Geometric clapperboard icon — flat vector, textured feel */}
      <svg width="44" height="38" viewBox="0 0 44 38" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="11" width="44" height="27" rx="2" fill="#d95030" />
        <rect x="0" y="11" width="44" height="5" fill="#2c2a27" />
        <rect x="2.5" y="11.5" width="4" height="4" rx="0.5" fill="#fcf9f8" />
        <rect x="9"   y="11.5" width="4" height="4" rx="0.5" fill="#fcf9f8" />
        <rect x="15.5" y="11.5" width="4" height="4" rx="0.5" fill="#fcf9f8" />
        <rect x="22"  y="11.5" width="4" height="4" rx="0.5" fill="#fcf9f8" />
        <rect x="28.5" y="11.5" width="4" height="4" rx="0.5" fill="#fcf9f8" />
        <rect x="35"  y="11.5" width="4" height="4" rx="0.5" fill="#fcf9f8" />
        {/* Clapperboard top stripe */}
        <polygon points="0,0 44,0 44,11 0,11" fill="#e8a825" />
        <polygon points="4,0 9,0 3,11 0,11 0,7" fill="#2c2a27" opacity="0.45" />
        <polygon points="12,0 17,0 11,11 6,11" fill="#2c2a27" opacity="0.45" />
        <polygon points="20,0 25,0 19,11 14,11" fill="#2c2a27" opacity="0.45" />
        <polygon points="28,0 33,0 27,11 22,11" fill="#2c2a27" opacity="0.45" />
        <polygon points="36,0 44,0 44,5 35,11 30,11" fill="#2c2a27" opacity="0.45" />
        {/* Film reel details */}
        <circle cx="14" cy="27" r="5" fill="none" stroke="#fcf9f8" strokeWidth="1.5" opacity="0.45" />
        <circle cx="30" cy="27" r="5" fill="none" stroke="#fcf9f8" strokeWidth="1.5" opacity="0.45" />
        <line x1="14" y1="22" x2="30" y2="22" stroke="#fcf9f8" strokeWidth="1" opacity="0.25" />
        <line x1="14" y1="32" x2="30" y2="32" stroke="#fcf9f8" strokeWidth="1" opacity="0.25" />
      </svg>
      <div style={{ lineHeight: 1.1 }}>
        <div style={{ fontWeight: 800, fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-cream)' }}>Movie</div>
        <div style={{ fontWeight: 800, fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-terracotta)' }}>Gallery</div>
      </div>
    </div>
  )
}

export default Logo