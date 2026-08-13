import React from 'react'

/**
 * MobileHeroBackground
 *
 * A purely CSS-driven animated "aurora / glowing orbs" background
 * designed for the Home hero on small screens where the 240-frame
 * canvas scroll animation would look poor and waste bandwidth.
 *
 * Colour palette follows the Modernist Matinee design system:
 *   terracotta  #d95030 / #b83d22
 *   mustard     #e8a825
 *   sage        #6b8f71
 *   charcoal    #2c2a27  (used as base dark)
 */
const MobileHeroBackground = () => {
  return (
    <>
      {/* ── Keyframe definitions ─────────────────────────────────── */}
      <style>{`
        @keyframes mhb-orb1 {
          0%   { transform: translate(0%,   0%)   scale(1);    opacity: 0.55; }
          20%  { transform: translate(12%,  22%)  scale(1.18); opacity: 0.72; }
          45%  { transform: translate(-8%,  38%)  scale(0.88); opacity: 0.48; }
          70%  { transform: translate(22%, -8%)   scale(1.22); opacity: 0.68; }
          100% { transform: translate(0%,   0%)   scale(1);    opacity: 0.55; }
        }
        @keyframes mhb-orb2 {
          0%   { transform: translate(0%,    0%)   scale(1);    opacity: 0.42; }
          30%  { transform: translate(-18%,  18%)  scale(1.32); opacity: 0.62; }
          65%  { transform: translate(12%,  -28%)  scale(0.82); opacity: 0.38; }
          100% { transform: translate(0%,    0%)   scale(1);    opacity: 0.42; }
        }
        @keyframes mhb-orb3 {
          0%   { transform: translate(0%,    0%)   scale(1.1);  opacity: 0.32; }
          35%  { transform: translate(28%, -18%)   scale(0.78); opacity: 0.58; }
          75%  { transform: translate(-12%,  22%)  scale(1.28); opacity: 0.38; }
          100% { transform: translate(0%,    0%)   scale(1.1);  opacity: 0.32; }
        }
        @keyframes mhb-orb4 {
          0%   { transform: translate(0%,    0%)   scale(0.88); opacity: 0.28; }
          50%  { transform: translate(-28%, -22%)  scale(1.45); opacity: 0.52; }
          100% { transform: translate(0%,    0%)   scale(0.88); opacity: 0.28; }
        }
        @keyframes mhb-orb5 {
          0%   { transform: translate(0%,    0%)   scale(1);    opacity: 0.35; }
          40%  { transform: translate(18%,  30%)   scale(1.25); opacity: 0.55; }
          80%  { transform: translate(-22%, -12%)  scale(0.85); opacity: 0.28; }
          100% { transform: translate(0%,    0%)   scale(1);    opacity: 0.35; }
        }
        @keyframes mhb-pulse {
          0%, 100% { opacity: 0.18; }
          50%       { opacity: 0.32; }
        }
        @keyframes mhb-vignette-breathe {
          0%, 100% { opacity: 0.72; }
          50%       { opacity: 0.55; }
        }
      `}</style>

      {/* ── Root container ─────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#0c0b09', /* near-black with warm undertone */
          overflow: 'hidden',
        }}
        aria-hidden="true"
      >

        {/* ── Orb 1 — Terracotta (top-left, slowest) ─────────────── */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          left: '-20%',
          width: '75%',
          height: '75%',
          background: 'radial-gradient(circle at 40% 40%, rgba(217,80,48,0.75) 0%, rgba(184,61,34,0.35) 40%, transparent 70%)',
          filter: 'blur(52px)',
          animation: 'mhb-orb1 9s ease-in-out infinite',
          willChange: 'transform, opacity',
        }} />

        {/* ── Orb 2 — Mustard/Amber (bottom-right) ──────────────── */}
        <div style={{
          position: 'absolute',
          bottom: '-22%',
          right: '-22%',
          width: '80%',
          height: '80%',
          background: 'radial-gradient(circle at 55% 55%, rgba(232,168,37,0.65) 0%, rgba(200,140,20,0.28) 40%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'mhb-orb2 12s ease-in-out infinite',
          willChange: 'transform, opacity',
        }} />

        {/* ── Orb 3 — Sage/Olive green (top-right) ──────────────── */}
        <div style={{
          position: 'absolute',
          top: '0%',
          right: '-15%',
          width: '60%',
          height: '60%',
          background: 'radial-gradient(circle at 50% 50%, rgba(107,143,113,0.55) 0%, rgba(78,107,83,0.22) 45%, transparent 70%)',
          filter: 'blur(48px)',
          animation: 'mhb-orb3 14s ease-in-out infinite',
          willChange: 'transform, opacity',
        }} />

        {/* ── Orb 4 — Deep terracotta accent (center-bottom) ─────── */}
        <div style={{
          position: 'absolute',
          bottom: '5%',
          left: '15%',
          width: '65%',
          height: '55%',
          background: 'radial-gradient(circle at 50% 60%, rgba(184,61,34,0.48) 0%, rgba(217,80,48,0.18) 50%, transparent 70%)',
          filter: 'blur(64px)',
          animation: 'mhb-orb4 10s ease-in-out infinite',
          willChange: 'transform, opacity',
        }} />

        {/* ── Orb 5 — Warm cream/gold accent (centre, subtle) ────── */}
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '25%',
          width: '50%',
          height: '40%',
          background: 'radial-gradient(circle at 50% 50%, rgba(243,235,221,0.18) 0%, rgba(232,168,37,0.12) 40%, transparent 70%)',
          filter: 'blur(44px)',
          animation: 'mhb-orb5 16s ease-in-out infinite',
          willChange: 'transform, opacity',
        }} />

        {/* ── Subtle base glow at centre (always-on, barely visible) */}
        <div style={{
          position: 'absolute',
          inset: '15%',
          background: 'radial-gradient(ellipse at center, rgba(217,80,48,0.08) 0%, transparent 70%)',
          animation: 'mhb-pulse 6s ease-in-out infinite',
        }} />

        {/* ── Film grain texture ──────────────────────────────────── */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '180px 180px',
          pointerEvents: 'none',
          opacity: 0.65,
        }} />

        {/* ── Scanlines (horizontal) ─────────────────────────────── */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.07) 3px, rgba(0,0,0,0.07) 4px)',
          pointerEvents: 'none',
        }} />

        {/* ── Radial vignette (edges are darkest) ────────────────── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at center, transparent 15%, rgba(0,0,0,0.55) 80%, rgba(0,0,0,0.82) 100%)',
            pointerEvents: 'none',
            animation: 'mhb-vignette-breathe 8s ease-in-out infinite',
          }}
        />

        {/* ── Bottom gradient: smooth fade into page ─────────────── */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '40%',
          background: 'linear-gradient(to bottom, transparent, rgba(12,11,9,0.88))',
          pointerEvents: 'none',
        }} />

      </div>
    </>
  )
}

export default MobileHeroBackground
