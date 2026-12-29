import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { GuideSection } from '../data/offerGuides'

const text: React.CSSProperties = { fontFamily: 'Jost, sans-serif', fontSize: '1rem', lineHeight: 1.8, color: 'var(--ink)', fontWeight: 300, margin: 0 }
const cell: React.CSSProperties = { fontFamily: 'Jost, sans-serif', fontSize: '0.92rem', lineHeight: 1.55, color: 'var(--ink)', textAlign: 'left', verticalAlign: 'top', padding: '0.85rem 1rem', borderBottom: '1px solid var(--border)' }
const link: React.CSSProperties = { color: 'var(--blue-bright)', textDecoration: 'underline', textUnderlineOffset: '3px' }

/** Transforme les liens [texte](/chemin) d'une chaîne en liens cliquables. */
function rich(s: string): ReactNode[] {
  // Espace insécable dans les montants : « 350 000 » ne se coupe pas en fin de ligne.
  return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
    if (!m) return part
    return m[2].startsWith('/')
      ? <Link key={i} to={m[2]} style={link}>{m[1]}</Link>
      : <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" style={link}>{m[1]}</a>
  })
}

export default function OfferGuide({ sections, maxWidth = 820, bg = '#fff' }: { sections: GuideSection[]; maxWidth?: number; bg?: string }) {
  return (
    <section style={{ background: bg, padding: 'var(--sp-y) var(--sp-x)', borderTop: '1px solid var(--border)' }}>
      <div className="section-inner" style={{ maxWidth, display: 'grid', gap: '3.5rem', gridTemplateColumns: 'minmax(0, 1fr)' }}>
        {sections.map((s) => (
          <div key={s.h2}>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.02em', color: 'var(--navy)', margin: '0 0 1.1rem' }}>{s.h2}</h2>
            {s.intro && <p style={text}>{rich(s.intro)}</p>}
            {s.table && (
              <div tabIndex={0} role="region" aria-label={s.h2} style={{ overflowX: 'auto', margin: '1.5rem 0', border: '1px solid var(--border)', background: '#fff' }}>
                <table style={{ width: '100%', minWidth: 560, borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>{s.table.head.map((h) => <th key={h} scope="col" style={{ ...cell, fontWeight: 700, color: 'var(--navy)', background: 'var(--cream, #f3f0e9)' }}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r) => (
                      <tr key={r[0]}>{r.map((c, i) => <td key={i} style={{ ...cell, fontWeight: i === 0 ? 500 : 300 }}>{rich(c)}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.list && (
              <ul style={{ ...text, margin: '1rem 0', paddingLeft: '1.2rem' }}>
                {s.list.map((x) => <li key={x} style={{ marginBottom: '0.5rem' }}>{rich(x)}</li>)}
              </ul>
            )}
            {s.outro && <p style={{ ...text, marginTop: '1rem' }}>{rich(s.outro)}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
