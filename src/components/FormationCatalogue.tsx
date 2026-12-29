import OfferGuide from './OfferGuide'
import { FORMATION_GUIDE } from '../data/offerGuides'
import { trainingContactLink } from '../utils/trainingContactLink'
import { useRef, useState } from 'react'
import { IS_SERVER } from '../utils/ssr'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import SchemaScript from './SchemaHelper'
import PageMeta from './PageMeta'
import { VILLES } from '../data/villesFormation'
import { PROGRAMMES, FAQ, SESSIONS, programmesSchema, programmeUrl } from '../data/formations'
import { PROGRAMMES_EN, FAQ_EN, SESSIONS_EN } from '../data/formationsEn'
import { useLocale } from '../i18n/locale'

/* ─── Brand constants ─────────────────────────────────────── */
const WA = `https://wa.me/212663449200?text=${encodeURIComponent('Bonjour Nextinotech, je souhaite des informations sur vos formations. Pouvez-vous me recontacter ?')}`
const WA_EN = `https://wa.me/212663449200?text=${encodeURIComponent('Hello Nextinotech, I would like information about your training programs. Could you get back to me?')}`
const EMAIL = 'mailto:contact@nextinotech.com?subject=Catalogue%20Formations%20Nextinotech'

/* ─── Helpers ─────────────────────────────────────────────── */

function Reveal({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  )
}

/* ─── FAQ Item ────────────────────────────────────────────── */
function FAQItem({ item }: { item: { q: string; a: string } }) {
  const [open, setOpen] = useState(IS_SERVER)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '2rem',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '1.75rem 0',
          textAlign: 'left',
        }}
      >
        <span style={{ fontFamily: 'Jost, sans-serif', fontSize: '1.05rem', fontWeight: 600, color: 'var(--navy)' }}>
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ fontSize: '1.4rem', color: 'var(--blue-bright)', flexShrink: 0, lineHeight: 1 }}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ fontSize: '1rem', color: 'var(--dark-muted)', lineHeight: 1.8, fontWeight: 400, paddingBottom: '1.75rem', maxWidth: 760 }}>
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ─── Programme Card ──────────────────────────────────────── */
function ProgramCard({ p }: { p: typeof PROGRAMMES[0] }) {
  const { locale, tr, href } = useLocale()
  const isExternal = p.cta.startsWith('http') || p.cta.startsWith('mailto')
  const direct = p.format === 'inter' || p.format === 'coaching'
  const texte: React.CSSProperties = { fontSize: '1rem', lineHeight: 1.6, color: 'var(--mid)', margin: 0 }
  const bloc = (titre: string, items: string[]) => (
    <div>
      <h4 style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1rem', fontWeight: 700, color: 'var(--navy)', margin: '0 0 0.5rem' }}>{titre}</h4>
      <ul style={{ ...texte, paddingLeft: '1.2rem' }}>{items.map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  )

  return (
    <article className="prog-card" style={p.domaine === 'lean' ? { borderLeftColor: '#2a6b45' } : undefined}>
      <div>
        <h3 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1.2rem, 1.8vw, 1.5rem)', fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.01em', margin: '0 0 0.4rem' }}>
          <Link to={href(programmeUrl(p.id))} style={{ color: 'var(--navy)', textDecoration: 'none' }}>{p.title}</Link>
        </h3>
        <p style={{ ...texte, maxWidth: 620 }}>{p.subtitle}</p>
        <p style={{ ...texte, color: 'var(--navy)', fontWeight: 500, marginTop: '0.5rem' }}>{p.duration} · {p.group} · {p.lieu}</p>
      </div>
      <div className="prog-side">
        <div>
          <strong style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1.35rem', color: 'var(--navy)', whiteSpace: 'nowrap' }}>{p.price}</strong>
          <div style={{ fontSize: '0.95rem', color: 'var(--mid)' }}>{p.unit}</div>
        </div>
        <a
          href={trainingContactLink(p.cta, p.title, locale)}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className={direct ? 'btn-primary' : 'btn-ghost'}
          style={{ padding: '0.75rem 1.5rem', whiteSpace: 'nowrap' }}
        >
          {p.format === 'inter' ? tr('Réserver', 'Book') : p.format === 'coaching' ? tr('Planifier', 'Schedule') : tr('Demander un devis', 'Request a quote')}
        </a>
      </div>
      <details>
        <summary>{tr('Voir le programme', 'See the curriculum')}</summary>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem 2.5rem', padding: '0.75rem 0 1rem' }}>
          {bloc(tr('Programme', 'Curriculum'), p.modules)}
          {bloc(tr('Pour qui', 'Who it’s for'), p.public)}
          {bloc(tr('Inclus', 'Included'), p.inclus)}
        </div>
        <Link to={href(programmeUrl(p.id))} style={{ color: 'var(--blue-bright)' }}>{tr('Fiche complète', 'Full details')}</Link>
      </details>
    </article>
  )
}

