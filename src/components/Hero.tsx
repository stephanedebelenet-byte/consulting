import { Link } from 'react-router-dom'
import { useLocale } from '../i18n/locale'

const LINES = [
  { text: 'Transformez', italic: false },
  { text: 'votre Supply', italic: false },
  { text: 'Chain en', italic: false },
  { text: 'avantage compétitif.', italic: true },
]

const LINES_EN = [
  { text: 'Transform', italic: false },
  { text: 'your Supply', italic: false },
  { text: 'Chain into a', italic: false },
  { text: 'competitive edge.', italic: true },
]

const STATS = [
  { value: '110+', label: 'Missions réalisées' },
  { value: '20+', label: "Ans d'expérience" },
  { value: '~5', label: 'Consultants experts' },
]

const STATS_EN = [
  { value: '110+', label: 'Missions completed' },
  { value: '20+', label: 'Years of experience' },
  { value: '~5', label: 'Expert consultants' },
]

const NODES = [
  { id: 'europe', x: 5, y: 4, r: 0.5 },
  { id: 'asie', x: 88, y: 7, r: 0.5 },
  { id: 'africa', x: 40, y: 76, r: 0.5 },
  { id: 'tanger', x: 16, y: 11, r: 1.1 },
  { id: 'rabat', x: 19, y: 27, r: 0.8 },
  { id: 'casa', x: 18, y: 38, r: 1.6 },
  { id: 'fes', x: 43, y: 20, r: 1.0 },
  { id: 'oujda', x: 70, y: 16, r: 0.8 },
  { id: 'marrakech', x: 27, y: 52, r: 0.9 },
  { id: 'agadir', x: 13, y: 63, r: 0.8 },
]
const EDGES: [string, string][] = [
  ['europe', 'tanger'], ['tanger', 'rabat'], ['rabat', 'casa'],
  ['casa', 'fes'], ['fes', 'oujda'], ['oujda', 'asie'],
  ['casa', 'marrakech'], ['marrakech', 'agadir'],
  ['tanger', 'fes'], ['casa', 'africa'], ['agadir', 'africa'],
]
function getNode(id: string) { return NODES.find((n) => n.id === id)! }

function NetworkSVG() {
  return (
    <svg
      viewBox="0 0 100 80"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      {EDGES.map(([aId, bId]) => {
        const a = getNode(aId); const b = getNode(bId)
        return <line key={`base-${aId}-${bId}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgba(27,53,84,0.16)" strokeWidth="0.25" />
      })}
      {EDGES.map(([aId, bId], idx) => {
        const a = getNode(aId); const b = getNode(bId)
        return (
          <path
            key={`flow-${aId}-${bId}`}
            data-flow={idx}
            data-edge={idx}
            d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`}
            stroke="rgba(47,111,181,0.85)"
            strokeWidth="0.4"
            fill="none"
          />
        )
      })}
      {NODES.map((node) => (
        <g key={node.id} data-node={node.id}>
          <circle cx={node.x} cy={node.y} r={node.r} fill="rgba(27,53,84,0.85)" />
          <circle data-pulse={node.id} data-base-r={node.r} cx={node.x} cy={node.y} r={node.r} fill="none" stroke="rgba(47,111,181,0.55)" strokeWidth="0.25" />
        </g>
      ))}
    </svg>
  )
}

