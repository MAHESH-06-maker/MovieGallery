import React from 'react'

const LoadingCard = () => {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: 350,
        backgroundColor: 'var(--color-cream-dark)',
        border: '2px solid var(--color-cream-border)',
        overflow: 'hidden',
        fontFamily: 'var(--font-main)',
      }}
      className="mm-pulse"
    >
      {/* Placeholder poster */}
      <div style={{ aspectRatio: '210 / 295', backgroundColor: 'var(--color-cream-border)', position: 'relative', overflow: 'hidden' }}>
        {/* Geometric shapes as skeleton */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 72, height: 72, borderRadius: '50%', border: '4px solid rgba(140,134,128,0.2)' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 28, height: 28, borderRadius: '50%', backgroundColor: 'rgba(140,134,128,0.2)' }} />
        {/* Clapperboard stripe */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 22, backgroundColor: 'rgba(140,134,128,0.2)' }} />
      </div>

      {/* Info row */}
      <div style={{ padding: '0.875rem 1rem', borderTop: '2px solid var(--color-cream-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ flex: 1 }}>
          <div style={{ height: 14, width: '70%', backgroundColor: 'var(--color-cream-border)', marginBottom: 6, borderRadius: 1 }} />
          <div style={{ height: 11, width: '35%', backgroundColor: 'var(--color-cream-border)', borderRadius: 1 }} />
        </div>
        <div style={{ width: 20, height: 20, borderRadius: '50%', backgroundColor: 'var(--color-cream-border)', flexShrink: 0 }} />
      </div>
    </div>
  )
}

export default LoadingCard