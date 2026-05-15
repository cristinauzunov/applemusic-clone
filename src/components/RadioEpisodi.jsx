import { useState, useEffect } from 'react'

const EPISODI = [
  { id: 1, title: 'Prólogo con Abuelo', image: '/images/2a.png' },
  { id: 2, title: 'The Wanderer', image: '/images/2b.png' },
  { id: 3, title: 'Michael Bublé & Carly Pearce', image: '/images/2c.png' },
  { id: 4, title: 'Stephan Moccio: The Zane Lowe Interview', image: '/images/2d.png' },
  { id: 5, title: 'Chart Spotlight: Julia Michaels', image: '/images/2e.png' },
]

const RadioEpisodi = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>
        Nuovi episodi radio
        <i className="bi bi-chevron-right" style={{ fontSize: 14, color: 'var(--text-muted)', marginLeft: 6 }} />
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? 'repeat(3, 1fr)' : 'repeat(5, 1fr)',
        gap: 14,
      }}>
        {EPISODI.map((ep) => (
          <div key={ep.id} style={{ cursor: 'pointer' }}>
            <div style={{ aspectRatio: '1', borderRadius: 8, overflow: 'hidden', marginBottom: 8 }}>
              <img
                src={ep.image}
                alt={ep.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>
              {ep.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RadioEpisodi