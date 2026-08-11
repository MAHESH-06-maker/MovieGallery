import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo'

function Footer() {
  return (
    <section
      style={{
        backgroundColor: 'var(--color-charcoal)',
        borderTop: '3px solid var(--color-terracotta)',
        fontFamily: 'var(--font-main)',
        position: 'relative',
        overflow: 'hidden',
      }}
      className="py-10"
    >
      {/* Grain overlay */}
      <div
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E\")",
          backgroundSize: '200px 200px', opacity: 0.6, zIndex: 0
        }}
      />

      {/* Geometric decorative accent */}
      <div style={{
        position: 'absolute', bottom: 0, right: 0,
        width: 120, height: 120,
        borderTop: '60px solid transparent',
        borderRight: '120px solid rgba(217,80,48,0.12)',
        zIndex: 0, pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: 80, height: 80,
        borderBottom: '40px solid transparent',
        borderLeft: '80px solid rgba(232,168,37,0.1)',
        zIndex: 0, pointerEvents: 'none'
      }} />

      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className="flex flex-col md:flex-row gap-10 justify-between">

          {/* Brand block */}
          <div className="flex flex-col gap-4 md:max-w-xs">
            <Logo width="100px" />
            <p style={{ fontSize: '0.78rem', color: 'rgba(252,249,248,0.55)', letterSpacing: '0.04em', marginTop: 8 }}>
              © Copyright 2023. All Rights Reserved by DevUI.
            </p>
          </div>

          {/* Company links */}
          <div>
            <h3 style={{
              fontWeight: 800, fontSize: '0.7rem', letterSpacing: '0.14em',
              textTransform: 'uppercase', color: 'var(--color-mustard)', marginBottom: '1.25rem'
            }}>
              Company
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li>
                <Link
                  style={{ fontSize: '0.9rem', fontWeight: 500, color: 'rgba(252,249,248,0.75)', textDecoration: 'none', transition: 'color 0.2s', letterSpacing: '0.02em' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--color-terracotta)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(252,249,248,0.75)'}
                  to="/"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  style={{ fontSize: '0.9rem', fontWeight: 500, color: 'rgba(252,249,248,0.75)', textDecoration: 'none', transition: 'color 0.2s', letterSpacing: '0.02em' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--color-terracotta)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(252,249,248,0.75)'}
                  to="/"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Geometric film reel decoration */}
          <div className="hidden md:flex items-center justify-center" style={{ opacity: 0.15 }}>
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="36" stroke="#fcf9f8" strokeWidth="3" />
              <circle cx="40" cy="40" r="12" stroke="#fcf9f8" strokeWidth="3" />
              <circle cx="40" cy="40" r="4" fill="#fcf9f8" />
              <rect x="38" y="4" width="4" height="20" fill="#fcf9f8" />
              <rect x="38" y="56" width="4" height="20" fill="#fcf9f8" />
              <rect x="4" y="38" width="20" height="4" fill="#fcf9f8" />
              <rect x="56" y="38" width="20" height="4" fill="#fcf9f8" />
            </svg>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Footer