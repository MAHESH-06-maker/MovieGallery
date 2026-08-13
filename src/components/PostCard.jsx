import React from 'react'
import databaseService from '../appwrite/config'
import { Link } from 'react-router-dom'

// Palette for geometric post card illustrations
const POST_PALETTES = [
    { bg: '#d95030', shape: '#e8a825', accent: '#fcf9f8' },
    { bg: '#2c2a27', shape: '#d95030', accent: '#e8a825' },
    { bg: '#6b8f71', shape: '#fcf9f8', accent: '#d95030' },
    { bg: '#e8a825', shape: '#2c2a27', accent: '#d95030' },
];

function getPalette(id) {
    const num = typeof id === 'string'
        ? id.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
        : typeof id === 'number' ? id : 0;
    return POST_PALETTES[num % POST_PALETTES.length];
}

const PostCard = ({ $id, title, featuredImage }) => {
    const imageUrl = featuredImage ? databaseService.getFileView(featuredImage) : null;
    const pal = getPalette($id);
    const initials = (title || 'PO').slice(0, 2).toUpperCase();

    // Ticket shape clipping path for side notches
    const ticketShapeStyle = {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 70%, 94% 74%, 100% 78%, 100% 100%, 0% 100%, 0% 78%, 6% 74%, 0% 70%)',
    };

    return (
        <div
            style={{
                margin: '0.75rem',
                backgroundColor: 'var(--color-cream-dark)',
                border: '2px solid var(--color-cream-border)',
                fontFamily: 'var(--font-main)',
                transition: 'transform 0.25s, box-shadow 0.25s',
                position: 'relative',
                ...ticketShapeStyle,
            }}
            onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '4px 4px 0 var(--color-terracotta)';
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = 'none';
            }}
        >
            <Link to={`/post/${$id}`} style={{ textDecoration: 'none', display: 'block' }}>

                {/* Top Ticket Stub Header */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.5rem 0.875rem',
                    backgroundColor: 'rgba(0, 0, 0, 0.15)',
                    fontSize: '0.6rem',
                    fontWeight: '800',
                    letterSpacing: '0.18em',
                    color: 'var(--color-charcoal)',
                    textTransform: 'uppercase',
                    borderBottom: '1px solid var(--color-cream-border)'
                }}>
                    <span>ADM: ONE</span>
                    <span>TKT #{($id || '00').slice(-4).toUpperCase()}</span>
                </div>

                {/* Illustration / Image */}
                <div style={{ width: '100%', height: 'clamp(200px, 22vw, 280px)', position: 'relative', overflow: 'hidden' }}>
                    {/* Flat geometric illustration background */}
                    <svg width="100%" height="100%" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', inset: 0 }}>
                        <rect width="320" height="200" fill={pal.bg} />
                        <circle cx="260" cy="40" r="60" fill={pal.shape} opacity="0.2" />
                        <circle cx="40" cy="160" r="60" fill={pal.accent} opacity="0.15" />
                        {/* Clapperboard top stripe */}
                        <rect x="0" y="0" width="320" height="18" fill={pal.shape} opacity="0.6" />
                        <polygon points="0,0 16,0 0,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="20,0 36,0 20,18 4,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="40,0 56,0 40,18 24,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="60,0 76,0 60,18 44,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="80,0 96,0 80,18 64,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="100,0 116,0 100,18 84,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="120,0 136,0 120,18 104,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="140,0 156,0 140,18 124,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="160,0 176,0 160,18 144,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="180,0 196,0 180,18 164,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="200,0 216,0 200,18 184,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="220,0 236,0 220,18 204,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="240,0 256,0 240,18 224,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="260,0 276,0 260,18 244,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="280,0 296,0 280,18 264,18" fill={pal.bg} opacity="0.6" />
                        <polygon points="300,0 320,0 320,8 300,18 284,18" fill={pal.bg} opacity="0.6" />
                        {/* Initials */}
                        <text x="160" y="116" textAnchor="middle" dominantBaseline="middle"
                            fontSize="36" fontWeight="900" fontFamily="'Archivo Narrow',Arial,sans-serif"
                            fill={pal.accent} opacity="0.6" letterSpacing="3">{initials}</text>
                    </svg>

                    {/* User image overlay */}
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={title}
                            style={{
                                position: 'absolute', inset: 0, width: '100%', height: '100%',
                                objectFit: 'cover', zIndex: 1,
                            }}
                            onError={(e) => console.error("Image failed to load:", imageUrl, e)}
                        />
                    ) : null}
                </div>

                {/* Perforated Dashed Tear Line */}
                <div style={{
                    margin: '0.25rem 0.75rem',
                    borderTop: '2px dashed var(--color-cream-border)',
                    opacity: 0.6
                }} />

                {/* Title / Bottom Ticket Body */}
                <div style={{ padding: '0.625rem 1rem 0.875rem 1rem' }}>
                    <h2 style={{
                        fontFamily: 'var(--font-main)',
                        fontWeight: 800,
                        fontSize: '1rem',
                        color: 'var(--color-charcoal)',
                        textAlign: 'center',
                        margin: 0,
                        letterSpacing: '0.02em',
                        textTransform: 'uppercase',
                    }}>
                        {title}
                    </h2>
                </div>

            </Link>
        </div>
    )
}

export default PostCard