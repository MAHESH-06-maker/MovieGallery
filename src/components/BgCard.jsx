import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

// Stagger sequence container
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
}

// Fade up item variant
const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.215, 0.61, 0.355, 1] },
    },
}

// Continuous floating helper
const float = (duration = 6, yOffset = 12, delay = 0) => ({
    animate: {
        y: [0, -yOffset, 0],
        transition: {
            duration,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
            delay,
        },
    },
})

const BgCard = () => {
    return (
        <div
            style={{
                backgroundColor: 'var(--color-cream)',
                fontFamily: 'var(--font-main)',
                minHeight: '100%',
                position: 'relative',
                overflow: 'hidden',
                flex: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
            className="w-full h-full"
        >
            {/* ── Grain overlay ── */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    zIndex: 1,
                    backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E\")",
                    backgroundSize: '200px 200px',
                    opacity: 0.8,
                }}
            />

            {/* ── Geometric Animated BG shapes ── */}
            {/* Large terracotta circle (top-right) */}
            <motion.div
                {...float(7, 15, 0)}
                style={{
                    position: 'absolute',
                    top: -80,
                    right: -80,
                    width: 320,
                    height: 320,
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-terracotta)',
                    opacity: 0.09,
                    zIndex: 0,
                }}
            />

            {/* Mustard square (bottom-left) */}
            <motion.div
                {...float(8, 18, 1)}
                style={{
                    position: 'absolute',
                    bottom: -60,
                    left: -60,
                    width: 240,
                    height: 240,
                    backgroundColor: 'var(--color-mustard)',
                    opacity: 0.09,
                    zIndex: 0,
                }}
            />

            {/* Sage rectangle (mid-left) */}
            <motion.div
                {...float(5, 10, 0.5)}
                style={{
                    position: 'absolute',
                    top: '40%',
                    left: 40,
                    width: 8,
                    height: 120,
                    backgroundColor: 'var(--color-sage)',
                    opacity: 0.35,
                    zIndex: 0,
                }}
            />

            {/* Charcoal stripe (mid-right) */}
            <motion.div
                {...float(6, 12, 1.5)}
                style={{
                    position: 'absolute',
                    top: '55%',
                    right: 60,
                    width: 8,
                    height: 80,
                    backgroundColor: 'var(--color-charcoal)',
                    opacity: 0.12,
                    zIndex: 0,
                }}
            />

            {/* Small terracotta square (top-left) */}
            <motion.div
                animate={{
                    y: [0, -10, 0],
                    rotate: [0, 90, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                style={{
                    position: 'absolute',
                    top: 80,
                    left: 80,
                    width: 24,
                    height: 24,
                    backgroundColor: 'var(--color-terracotta)',
                    opacity: 0.3,
                    zIndex: 0,
                }}
            />

            {/* Mustard circle small (bottom-right) */}
            <motion.div
                animate={{
                    scale: [1, 1.25, 1],
                    y: [0, -12, 0],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                style={{
                    position: 'absolute',
                    bottom: 100,
                    right: 120,
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-mustard)',
                    opacity: 0.5,
                    zIndex: 0,
                }}
            />

            {/* ── Main composition (Staggered Load) ── */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{
                    position: 'relative',
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    padding: '2rem',
                    maxWidth: 800,
                    width: '100%',
                }}
            >
                {/* ── Flat illustration: Popcorn + Film Reel + Clapperboard ── */}
                <motion.div
                    variants={fadeInUp}
                    style={{
                        display: 'flex',
                        alignItems: 'flex-end',
                        gap: '2rem',
                        marginBottom: '2.5rem',
                        justifyContent: 'center',
                    }}
                >
                    {/* Popcorn SVG */}
                    <motion.svg
                        whileHover={{ scale: 1.12, rotate: -4 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        width="72"
                        height="90"
                        viewBox="0 0 72 90"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ cursor: 'pointer' }}
                    >
                        <polygon points="12,38 60,38 52,85 20,85" fill="#d95030" />
                        <polygon points="12,38 60,38 57,50 15,50" fill="#b83d22" />
                        <line x1="24" y1="38" x2="21" y2="85" stroke="#fcf9f8" strokeWidth="2.5" opacity="0.35" />
                        <line x1="36" y1="38" x2="36" y2="85" stroke="#fcf9f8" strokeWidth="2.5" opacity="0.35" />
                        <line x1="48" y1="38" x2="51" y2="85" stroke="#fcf9f8" strokeWidth="2.5" opacity="0.35" />
                        <circle cx="22" cy="30" r="10" fill="#fcf9f8" />
                        <circle cx="36" cy="24" r="13" fill="#fcf9f8" />
                        <circle cx="50" cy="30" r="10" fill="#fcf9f8" />
                        <circle cx="14" cy="36" r="8" fill="#e8a825" />
                        <circle cx="58" cy="36" r="8" fill="#e8a825" />
                        <circle cx="30" cy="26" r="7" fill="#fcf9f8" />
                        <circle cx="44" cy="26" r="7" fill="#fcf9f8" />
                        <circle cx="22" cy="30" r="3" fill="#e8a825" opacity="0.6" />
                        <circle cx="36" cy="24" r="4" fill="#d95030" opacity="0.25" />
                        <circle cx="50" cy="30" r="3" fill="#e8a825" opacity="0.6" />
                    </motion.svg>

                    {/* Film Reel SVG (Rotates continuously like playing film) */}
                    <motion.svg
                        animate={{ rotate: 360 }}
                        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                        whileHover={{ scale: 1.12 }}
                        width="80"
                        height="80"
                        viewBox="0 0 80 80"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ marginBottom: 8, cursor: 'pointer' }}
                    >
                        <circle cx="40" cy="40" r="38" fill="#2c2a27" />
                        <circle cx="40" cy="40" r="38" fill="none" stroke="#e8a825" strokeWidth="3" />
                        <circle cx="40" cy="40" r="14" fill="#fcf9f8" />
                        <circle cx="40" cy="40" r="6" fill="#d95030" />
                        <circle cx="40" cy="16" r="6" fill="#e8a825" />
                        <circle cx="40" cy="64" r="6" fill="#e8a825" />
                        <circle cx="16" cy="40" r="6" fill="#e8a825" />
                        <circle cx="64" cy="40" r="6" fill="#e8a825" />
                        <circle cx="21" cy="21" r="5" fill="#6b8f71" />
                        <circle cx="59" cy="21" r="5" fill="#6b8f71" />
                        <circle cx="21" cy="59" r="5" fill="#6b8f71" />
                        <circle cx="59" cy="59" r="5" fill="#6b8f71" />
                        <rect x="37" y="4" width="6" height="10" rx="2" fill="#2c2a27" />
                        <rect x="37" y="66" width="6" height="10" rx="2" fill="#2c2a27" />
                        <rect x="4" y="37" width="10" height="6" rx="2" fill="#2c2a27" />
                        <rect x="66" y="37" width="10" height="6" rx="2" fill="#2c2a27" />
                    </motion.svg>

                    {/* Clapperboard SVG */}
                    <motion.svg
                        whileHover={{ scale: 1.12, rotate: 4 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        width="72"
                        height="80"
                        viewBox="0 0 72 80"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ cursor: 'pointer' }}
                    >
                        <rect x="0" y="18" width="72" height="62" rx="3" fill="#fcf9f8" />
                        <rect x="0" y="18" width="72" height="62" rx="3" stroke="#2c2a27" strokeWidth="2" />
                        <line x1="8" y1="42" x2="64" y2="42" stroke="#d9d2cc" strokeWidth="1.5" />
                        <line x1="8" y1="54" x2="64" y2="54" stroke="#d9d2cc" strokeWidth="1.5" />
                        <line x1="8" y1="66" x2="64" y2="66" stroke="#d9d2cc" strokeWidth="1.5" />
                        <rect x="0" y="0" width="72" height="18" rx="3" fill="#2c2a27" />
                        <polygon points="0,18 14,0 23,0 9,18" fill="#d95030" />
                        <polygon points="18,18 32,0 41,0 27,18" fill="#d95030" />
                        <polygon points="36,18 50,0 59,0 45,18" fill="#d95030" />
                        <polygon points="54,18 68,0 72,0 72,7 63,18" fill="#d95030" />
                    </motion.svg>
                </motion.div>

                {/* ── Title ── */}
                <motion.div variants={fadeInUp} style={{ marginBottom: '1.5rem' }}>
                    <h1
                        style={{
                            fontFamily: 'var(--font-main)',
                            fontWeight: 800,
                            fontSize: 'clamp(3.5rem, 10vw, 7rem)',
                            lineHeight: 0.9,
                            letterSpacing: '-0.02em',
                            color: 'var(--color-charcoal)',
                            margin: 0,
                            textTransform: 'uppercase',
                        }}
                    >
                        MOVIE
                    </h1>
                    <h1
                        style={{
                            fontFamily: 'var(--font-main)',
                            fontWeight: 800,
                            fontSize: 'clamp(3.5rem, 10vw, 7rem)',
                            lineHeight: 0.9,
                            letterSpacing: '-0.02em',
                            color: 'var(--color-terracotta)',
                            margin: 0,
                            textTransform: 'uppercase',
                        }}
                    >
                        GALLERY
                    </h1>
                </motion.div>

                {/* ── Divider ── */}
                <motion.div
                    variants={fadeInUp}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        width: '100%',
                        maxWidth: 400,
                        marginBottom: '2rem',
                    }}
                >
                    <div style={{ flex: 1, height: 2, backgroundColor: 'var(--color-cream-border)' }} />
                    <div style={{ width: 10, height: 10, backgroundColor: 'var(--color-terracotta)', borderRadius: '50%' }} />
                    <div style={{ width: 6, height: 6, backgroundColor: 'var(--color-mustard)', borderRadius: '50%' }} />
                    <div style={{ width: 10, height: 10, backgroundColor: 'var(--color-terracotta)', borderRadius: '50%' }} />
                    <div style={{ flex: 1, height: 2, backgroundColor: 'var(--color-cream-border)' }} />
                </motion.div>

                {/* ── Buttons ── */}
                <motion.div
                    variants={fadeInUp}
                    style={{
                        display: 'flex',
                        gap: '1.25rem',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                    }}
                >
                    <NavLink to="/gallery">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                            style={{
                                backgroundColor: 'var(--color-terracotta)',
                                color: 'var(--color-cream)',
                                fontFamily: 'var(--font-main)',
                                fontWeight: 800,
                                fontSize: '0.88rem',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                padding: '0.8rem 2rem',
                                border: '2px solid var(--color-terracotta)',
                                cursor: 'pointer',
                                position: 'relative',
                                overflow: 'hidden',
                            }}
                        >
                            Explore Movies
                        </motion.button>
                    </NavLink>

                    <NavLink to="/blogHome">
                        <motion.button
                            whileHover={{
                                backgroundColor: 'var(--color-sage)',
                                color: 'var(--color-cream)',
                                scale: 1.05,
                                y: -2,
                            }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                            style={{
                                backgroundColor: 'transparent',
                                color: 'var(--color-sage)',
                                fontFamily: 'var(--font-main)',
                                fontWeight: 700,
                                fontSize: '0.88rem',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                padding: '0.8rem 2rem',
                                border: '2px solid var(--color-sage)',
                                cursor: 'pointer',
                            }}
                        >
                            Visit Blog Page
                        </motion.button>
                    </NavLink>
                </motion.div>
            </motion.div>
        </div>
    )
}

export default BgCard