/* ─── Main Component ──────────────────────────────────────── */
export default function FormationCatalogue() {
  const [activeTab, setActiveTab] = useState<'all' | 'sc' | 'lean' | 'management' | 'finance' | 'projet' | 'carriere' | 'operationnel'>('all')
  const { locale, tr, href } = useLocale()
  const programmes = locale === 'en' ? PROGRAMMES_EN : PROGRAMMES
  const faq = locale === 'en' ? FAQ_EN : FAQ
  const sessions = locale === 'en' ? SESSIONS_EN : SESSIONS
  const rlSessions = sessions.flatMap((month) => month.sessions).filter((session) => session.id === 'rl')
  const datees = sessions.filter((month) => month.sessions.some((x) => x.startDate))
  const sessionRange = datees.length > 0
    ? `${datees[0].mois} – ${datees[datees.length - 1].mois}`
    : tr('Dates à venir prochainement.', 'New dates coming soon.')
  const wa = locale === 'en' ? WA_EN : WA

  const filtered = activeTab === 'all' ? programmes : programmes.filter(p => p.domaine === activeTab)

  const tabs: { id: typeof activeTab; label: string }[] = [
    { id: 'all', label: tr(`Tous (${programmes.length})`, `All (${programmes.length})`) },
    { id: 'sc', label: 'Supply Chain' },
    { id: 'operationnel', label: tr('Opérationnel', 'Operational') },
    { id: 'lean', label: tr('Lean & Amélioration', 'Lean & Improvement') },
    { id: 'management', label: 'Management' },
    { id: 'finance', label: 'Finance Ops' },
    { id: 'projet', label: tr('Gestion de Projet', 'Project Management') },
    { id: 'carriere', label: tr('Carrière & Bien-être', 'Career & Wellbeing') },
  ]

  return (
    <>
      <PageMeta
        title={tr(
          'Formations supply chain et logistique au Maroc',
          'Supply Chain, Lean, Management, Finance, Project & Career Training — Nextinotech'
        )}
        description={tr(
          'Formez vos équipes en logistique, stocks, S&OP ou DDMRP. Sessions interentreprises à Casablanca et formations sur site partout au Maroc.',
          '39 training programs across 7 domains: Supply Chain, Operations, Lean, Management, Finance, Project Management, Career & Wellbeing. Public and in-house. 2027 dates published.'
        )}
        canonical={`https://nextinotech.com${href('/formation')}`}
      />
      <SchemaScript schema={programmesSchema} />

      {/* ══ SECTION 1 — HERO AVEC CARROUSEL DISCRET ═══════════ */}
      <section style={{ position: 'relative', background: '#ffffff', padding: 'var(--sp-y) var(--sp-x) 0', overflow: 'hidden' }}>
        <div className="section-inner" style={{ position: 'relative', zIndex: 1 }}>
          <Reveal>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '2.5rem' }}>
              {tr('01 / Nextinotech Académie · Terrain · Résultats', '01 / Nextinotech Academy · Field-Tested · Results')}
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 style={{
              fontFamily: 'Manrope, sans-serif',
              fontSize: 'clamp(2.25rem, 5vw, 4.75rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: 'var(--navy)',
              margin: '0 0 2rem',
            }}>
              {tr('Formations supply chain et logistique', 'Supply chain and logistics training')}{' '}
              <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--blue-bright)' }}>{tr('au Maroc', 'in Morocco')}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.09}>
            <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', color: 'var(--mid)', lineHeight: 1.8, fontWeight: 400, maxWidth: 660, margin: '0 0 2rem' }}>
              {tr(
                <>Nextinotech forme les professionnels de la logistique et de la supply chain au Maroc :
                39 programmes sur 7 domaines, notamment en supply chain, logistique opérationnelle, douane et commerce international, du{' '}
                <Link to={href('/formation-rl')} style={{ color: 'var(--blue-bright)', textDecoration: 'underline' }}>responsable logistique</Link>{' '}
                à l&apos;acheteur, en inter-entreprise à Casablanca et en intra-entreprise partout au Maroc.
                Prise en charge CSF (OFPPT) / GIAC possible — convention de formation remise à l&apos;inscription.</>,
                <>Nextinotech trains logistics and supply chain professionals in Morocco:
                39 programs across 7 domains, including supply chain, operational logistics, customs and international trade, from{' '}
                <Link to={href('/formation-rl')} style={{ color: 'var(--blue-bright)', textDecoration: 'underline' }}>logistics manager</Link>{' '}
                to buyer, public sessions in Casablanca and in-house sessions anywhere in Morocco.
                CSF (OFPPT) / GIAC funding support possible — a training agreement is issued upon enrollment.</>
              )}
            </p>
          </Reveal>

          {locale === 'fr' && (
            <div style={{ lineHeight: 1.7, maxWidth: 660, marginBottom: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                <a href="#calendrier-formations" className="btn-primary">Voir les prochaines sessions</a>
                <Link to={href('/contact')} className="btn-ghost">Demander un devis pour mon équipe</Link>
              </div>
              <p>Choisissez une session interentreprises à Casablanca pour une inscription individuelle. Pour former une équipe, indiquez-nous votre ville, l’effectif et vos objectifs afin d’adapter le programme sur site.</p>
              <p style={{ marginTop: '1rem' }}>
                À découvrir :{' '}
                <Link to="/formation-rl" style={{ color: 'var(--blue-bright)' }}>Responsable Logistique</Link>,{' '}
                <Link to="/formation/gestion-stocks-approvisionnements" style={{ color: 'var(--blue-bright)' }}>Gestion des stocks et approvisionnements</Link>,{' '}
                <Link to="/formation/sop" style={{ color: 'var(--blue-bright)' }}>Planification S&OP</Link>,{' '}
                <Link to="/formation/ddmrp" style={{ color: 'var(--blue-bright)' }}>DDMRP</Link>
              </p>
            </div>
          )}
          <Reveal delay={0.11}>
            <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '1rem', color: 'var(--mid)', fontWeight: 400 }}>
              {tr(
                <>Ce catalogue couvre nos formations Supply Chain. Besoin de formations pour d&apos;autres métiers de votre entreprise (RH, Finance, Marketing, Production, Qualité…) ?{' '}
                <Link to="/ingenierie-formation" style={{ color: 'var(--blue-bright)', textDecoration: 'none', borderBottom: '1px solid rgba(47,111,181,0.3)' }}>
                  Découvrir notre ingénierie de formation et le catalogue par métier →
                </Link></>,
                <>This catalogue covers our Supply Chain training. Need training for other roles in your company (HR, Finance, Marketing, Production, Quality…)?{' '}
                <Link to="/ingenierie-formation" style={{ color: 'var(--blue-bright)', textDecoration: 'none', borderBottom: '1px solid rgba(47,111,181,0.3)' }}>
                  Discover our training engineering and role-based catalogue →
                </Link></>
              )}
            </p>
          </Reveal>

        </div>

        {/* Stats strip — floating blurred glass card, same pattern as the Hero stats bar */}
        <Reveal delay={0.12}>
          <div
            className="formation-stats-grid"
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              background: 'rgba(255,255,255,0.85)',
              backdropFilter: 'blur(24px) saturate(1.4)',
              WebkitBackdropFilter: 'blur(24px) saturate(1.4)',
              borderTop: '1px solid var(--border)',
              marginTop: '4rem',
            }}
          >
            {[
              { val: '39', label: tr('programmes disponibles', 'programs available') },
              { val: '7', label: tr('domaines de formation', 'training domains') },
              { val: '20+', label: tr('ans de terrain formateur', "years of field-tested instruction") },
            ].map((s, i) => (
              <div key={i} style={{ padding: '1.4rem 1.8rem', borderRight: i < 2 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1.5rem, 2.4vw, 2.2rem)', fontWeight: 700, color: 'var(--navy)', lineHeight: 1, marginBottom: '0.3rem', letterSpacing: '-0.01em' }}>{s.val}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── Calendrier des prochaines sessions ── */}
      <section id="calendrier-formations" style={{ background: 'var(--dark-2)', padding: 'var(--sp-y-sm) var(--sp-x)', color: 'var(--navy)' }}>
        <div className="section-inner">
          <Reveal>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
              {tr('Prochaines sessions programmées', 'Upcoming scheduled sessions')}
            </div>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 6rem)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.025em', color: 'var(--navy)', margin: '0 0 5rem' }}>
              {tr('Calendrier', 'Calendar')}<br />
              <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--blue-bright)' }}>{sessionRange}</span>
            </h2>
          </Reveal>

          {sessions.length > 0 ? <div className="formation-calendar-grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(sessions.length, 4)}, 1fr)`, gap: '2px' }}>
            {sessions.map((month, mi) => (
              <Reveal key={month.mois} delay={mi * 0.08}>
                <div style={{ background: '#fff', padding: '1.75rem', height: '100%' }}>
                  {/* Month header */}
                  <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1.2rem, 2vw, 1.8rem)', fontWeight: 800, color: 'var(--navy)', lineHeight: 1, marginBottom: '2rem', borderBottom: '2px solid var(--blue-bright)', paddingBottom: '1rem' }}>
                    {month.mois}
                    <span style={{ display: 'block', fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)', fontWeight: 400, marginTop: '0.4rem', fontStyle: 'normal' }}>
                      {month.sessions.length} session{month.sessions.length > 1 ? 's' : ''}
                    </span>
                  </div>
                  {/* Sessions */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {month.sessions.map((s, si) => (
                      <div key={si} style={{ borderLeft: `2px solid ${s.format === 'inter' ? 'var(--blue-bright)' : 'var(--border)'}`, paddingLeft: '0.9rem' }}>
                        <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', color: s.format === 'inter' ? 'var(--blue-bright)' : 'var(--mid)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                          {s.date} · {s.format === 'inter' ? tr('Inter', 'Public') : tr('Intra', 'In-house')}
                        </div>
                        <div style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.95rem', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.3, marginBottom: '0.3rem' }}>
                          <Link to={href(programmeUrl(s.id))} style={{ color: 'inherit' }}>{s.titre}</Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div> : <p>{tr('Les prochaines dates de formation seront publiées ici.', 'Upcoming training dates will be published here.')}</p>}

          {/* Legend + note */}
          <Reveal delay={0.2}>
            <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ display: 'inline-block', width: 12, height: 12, background: 'var(--blue-bright)' }} />
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)' }}>{tr('Inter-entreprises', 'Public sessions')}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ display: 'inline-block', width: 12, height: 12, background: 'var(--border)' }} />
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)' }}>{tr('Intra-entreprise (sur devis)', 'In-house (on quote)')}</span>
              </div>
              <div style={{ marginLeft: 'auto', fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', color: 'var(--mid)', textTransform: 'uppercase' }}>
                {tr('Session confirmée 10 jours avant si le minimum est atteint', 'Session confirmed 10 days ahead if minimum is met')}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ SECTION 2 — CATALOGUE + CALENDRIER ════════════════ */}
      <section style={{ background: '#ffffff', padding: 'var(--sp-y) var(--sp-x)' }}>
        <div className="section-inner">
          <Reveal>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '2rem' }}>
              <div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
                  {tr('02 / Catalogue & calendrier', '02 / Catalogue & calendar')}
                </div>
                <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 6rem)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.025em', color: 'var(--navy)', margin: 0 }}>
                  {tr('39 programmes.', '39 programs.')}<br />
                  <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--blue-bright)' }}>{tr("7 domaines d'expertise.", '7 areas of expertise.')}</span>
                </h2>
              </div>

              {/* Filter tabs */}
              <div style={{ display: 'flex', gap: '2px', background: 'var(--dark-2)', padding: '4px', flexWrap: 'wrap' }}>
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      background: activeTab === tab.id ? 'var(--blue-bright)' : 'transparent',
                      border: 'none',
                      padding: '0.6rem 1.25rem',
                      fontFamily: 'DM Mono, monospace',
                      fontSize: '0.82rem',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      color: activeTab === tab.id ? '#ffffff' : 'var(--mid)',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {filtered.map(p => (
                <ProgramCard key={p.id} p={p} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ══ SECTION 3 — DÉTAIL : PROGRAMME PHARE ══════════════ */}
      <section style={{ background: '#ffffff', padding: 'var(--sp-y) var(--sp-x)', color: 'var(--navy)' }}>
        <div className="section-inner">
          <Reveal>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
              {tr('03 / Détail — programme phare', '03 / Detail — flagship program')}
            </div>
          </Reveal>

          <div className="phare-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'start' }}>
            {/* Left */}
            <Reveal delay={0.05}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--blue-bright)', padding: '0.3rem 0.9rem', marginBottom: '2rem' }}>
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: '#ffffff', fontWeight: 700 }}>{tr('★ Programme phare', '★ Flagship program')}</span>
              </div>
              <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 6rem)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.025em', color: 'var(--navy)', margin: '0 0 1.5rem' }}>
                {tr('Devenir', 'Becoming a')}<br />
                <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--blue-bright)' }}>{tr(<>Responsable<br />Logistique.</>, <>Logistics<br />Manager.</>)}</span>
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--dark-muted)', lineHeight: 1.8, fontWeight: 400, maxWidth: 480, marginBottom: '2.5rem' }}>
                {tr(
                  'Une journée intensive pour structurer votre pilotage logistique. Formateur expert 20+ ans terrain. Hôtel 5★ Casablanca. Tout inclus — déjeuner, support 60 pages, attestation, suivi WhatsApp 30 jours.',
                  "One intensive day to structure your logistics management. Expert trainer, 20+ years in the field. 5-star hotel in Casablanca. All-inclusive — lunch, 60-page course materials, certificate, 30-day WhatsApp follow-up."
                )}
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
                <Link to={href('/formation-rl')} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '1rem 2.5rem', background: 'var(--navy)', color: '#ffffff', fontFamily: 'Jost, sans-serif', fontSize: '1rem', fontWeight: 600, textDecoration: 'none', letterSpacing: '0.04em', transition: 'background 0.2s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--blue-bright)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'var(--navy)'}
                >
                  {tr('Voir le programme complet →', 'See the full program →')}
                </Link>
                <a href={wa} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '1rem 2.5rem', background: 'transparent', border: '1px solid var(--border)', color: 'var(--navy)', fontFamily: 'Jost, sans-serif', fontSize: '1rem', fontWeight: 600, textDecoration: 'none', letterSpacing: '0.04em', transition: 'all 0.2s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--blue-bright)'; (e.currentTarget as HTMLElement).style.color = 'var(--blue-bright)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.color = 'var(--navy)' }}
                >
                  {tr('Réserver via WhatsApp', 'Book via WhatsApp')}
                </a>
              </div>
              {/* Key facts */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {[
                  { l: tr('Tarif', 'Price'), v: tr('1 500 MAD TTC', '1,500 MAD incl. VAT') },
                  { l: tr('Format', 'Format'), v: tr('Inter-entreprises', 'Public session') },
                  { l: tr('Durée', 'Duration'), v: tr('1 journée (8h30–17h30)', '1 day (8:30am–5:30pm)') },
                  { l: tr('Lieu', 'Location'), v: tr('Hôtel 5★ Casablanca', '5-star hotel, Casablanca') },
                  { l: tr('Places', 'Seats'), v: tr('8 à 16 participants', '8 to 16 participants') },
                  { l: tr('Suivi', 'Follow-up'), v: tr('WhatsApp 30 jours inclus', '30-day WhatsApp follow-up included') },
                ].map((f, i) => (
                  <div key={i} style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: '0.2rem' }}>{f.l}</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--navy)' }}>{f.v}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Right — upcoming dates */}
            <Reveal delay={0.12}>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
                {tr('Prochaines sessions', 'Upcoming sessions')}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                {rlSessions.map((s, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem', background: i % 2 === 0 ? '#fff' : 'var(--dark-2)', borderLeft: '2px solid var(--blue-bright)' }}>
                    <div>
                      <div style={{ fontFamily: 'Jost, sans-serif', fontSize: '1rem', fontWeight: 600, color: 'var(--navy)' }}>{s.date}</div>
                      <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', color: 'var(--mid)', marginTop: '0.2rem', textTransform: 'uppercase' }}>{tr('8 à 16 participants', '8 to 16 participants')}</div>
                    </div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--blue-bright)' }}>
                      {tr('Inscriptions ouvertes', 'Open for booking')}
                    </div>
                  </div>
                ))}
              </div>
              {rlSessions.length === 0 && <p>{tr('Les prochaines dates seront communiquées prochainement.', 'Upcoming dates will be announced soon.')}</p>}
              <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(47,111,181,0.06)', borderLeft: '2px solid var(--blue-bright)' }}>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: '0.5rem' }}>{tr('Session intra disponible', 'In-house session available')}</div>
                <div style={{ fontSize: '0.95rem', color: 'var(--dark-muted)', lineHeight: 1.6, fontWeight: 400 }}>
                  {tr(
                    'Vous avez 5+ collaborateurs ? Nous organisons cette formation dans vos locaux, adaptée à votre secteur. Contactez-nous pour un devis.',
                    'Have 5+ employees? We can run this training at your premises, tailored to your industry. Contact us for a quote.'
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {locale === 'fr' && <OfferGuide sections={FORMATION_GUIDE} maxWidth={1040} />}

      {/* ══ FORMATIONS PAR VILLE ═════════════════════════════ */}
      <section style={{ background: 'var(--paper)', padding: 'var(--sp-y) var(--sp-x)', color: 'var(--navy)' }}>
        <div className="section-inner">
          <Reveal>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
              {tr('Couverture · Maroc', 'Coverage · Morocco')}
            </div>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 6rem)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.025em', color: 'var(--navy)', margin: '0 0 2rem' }}>
              {tr('Formation logistique', 'Logistics training')}<br />
              <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--blue-bright)' }}>{tr('par ville.', 'by city.')}</span>
            </h2>
            <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '1.05rem', lineHeight: 1.8, color: 'var(--mid)', fontWeight: 400, maxWidth: 620, margin: '0 0 2.5rem' }}>
              {tr(
                'Sessions inter-entreprise en présentiel à Casablanca, format intra-entreprise partout au Maroc. Contexte économique local et programmes recommandés pour chaque région.',
                'In-person public sessions in Casablanca, in-house format anywhere in Morocco. Local economic context and recommended programs for each region.'
              )}
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1px', background: 'var(--border)', border: '1px solid var(--border)' }}>
              {VILLES.map(v => (
                <Link key={v.slug} to={`/formation-logistique-${v.slug}`} style={{ flex: '1 1 220px', background: '#ffffff', padding: '1.5rem 1.75rem', textDecoration: 'none' }}>
                  <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1.15rem', fontWeight: 700, color: 'var(--navy)' }}>{v.nom}</div>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)', marginTop: '0.3rem' }}>{v.region}</div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ FAQ ═══════════════════════════════════════════════ */}
      <section style={{ background: '#ffffff', padding: 'var(--sp-y) var(--sp-x)', color: 'var(--navy)' }}>
        <div className="section-inner">
          <Reveal>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
              {tr('04 / Questions fréquentes', '04 / Frequently Asked Questions')}
            </div>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 6rem)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.025em', color: 'var(--navy)', margin: '0 0 4rem' }}>
              {tr('Vos questions,', 'Your questions,')}<br />
              <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--blue-bright)' }}>{tr('nos réponses.', 'our answers.')}</span>
            </h2>
          </Reveal>

          <div style={{ maxWidth: 900 }}>
            {faq.map((item, i) => (
              <FAQItem key={i} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA FINAL ════════════════════════════════════════ */}
      <section style={{ background: 'var(--dark-2)', padding: 'var(--sp-y) var(--sp-x)' }}>
        <div className="section-inner">
          <div className="cta-final-grid" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '6rem', alignItems: 'center' }}>
            <Reveal>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
                {tr('05 / Inscription & contact', '05 / Enrollment & contact')}
              </div>
              <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 6rem)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.025em', color: 'var(--navy)', margin: '0 0 1.5rem' }}>
                {tr('Réserver votre', 'Book your')}<br />
                <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--blue-bright)' }}>{tr('prochaine session.', 'next session.')}</span>
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--dark-muted)', lineHeight: 1.8, fontWeight: 400, maxWidth: 520, margin: 0 }}>
                {tr(
                  "Réponse sous 24h. Aucun engagement avant confirmation écrite. Annulation gratuite jusqu'à 7 jours avant la session.",
                  'Reply within 24h. No commitment before written confirmation. Free cancellation up to 7 days before the session.'
                )}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
                <a href={wa} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1.25rem clamp(1.25rem, 4vw, 3rem)', background: 'var(--blue-bright)', color: '#ffffff', fontFamily: 'Jost, sans-serif', fontSize: '1rem', fontWeight: 700, textDecoration: 'none', letterSpacing: '0.04em', transition: 'background 0.2s', whiteSpace: 'nowrap' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--navy)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'var(--blue-bright)'}
                >
                  {tr('Réserver via WhatsApp →', 'Book via WhatsApp →')}
                </a>
                <a href={EMAIL}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1.25rem clamp(1.25rem, 4vw, 3rem)', background: 'transparent', border: '1px solid var(--border)', color: 'var(--dark-muted)', fontFamily: 'Jost, sans-serif', fontSize: '1rem', fontWeight: 400, textDecoration: 'none', letterSpacing: '0.04em', transition: 'all 0.2s', whiteSpace: 'nowrap' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--blue-bright)'; (e.currentTarget as HTMLElement).style.color = 'var(--blue-bright)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.color = 'var(--dark-muted)' }}
                >
                  {tr('Écrire par email', 'Send an email')}
                </a>
                <Link to={href('/contact')}
                  style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--blue-bright)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--mid)'}
                >
                  {tr('Ou via le formulaire de contact →', 'Or via the contact form →')}
                </Link>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--mid)', marginTop: '0.5rem' }}>
                  +212 06 63 44 92 00 · contact@nextinotech.com
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
