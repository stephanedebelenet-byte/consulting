import PageMeta from '../components/PageMeta'
import PageHero from '../components/PageHero'
import OfferGuide from '../components/OfferGuide'
import { BAROMETRE, BAROMETRE_SECTIONS } from '../data/barometre'

function btn(primary: boolean): React.CSSProperties {
  return {
    display: 'inline-flex', alignItems: 'center', padding: '1rem 2rem',
    background: primary ? 'var(--blue-bright)' : 'transparent',
    border: `1px solid ${primary ? 'var(--blue-bright)' : 'var(--border)'}`,
    color: primary ? '#fff' : 'var(--navy)',
    fontFamily: 'Jost, sans-serif', fontSize: '0.95rem', fontWeight: 600, textDecoration: 'none',
  }
}

function Actions() {
  const open = BAROMETRE.formUrl !== ''
  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {open
        ? <a href={BAROMETRE.formUrl} target="_blank" rel="noopener noreferrer" style={btn(true)}>Répondre au questionnaire</a>
        : <a href={BAROMETRE.email} style={btn(true)}>Être prévenu de l&apos;ouverture</a>}
      <a href={BAROMETRE.relais} style={btn(false)}>Relayer l&apos;enquête</a>
    </div>
  )
}

const p: React.CSSProperties = { fontFamily: 'Jost, sans-serif', fontSize: 'clamp(1.05rem, 1.5vw, 1.2rem)', lineHeight: 1.8, color: 'var(--ink)', fontWeight: 300, margin: '0 0 1.75rem' }

export default function BarometrePage() {
  return (
    <>
      <PageMeta title="Baromètre Supply Chain Maroc 2027" description="" canonical="https://nextinotech.com/barometre-supply-chain-maroc" />
      <PageHero
        num="27"
        title="Baromètre Supply Chain"
        titleItalic="Maroc 2027."
        subtitle="Une enquête anonyme pour situer votre logistique par rapport aux autres entreprises du Maroc."
        tag="ENQUÊTE · 20 QUESTIONS · 7 MINUTES"
        bg="var(--paper)"
      />
      <section style={{ background: '#fff', padding: 'var(--sp-y-sm) var(--sp-x)', borderTop: '1px solid var(--border)' }}>
        <div className="section-inner" style={{ maxWidth: 820 }}>
          <p style={p}>
            92 % de commandes livrées à l&apos;heure ou 60 jours de stock : est-ce bien pour une entreprise au Maroc&nbsp;?
            Le Baromètre Supply Chain Maroc 2027 réunit les réponses des responsables logistique, achats et supply chain
            pour donner des repères concrets. Le questionnaire ouvre le 18 janvier 2027 et le rapport sera gratuit.
          </p>
          <Actions />
        </div>
      </section>
      <OfferGuide sections={BAROMETRE_SECTIONS} bg="var(--paper)" />
      <section style={{ background: '#fff', padding: 'var(--sp-y-sm) var(--sp-x)', borderTop: '1px solid var(--border)' }}>
        <div className="section-inner" style={{ maxWidth: 820 }}>
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)', fontWeight: 800, color: 'var(--navy)', margin: '0 0 1rem' }}>Associations, écoles et médias : relayez l&apos;enquête</h2>
          <p style={p}>
            Vous diffusez vous-même le lien : nous ne demandons aucune liste d&apos;adresses. En échange, vous recevez les
            résultats avant leur publication, avec une fiche sur votre secteur si au moins 10 entreprises y répondent.
          </p>
          <Actions />
        </div>
      </section>
    </>
  )
}
