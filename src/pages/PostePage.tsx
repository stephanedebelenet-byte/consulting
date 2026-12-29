import { Link, Navigate, useParams } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import PageHero from '../components/PageHero'
import { POSTES, getPoste, mailPoste } from '../data/postes'

// Fiche d'un poste (/carriere/<id>). Le JobPosting est écrit dans le <head>
// par routeMeta.ts : une offre par page, comme Google le demande.
const h2: React.CSSProperties = { fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.02em', color: 'var(--navy)', margin: '0 0 1rem' }
const text: React.CSSProperties = { fontFamily: 'Jost, sans-serif', fontSize: '1.05rem', lineHeight: 1.75, color: 'var(--ink)', fontWeight: 300, margin: 0 }

function Liste({ titre, items }: { titre: string; items: string[] }) {
  return (
    <div>
      <h2 style={h2}>{titre}</h2>
      <ul style={{ ...text, paddingLeft: '1.2rem' }}>
        {items.map((x) => <li key={x} style={{ marginBottom: '0.5rem' }}>{x}</li>)}
      </ul>
    </div>
  )
}

export default function PostePage() {
  const { poste: id } = useParams<{ poste: string }>()
  const p = getPoste(id)
  if (!p) return <Navigate to="/carriere" replace />

  return (
    <>
      <PageMeta title={p.metaTitle} description={p.metaDescription} canonical={`https://nextinotech.com/carriere/${p.id}`} />
      <PageHero num="11" title={p.titre} subtitle={p.resume} tag="CARRIÈRE · POSTE OUVERT" bg="var(--paper)" breadcrumb={{ label: 'Tous les postes', to: '/carriere' }} />
      <section style={{ background: '#fff', padding: 'var(--sp-y) var(--sp-x)', borderTop: '1px solid var(--border)' }}>
        <div className="section-inner" style={{ maxWidth: 820, display: 'grid', gap: '3rem', gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <div>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '1.25rem', margin: '0 0 2rem' }}>
              {[['Lieu', 'Casablanca, Technopark'], ['Contrat', 'CDI'], ['Niveau', p.niveau], ['Démarrage', 'Dès que possible']].map(([k, v]) => (
                <div key={k}>
                  <dt style={{ ...text, fontSize: '0.9rem', color: 'var(--mid)' }}>{k}</dt>
                  <dd style={{ ...text, fontWeight: 500, color: 'var(--navy)' }}>{v}</dd>
                </div>
              ))}
            </dl>
            <p style={text}>{p.contexte}</p>
          </div>
          <Liste titre="Vos missions" items={p.missions} />
          <Liste titre="Votre profil" items={p.profil} />
          <Liste titre="Un plus, pas une condition" items={p.plus} />
          <Liste titre="Ce que vous trouverez chez nous" items={p.offre} />
          <div>
            <h2 style={h2}>Comment postuler</h2>
            <p style={{ ...text, marginBottom: '1.5rem' }}>{p.candidature}</p>
            <a href={mailPoste(p)} className="btn-primary" style={{ whiteSpace: 'normal', textAlign: 'center' }}>Postuler par email →</a>
            <p style={{ ...text, fontSize: '0.95rem', marginTop: '1.25rem' }}>
              Adresse : contact@nextinotech.com. Vos informations servent uniquement à étudier votre candidature. <Link to="/confidentialite" style={{ color: 'var(--blue-bright)' }}>Confidentialité</Link>
            </p>
          </div>
          <div>
            <h2 style={h2}>Autres postes ouverts</h2>
            <ul style={{ ...text, paddingLeft: '1.2rem' }}>
              {POSTES.filter((x) => x.id !== p.id).map((x) => (
                <li key={x.id}><Link to={`/carriere/${x.id}`} style={{ color: 'var(--blue-bright)' }}>{x.titre}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