export default function Hero() {
  const { locale, tr, href } = useLocale()
  const lines = locale === 'en' ? LINES_EN : LINES
  const stats = locale === 'en' ? STATS_EN : STATS

  return (
    <section
      id="hero"
      style={{
        minHeight: '100svh',
        background: 'linear-gradient(180deg, #ffffff 0%, #ffffff 70%, var(--dark-2) 100%)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
        paddingTop: 88,
        paddingBottom: 120,
      }}
    >
      {/* ── Network map background ── */}
      <div data-hero-bg style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <NetworkSVG />

        {/* Legibility scrim — fades the map out under the headline, in on the right */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.9) 32%, rgba(255,255,255,0.35) 62%, rgba(255,255,255,0.05) 100%)',
        }} />

        {/* Bottom fade into the stats bar */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, transparent 65%, #ffffff 100%)',
        }} />
      </div>

      {/* ── Side label ── */}
      <div className="hero-side-label" style={{
        position: 'absolute',
        top: '50%',
        right: '3rem',
        transform: 'translateY(-50%)',
        zIndex: 3,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
      }}>
        <div style={{
          writingMode: 'vertical-rl',
          fontFamily: 'DM Mono, monospace',
          fontSize: '0.82rem',
          letterSpacing: '0.05em',
          color: 'var(--mid)',
          textTransform: 'uppercase',
        }}>
          {tr('Logistique · Maroc', 'Logistics · Morocco')}
        </div>
        <div style={{ width: 1, height: 40, background: 'var(--border)' }} />
      </div>

      {/* ── Main content ── */}
      <div style={{
        position: 'relative', zIndex: 2,
        maxWidth: 1300, margin: '0 auto',
        padding: '0 var(--sp-x)', width: '100%',
      }}>
        {/* Eyebrow */}
        <div
          style={{
            fontFamily: 'DM Mono, monospace',
            fontSize: '0.82rem',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            color: 'var(--mid)',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <span style={{ display: 'block', width: 32, height: 1, background: 'var(--blue-bright)' }} />
          {tr('Cabinet indépendant · Supply Chain · Casablanca, Maroc', 'Independent Firm · Supply Chain · Casablanca, Morocco')}
        </div>

        {/* ── Headline — 4 lines mask-reveal ── */}
        <h1 style={{ margin: 0, marginBottom: '2rem' }}>
          {lines.map((line, i) => (
            <div
              key={i}
              style={{
                overflow: 'hidden',
                fontSize: 'clamp(2.4rem, min(8vw, 11svh), 6.5rem)',
                lineHeight: 1,
                // Place pour les jambages (p, y, g) que le masque coupait,
                // compensée par la marge pour garder l'interligne.
                paddingBottom: '0.2em',
                marginBottom: '-0.12em',
              }}
            >
              <div
                style={{
                  display: 'block',
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: line.italic ? 400 : 900,
                  fontStyle: line.italic ? 'italic' : 'normal',
                  letterSpacing: '-0.03em',
                  overflowWrap: 'break-word',
                  color: line.italic ? 'var(--blue-bright)' : 'var(--navy)',
                }}
              >
                {line.text}
              </div>
            </div>
          ))}
        </h1>

        {/* ── Description + CTAs ── */}
        <div className="hero-cta-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: '4rem',
          alignItems: 'end',
        }}>
          <p
            style={{
              fontSize: 'clamp(0.95rem, 1.2vw, 1.05rem)',
              fontWeight: 400,
              color: 'var(--dark-muted)',
              maxWidth: 460,
              lineHeight: 1.85,
              letterSpacing: '0.01em',
              margin: 0,
            }}
          >
            {tr(
              <>Cabinet indépendant de conseil et d&apos;AMOA en Supply Chain, dédié aux PME et ETI marocaines.
              Notre seule allégeance est à votre business case.</>,
              <>An independent Supply Chain consulting and advisory firm, dedicated to Moroccan SMEs and mid-caps.
              Our only allegiance is to your business case.</>
            )}
          </p>

          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
          >
            <Link to={href('/contact')} className="btn-primary" style={{ whiteSpace: 'normal', textAlign: 'center', maxWidth: '100%' }}>
              {tr('Réserver un échange gratuit →', 'Book a free call →')}
            </Link>
            <Link to={href('/formation')} className="btn-ghost" style={{ whiteSpace: 'normal', textAlign: 'center', maxWidth: '100%' }}>
              {tr('Voir les formations 2027', 'See 2027 training dates')}
            </Link>
          </div>
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div
        style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))`,
          background: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(24px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(24px) saturate(1.4)',
          borderTop: '1px solid var(--border)',
        }}
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            style={{
              padding: '1.2rem clamp(0.6rem, 2vw, 1.8rem)',
              borderRight: i < stats.length - 1 ? '1px solid var(--border)' : 'none',
            }}
          >
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
