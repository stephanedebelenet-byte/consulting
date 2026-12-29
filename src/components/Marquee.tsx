import { useLocale } from '../i18n/locale'

const ROW1 = [
  'Renault-Nissan',
  "L'Oréal Maroc",
  'Nestlé Maroc',
  'P&G Maroc',
  'HP',
  'DHL Supply Chain',
  'Huawei',
  'Johnson & Johnson',
  'Centrale Laitière',
  'Cosumar',
  'Nexans',
  'Diana Holding',
  'Acima',
  'Groupe Addoha',
  'Mars',
  'OCP',
  'Marjane',
  'Stellantis',
  'Fondation Mohammed V',
  'GIZ',
  'Sapress',
  'Logiphar',
  'ECU World',
  'Tirso',
  'Nigerian Ports Authority',
]

const ROW2 = [
  'Conseil Indépendant',
  'DDMRP Certifié',
  'PME & ETI Maroc',
  'AMOA Supply Chain',
  'WMS · TMS · APS',
  '20+ Ans Terrain',
  'S&OP · DDMRP · IBP',
  'Casablanca · Tanger · Rabat',
  'European Training Foundation',
  'Task Force Vaccination COVID-19',
  'Formation Grandes Écoles',
]

const ROW2_EN = [
  'Independent Consulting',
  'DDMRP Certified',
  'Moroccan SMEs & Mid-Caps',
  'Supply Chain Advisory',
  'WMS · TMS · APS',
  '20+ Years on the Ground',
  'S&OP · DDMRP · IBP',
  'Casablanca · Tangier · Rabat',
  'European Training Foundation',
  'COVID-19 Vaccination Task Force',
  'Top Business School Training',
]

function MarqueeRow({
  items,
  direction = 1,
  accentEvery = 2,
}: {
  items: string[]
  direction?: 1 | -1
  accentEvery?: number
}) {
  const doubled = [...items, ...items]

  return (
    <div
      style={{
        overflow: 'hidden',
        padding: '0.65rem 0',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div
        className="marquee-track"
        style={{
          animationDirection: direction === 1 ? 'normal' : 'reverse',
          display: 'flex',
          width: 'max-content',
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length || undefined}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              fontFamily: 'DM Mono, monospace',
              fontSize: '0.82rem',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: i % accentEvery === 0 ? 'rgba(227,226,226,0.85)' : 'rgba(227,226,226,0.65)',
              whiteSpace: 'nowrap',
              padding: '0 2rem',
            }}
          >
            {item}
            <span aria-hidden="true" style={{ marginLeft: '2rem', color: 'var(--blue-bright-on-dark)' }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  const { locale } = useLocale()
  return (
    <div
      style={{
        background: 'var(--ink)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        overflow: 'hidden',
      }}
    >
      <MarqueeRow items={ROW1} direction={1} accentEvery={3} />
      <MarqueeRow items={locale === 'en' ? ROW2_EN : ROW2} direction={-1} accentEvery={4} />
    </div>
  )
}
