import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface PageHeroProps {
  num: string
  title: string
  titleItalic?: string
  subtitle?: string
  tag?: string
  bg?: string
  textColor?: string
  breadcrumb?: { label: string; to: string }
  /** Boutons sous le sous-titre : le premier est l'action principale. */
  actions?: { label: string; to: string }[]
  /** Couche décorative (ex. <HeroCarousel />) affichée derrière le contenu.
   *  Quand elle est fournie, `bg` n'est plus appliqué en fond de section —
   *  c'est la couche elle-même qui gère le fondu vers une couleur unie
   *  (voir HeroCarousel, qui se fond en blanc en bas). */
  backgroundLayer?: ReactNode
}

export default function PageHero({
  num,
  title,
  titleItalic,
  subtitle,
  tag = 'NEXTINOTECH',
  bg = 'var(--navy)',
  textColor,
  breadcrumb,
  actions,
  backgroundLayer,
}: PageHeroProps) {
  const isLight = bg === 'var(--paper)'
  const accent = isLight ? 'var(--blue-bright)' : '#7fb3e6'
  const resolvedTextColor = textColor ?? (isLight ? 'var(--ink)' : '#f0ede8')

  return (
    <section
      style={{
        background: backgroundLayer ? 'transparent' : bg,
        paddingTop: 'calc(88px + var(--sp-y-sm))',
        paddingBottom: 'var(--sp-y-sm)',
        paddingLeft: 'var(--sp-x)',
        paddingRight: 'var(--sp-x)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {backgroundLayer}
      {/* Large faded number */}
      <div
        style={{
          position: 'absolute',
          right: '3rem',
          top: '50%',
          transform: 'translateY(-50%)',
          fontFamily: 'Manrope, sans-serif',
          fontSize: 'clamp(10rem, 25vw, 28rem)',
          fontWeight: 900,
          lineHeight: 1,
          color: bg === 'var(--paper)' ? 'rgba(27,53,84,0.04)' : 'rgba(255,255,255,0.03)',
          userSelect: 'none',
          pointerEvents: 'none',
          letterSpacing: '-0.05em',
        }}
      >
        {num}
      </div>

      <div className="section-inner" style={{ position: 'relative', zIndex: 2 }}>
        {/* Breadcrumb */}
        {breadcrumb && (
          <div
            style={{ marginBottom: '1.5rem' }}
          >
            <Link
              to={breadcrumb.to}
              style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '0.82rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: 'var(--blue-bright)',
                textDecoration: 'none',
              }}
            >
              ← {breadcrumb.label}
            </Link>
          </div>
        )}

        {/* Tag */}
        <div
          style={{
            fontFamily: 'DM Mono, monospace',
            fontSize: '0.82rem',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            color: accent,
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <span style={{ display: 'block', width: 24, height: 1, background: accent, opacity: 0.5 }} />
          {tag}
        </div>

        <h1
          style={{
            margin: 0,
            marginBottom: subtitle ? '1.75rem' : 0,
            fontFamily: 'Manrope, sans-serif',
            fontSize: 'clamp(2.2rem, 5vw, 4.75rem)',
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            color: resolvedTextColor,
            overflowWrap: 'break-word',
            maxWidth: 1000,
          }}
        >
          {title}
          {titleItalic && <>{' '}<span style={{ fontWeight: 400, fontStyle: 'italic', color: accent, whiteSpace: titleItalic.length < 16 ? 'nowrap' : 'normal' }}>{titleItalic}</span></>}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p
            style={{
              fontFamily: 'Jost, sans-serif',
              fontSize: 'clamp(1rem, 1.3vw, 1.15rem)',
              color: bg === 'var(--paper)' ? 'var(--mid)' : 'rgba(235,232,225,0.85)',
              lineHeight: 1.8,
              fontWeight: 400,
              maxWidth: 560,
              margin: 0,
            }}
          >
            {subtitle}
          </p>
        )}

        {actions && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '2rem' }}>
            {actions.map((a, i) => (
              <Link
                key={a.to}
                to={a.to}
                className={i === 0 ? 'btn-primary' : 'btn-ghost'}
                style={{ whiteSpace: 'normal', ...(i > 0 && !isLight ? { color: '#f0ede8', borderColor: 'rgba(255,255,255,0.45)', background: 'transparent' } : {}) }}
              >
                {a.label}
              </Link>
            ))}
          </div>
        )}

        {/* Separator line */}
        <div
          style={{
            height: 1,
            background: bg === 'var(--paper)'
              ? 'rgba(27,53,84,0.1)'
              : 'rgba(255,255,255,0.07)',
            marginTop: '3rem',
            transformOrigin: 'left',
          }}
        />
      </div>
    </section>
  )
}
