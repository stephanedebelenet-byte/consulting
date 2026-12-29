import OfferGuide from './OfferGuide'
import { FORMATION_GUIDE } from '../data/offerGuides'
import { trainingContactLink } from '../utils/trainingContactLink'
import { useRef, useState } from 'react'
import { IS_SERVER } from '../utils/ssr'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import SchemaScript from './SchemaHelper'
import PageMeta from './PageMeta'
import HeroCarousel from './HeroCarousel'
import { VILLES } from '../data/villesFormation'
import { PROGRAMMES, FAQ, SESSIONS, programmesSchema, programmeUrl } from '../data/formations'
import { PROGRAMMES_EN, FAQ_EN, SESSIONS_EN } from '../data/formationsEn'
import { useLocale } from '../i18n/locale'

/* ─── Brand constants ─────────────────────────────────────── */
const WA = `https://wa.me/212663449200?text=${encodeURIComponent('Bonjour Nextinotech, je souhaite des informations sur vos formations. Pouvez-vous me recontacter ?')}`
const WA_EN = `https://wa.me/212663449200?text=${encodeURIComponent('Hello Nextinotech, I would like information about your training programs. Could you get back to me?')}`
const EMAIL = 'mailto:contact@nextinotech.com?subject=Catalogue%20Formations%20Nextinotech'

/* ─── Helpers ─────────────────────────────────────────────── */
function Tag({ label, format }: { label: string; format: string }) {
  const bg = format === 'inter'
    ? 'rgba(47,111,181,0.1)' : format === 'coaching'
    ? 'rgba(47,111,181,0.07)' : 'rgba(27,53,84,0.08)'
  const color = format === 'inter' || format === 'coaching' ? 'var(--blue-bright)' : 'var(--navy)'
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '0.2rem 0.65rem',
      background: bg,
      fontFamily: 'DM Mono, monospace',
      fontSize: '0.52rem',
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color,
    }}>
      {label}
    </span>
  )
}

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
            <p style={{ fontSize: '0.95rem', color: 'var(--dark-muted)', lineHeight: 1.8, fontWeight: 300, paddingBottom: '1.75rem', maxWidth: 760 }}>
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
  const [open, setOpen] = useState(IS_SERVER)
  const { locale, tr, href } = useLocale()
  const isExternal = p.cta.startsWith('http') || p.cta.startsWith('mailto')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const isRemote = p.lieu.toLowerCase().includes('visio') || p.lieu.toLowerCase().includes('remote')
  const accent = p.domaine === 'lean' ? '#2a6b45' : 'var(--navy)'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        borderTop: `2px solid ${accent}`,
        borderLeft: '1px solid var(--border)',
        borderRight: '1px solid var(--border)',
        background: '#ffffff',
        marginBottom: 2,
      }}
    >
      {/* Card header — always visible */}
      <div className="pc-header" style={{ padding: '2.5rem 3rem', display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem', alignItems: 'start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.14em', color: accent, opacity: 0.7 }}>{p.num}</span>
            <Tag label={p.badge} format={p.format} />
            {isRemote && <Tag label={tr('Visio possible', 'Remote possible')} format="inter" />}
          </div>

          <h3 style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: 'clamp(1.4rem, 2.5vw, 2.2rem)',
            fontWeight: 800,
            lineHeight: 1.0,
            letterSpacing: '-0.02em',
            color: 'var(--navy)',
            marginBottom: '0.6rem',
          }}>
            {p.title}
          </h3>

          <p style={{ fontSize: '0.9rem', color: 'var(--mid)', lineHeight: 1.6, fontWeight: 300, maxWidth: 540, marginBottom: '1.5rem' }}>
            {p.subtitle}
          </p>

          {/* Meta row */}
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {[
              { label: tr('Durée', 'Duration'), val: p.duration },
              { label: tr('Groupe', 'Group'), val: p.group },
              { label: tr('Lieu', 'Location'), val: p.lieu },
            ].map(m => (
              <div key={m.label}>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.52rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: accent, opacity: 0.7, marginBottom: '0.2rem' }}>{m.label}</div>
                <div style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.82rem', fontWeight: 500, color: 'var(--navy)' }}>{m.val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — price + CTA */}
        <div className="pc-header-right" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1.25rem', minWidth: 180 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 800, color: accent, lineHeight: 1, letterSpacing: '-0.02em' }}>
              {p.price}
            </div>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.52rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mid)', marginTop: '0.25rem' }}>
              {p.unit}
            </div>
          </div>

          <a
            href={trainingContactLink(p.cta, p.title, locale)}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              padding: '0.75rem 1.5rem',
              background: p.format === 'inter' || p.format === 'coaching' ? 'var(--blue-bright)' : 'transparent',
              border: `1px solid ${p.format === 'inter' || p.format === 'coaching' ? 'var(--blue-bright)' : 'var(--border)'}`,
              color: p.format === 'inter' || p.format === 'coaching' ? '#ffffff' : 'var(--navy)',
              fontFamily: 'DM Mono, monospace',
              fontSize: '0.62rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement
              if (p.format === 'inter' || p.format === 'coaching') {
                el.style.background = 'var(--navy)'
              } else {
                el.style.borderColor = 'var(--blue-bright)'; el.style.color = 'var(--blue-bright)'
              }
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement
              if (p.format === 'inter' || p.format === 'coaching') {
                el.style.background = 'var(--blue-bright)'
              } else {
                el.style.borderColor = 'var(--border)'; el.style.color = 'var(--navy)'
              }
            }}
          >
            {p.format === 'inter' ? tr('Réserver →', 'Book →') : p.format === 'coaching' ? tr('Planifier →', 'Schedule →') : tr('Demander un devis →', 'Request a quote →')}
          </a>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
            <button
              onClick={() => setOpen(o => !o)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mid)', display: 'flex', alignItems: 'center', gap: '0.4rem', padding: 0, transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--blue-bright)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--mid)'}
            >
              {open ? tr('Réduire', 'Collapse') : tr('Aperçu rapide', 'Quick preview')}
              <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }} style={{ display: 'inline-block', fontSize: '1rem', lineHeight: 1 }}>+</motion.span>
            </button>
            <Link
              to={href(programmeUrl(p.id))}
              style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mid)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--blue-bright)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--mid)')}
            >
              {tr('Fiche complète →', 'Full details →')}
            </Link>
          </div>
        </div>
      </div>

      {/* Expandable programme details */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="pc-detail-grid" style={{ borderTop: '1px solid var(--border)', padding: '2.5rem 3rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
              {/* Modules */}
              <div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: '1.25rem' }}>{tr('Programme', 'Curriculum')}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {p.modules.map((m, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.52rem', color: 'var(--blue-bright)', minWidth: 20, paddingTop: '0.25rem', opacity: 0.7 }}>{String(i + 1).padStart(2, '0')}</span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--dark-muted)', lineHeight: 1.5 }}>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Public + Inclus */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: '1rem' }}>{tr('Pour qui', 'Who it’s for')}</div>
                  {p.public.map((pub, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', marginBottom: '0.4rem' }}>
                      <span style={{ color: 'var(--blue-bright)', fontSize: '0.4rem' }}>◆</span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--dark-muted)' }}>{pub}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: '1rem' }}>{tr('Inclus', 'Included')}</div>
                  {p.inclus.map((inc, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', marginBottom: '0.4rem' }}>
                      <span style={{ color: 'var(--blue-bright)', fontSize: '0.55rem' }}>✓</span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--dark-muted)' }}>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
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
  const displaySessionDate = (date: string) => locale === 'en'
    ? date.replace('Sep', 'Sep').replace('Oct', 'Oct').replace('Nov', 'Nov').replace('Déc', 'Dec')
    : date.replace('Sep', 'Septembre').replace('Oct', 'Octobre').replace('Nov', 'Novembre').replace('Déc', 'Décembre')
  const scheduledMonths = sessions.filter((month) => !month.mois.includes('2027'))
  const has2027Programme = sessions.some((month) => month.mois.includes('2027'))
  const sessionRange = scheduledMonths.length > 0
    ? `${scheduledMonths[0].mois} — ${scheduledMonths[scheduledMonths.length - 1].mois} 2026${has2027Programme ? (locale === 'en' ? ' · 2027 dates on request.' : ' · calendrier 2027 sur demande.') : '.'}`
    : has2027Programme
      ? (locale === 'en' ? '2027 programme · dates to be confirmed.' : 'Programmation 2027 · dates à confirmer.')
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
          '39 training programs across 7 domains: Supply Chain, Operations, Lean, Management, Finance, Project Management, Career & Wellbeing. Public and in-house. 2027 dates on request.'
        )}
        canonical={`https://nextinotech.com${href('/formation')}`}
      />
      <SchemaScript schema={programmesSchema} />

      {/* ══ SECTION 1 — HERO AVEC CARROUSEL DISCRET ═══════════ */}
      <section style={{ position: 'relative', background: '#ffffff', padding: '8rem 4rem 0', overflow: 'hidden' }}>
        <HeroCarousel />
        <div className="section-inner" style={{ position: 'relative', zIndex: 1 }}>
          <Reveal>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '2.5rem' }}>
              {tr('01 / Nextinotech Académie · Terrain · Résultats', '01 / Nextinotech Academy · Field-Tested · Results')}
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 style={{
              fontFamily: 'Manrope, sans-serif',
              fontSize: 'clamp(2.25rem, 6vw, 6.5rem)',
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: '-0.025em',
              color: 'var(--navy)',
              margin: '0 0 4rem',
            }}>
              {tr('Formations supply chain et logistique', 'Supply chain and logistics training')}{' '}
              <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--blue-bright)' }}>{tr('au Maroc', 'in Morocco')}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.09}>
            <p style={{ fontFamily: 'Jost, sans-serif', fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', color: 'var(--mid)', lineHeight: 1.8, fontWeight: 300, maxWidth: 660, margin: '0 0 2rem' }}>
              {tr(
                <>Nextinotech forme les professionnels de la logistique et de la supply chain au Maroc :
                39 programmes sur 7 domaines, notamment en supply chain, logistique opérationnelle, douane et commerce international, du{' '}
                <Link to={href('/formation-rl')} style={{ color: 'var(--blue-bright)', textDecoration: 'none' }}>responsable logistique</Link>{' '}
                à l&apos;acheteur, en inter-entreprise à Casablanca et en intra-entreprise partout au Maroc.
                Prise en charge CSF (OFPPT) / GIAC possible — convention de formation remise à l&apos;inscription.</>,
                <>Nextinotech trains logistics and supply chain professionals in Morocco:
                39 programs across 7 domains, including supply chain, operational logistics, customs and international trade, from{' '}
                <Link to={href('/formation-rl')} style={{ color: 'var(--blue-bright)', textDecoration: 'none' }}>logistics manager</Link>{' '}
                to buyer, public sessions in Casablanca and in-house sessions anywhere in Morocco.
                CSF (OFPPT) / GIAC funding support possible — a training agreement is issued upon enrollment.</>
              )}
            </p>
          </Reveal>

          {locale === 'fr' && (
            <div style={{ lineHeight: 1.7, maxWidth: 660, marginBottom: '2rem' }}>
              <p><a href="#calendrier-formations">Voir les prochaines sessions</a>{' · '}<Link to={href('/contact')}>Demander un devis pour mon équipe</Link></p>
              <p>Choisissez une session interentreprises à Casablanca pour une inscription individuelle. Pour former une équipe, indiquez-nous votre ville, l’effectif et vos objectifs afin d’adapter le programme sur site.</p>
              <ul>
                <li><Link to="/formation-rl">Responsable Logistique</Link></li>
                <li><Link to="/formation/gestion-stocks-approvisionnements">Gestion des stocks et approvisionnements</Link></li>
                <li><Link to="/formation/sop">Planification S&OP</Link></li>
                <li><Link to="/formation/ddmrp">DDMRP</Link></li>
              </ul>
            </div>
          )}
          <Reveal delay={0.11}>
            <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.9rem', color: 'var(--mid)', fontWeight: 300 }}>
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
                <div style={{ fontFamily: 'var(--mono)', fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--mid)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ══ STATEMENT LINE ════════════════════════════════════ */}
      <div style={{ background: 'var(--dark-2)', padding: '5rem 4rem', borderTop: '1px solid var(--border)' }}>
        <div className="section-inner">
          <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2rem, 5vw, 6.5rem)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.025em', fontStyle: 'italic', color: 'var(--navy)' }}>
            {tr(
              <>"Le bon formateur ne vous apprend pas le métier.<br />Il vous fait voir ce que vous faites déjà — autrement."</>,
              <>"A good trainer doesn't teach you the job.<br />They show you what you're already doing — differently."</>
            )}
          </div>
        </div>
      </div>

      {/* ══ SECTION 2 — CATALOGUE + CALENDRIER ════════════════ */}
      <section style={{ background: '#ffffff', padding: '8rem 4rem' }}>
        <div className="section-inner">
          <Reveal>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '2rem' }}>
              <div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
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
                      fontSize: '0.58rem',
                      letterSpacing: '0.1em',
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

      {/* ── Calendrier des prochaines sessions ── */}
      <section id="calendrier-formations" style={{ background: 'var(--dark-2)', padding: '6rem 4rem 8rem', color: 'var(--navy)' }}>
        <div className="section-inner">
          <Reveal>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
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
                <div style={{ background: '#fff', padding: '2.5rem', minHeight: 300 }}>
                  {/* Month header */}
                  <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1.2rem, 2vw, 1.8rem)', fontWeight: 800, color: 'var(--navy)', lineHeight: 1, marginBottom: '2rem', borderBottom: '2px solid var(--blue-bright)', paddingBottom: '1rem' }}>
                    {month.mois}
                    <span style={{ display: 'block', fontFamily: 'DM Mono, monospace', fontSize: '0.52rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--mid)', fontWeight: 400, marginTop: '0.4rem', fontStyle: 'normal' }}>
                      {month.sessions.length} session{month.sessions.length > 1 ? 's' : ''}
                    </span>
                  </div>
                  {/* Sessions */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {month.sessions.map((s, si) => (
                      <div key={si} style={{ borderLeft: `2px solid ${s.format === 'inter' ? 'var(--blue-bright)' : 'var(--border)'}`, paddingLeft: '0.9rem' }}>
                        <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.1em', color: s.format === 'inter' ? 'var(--blue-bright)' : 'var(--mid)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                          {s.date} · {s.format === 'inter' ? tr('Inter', 'Public') : tr('Intra', 'In-house')}
                        </div>
                        <div style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.85rem', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.3, marginBottom: '0.3rem' }}>
                          {s.titre}
                        </div>
                        {s.places !== null && (
                          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.5rem', letterSpacing: '0.08em', color: s.places <= 4 ? 'var(--blue-bright)' : 'var(--mid)', textTransform: 'uppercase' }}>
                            {tr(`${s.places} place${s.places > 1 ? 's' : ''} disponible${s.places > 1 ? 's' : ''}`, `${s.places} spot${s.places > 1 ? 's' : ''} available`)}
                          </div>
                        )}
                        {s.places === null && (
                          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.5rem', letterSpacing: '0.08em', color: 'var(--mid)', textTransform: 'uppercase' }}>
                            {tr('Sur demande', 'On request')}
                          </div>
                        )}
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
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mid)' }}>{tr('Inter-entreprises', 'Public sessions')}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ display: 'inline-block', width: 12, height: 12, background: 'var(--border)' }} />
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mid)' }}>{tr('Intra-entreprise (sur devis)', 'In-house (on quote)')}</span>
              </div>
              <div style={{ marginLeft: 'auto', fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.1em', color: 'var(--mid)', textTransform: 'uppercase' }}>
                {tr('Planning 2027 disponible sur demande', '2027 schedule available on request')}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ SECTION 3 — DÉTAIL : PROGRAMME PHARE ══════════════ */}
      <section style={{ background: '#ffffff', padding: '8rem 4rem', color: 'var(--navy)' }}>
        <div className="section-inner">
          <Reveal>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
              {tr('03 / Détail — programme phare', '03 / Detail — flagship program')}
            </div>
          </Reveal>

          <div className="phare-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'start' }}>
            {/* Left */}
            <Reveal delay={0.05}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--blue-bright)', padding: '0.3rem 0.9rem', marginBottom: '2rem' }}>
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#ffffff', fontWeight: 700 }}>{tr('★ Programme phare', '★ Flagship program')}</span>
              </div>
              <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 6rem)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.025em', color: 'var(--navy)', margin: '0 0 1.5rem' }}>
                {tr('Devenir', 'Becoming a')}<br />
                <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--blue-bright)' }}>{tr(<>Responsable<br />Logistique.</>, <>Logistics<br />Manager.</>)}</span>
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--dark-muted)', lineHeight: 1.8, fontWeight: 300, maxWidth: 480, marginBottom: '2.5rem' }}>
                {tr(
                  'Une journée intensive pour structurer votre pilotage logistique. Formateur expert 20+ ans terrain. Hôtel 5★ Casablanca. Tout inclus — déjeuner, support 60 pages, attestation, suivi WhatsApp 30 jours.',
                  "One intensive day to structure your logistics management. Expert trainer, 20+ years in the field. 5-star hotel in Casablanca. All-inclusive — lunch, 60-page course materials, certificate, 30-day WhatsApp follow-up."
                )}
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
                <Link to={href('/formation-rl')} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '1rem 2.5rem', background: 'var(--navy)', color: '#ffffff', fontFamily: 'Jost, sans-serif', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none', letterSpacing: '0.04em', transition: 'background 0.2s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--blue-bright)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'var(--navy)'}
                >
                  {tr('Voir le programme complet →', 'See the full program →')}
                </Link>
                <a href={wa} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '1rem 2.5rem', background: 'transparent', border: '1px solid var(--border)', color: 'var(--navy)', fontFamily: 'Jost, sans-serif', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none', letterSpacing: '0.04em', transition: 'all 0.2s' }}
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
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.52rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: '0.2rem' }}>{f.l}</div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 500, color: 'var(--navy)' }}>{f.v}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Right — upcoming dates */}
            <Reveal delay={0.12}>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
                {tr('Prochaines sessions', 'Upcoming sessions')}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                {rlSessions.map((s, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem', background: i % 2 === 0 ? '#fff' : 'var(--dark-2)', borderLeft: `2px solid ${(s.places ?? 0) <= 4 ? 'var(--blue-bright)' : 'var(--border)'}` }}>
                    <div>
                      <div style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.9rem', fontWeight: 600, color: 'var(--navy)' }}>{displaySessionDate(s.date)} 2026</div>
                      <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.52rem', letterSpacing: '0.1em', color: 'var(--mid)', marginTop: '0.2rem', textTransform: 'uppercase' }}>{tr(`${s.places ?? 0} places disponibles`, `${s.places ?? 0} seats available`)}</div>
                    </div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.52rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: (s.places ?? 0) <= 4 ? 'var(--blue-bright)' : 'var(--mid)', fontWeight: (s.places ?? 0) <= 4 ? 700 : 400 }}>
                      {(s.places ?? 0) <= 4 ? tr('Dernières places', 'Last seats') : tr('Ouvert', 'Open')}
                    </div>
                  </div>
                ))}
              </div>
              {rlSessions.length === 0 && <p>{tr('Les prochaines dates seront communiquées prochainement.', 'Upcoming dates will be announced soon.')}</p>}
              <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(47,111,181,0.06)', borderLeft: '2px solid var(--blue-bright)' }}>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: '0.5rem' }}>{tr('Session intra disponible', 'In-house session available')}</div>
                <div style={{ fontSize: '0.88rem', color: 'var(--dark-muted)', lineHeight: 1.6, fontWeight: 300 }}>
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
      <section style={{ background: 'var(--paper)', padding: '8rem 4rem', color: 'var(--navy)' }}>
        <div className="section-inner">
          <Reveal>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
              {tr('Couverture · Maroc', 'Coverage · Morocco')}
            </div>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 6rem)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.025em', color: 'var(--navy)', margin: '0 0 2rem' }}>
              {tr('Formation logistique', 'Logistics training')}<br />
              <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--blue-bright)' }}>{tr('par ville.', 'by city.')}</span>
            </h2>
            <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '1.05rem', lineHeight: 1.8, color: 'var(--mid)', fontWeight: 300, maxWidth: 620, margin: '0 0 2.5rem' }}>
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
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mid)', marginTop: '0.3rem' }}>{v.region}</div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ FAQ ═══════════════════════════════════════════════ */}
      <section style={{ background: '#ffffff', padding: '8rem 4rem', color: 'var(--navy)' }}>
        <div className="section-inner">
          <Reveal>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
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
      <section style={{ background: 'var(--dark-2)', padding: '8rem 4rem' }}>
        <div className="section-inner">
          <div className="cta-final-grid" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '6rem', alignItems: 'center' }}>
            <Reveal>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--mid)', marginBottom: '1.5rem' }}>
                {tr('05 / Inscription & contact', '05 / Enrollment & contact')}
              </div>
              <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 6rem)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.025em', color: 'var(--navy)', margin: '0 0 1.5rem' }}>
                {tr('Réserver votre', 'Book your')}<br />
                <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--blue-bright)' }}>{tr('prochaine session.', 'next session.')}</span>
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--dark-muted)', lineHeight: 1.8, fontWeight: 300, maxWidth: 520, margin: 0 }}>
                {tr(
                  "Réponse sous 24h. Aucun engagement avant confirmation écrite. Annulation gratuite jusqu'à 7 jours avant la session.",
                  'Reply within 24h. No commitment before written confirmation. Free cancellation up to 7 days before the session.'
                )}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
                <a href={wa} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1.25rem 3rem', background: 'var(--blue-bright)', color: '#ffffff', fontFamily: 'Jost, sans-serif', fontSize: '1rem', fontWeight: 700, textDecoration: 'none', letterSpacing: '0.04em', transition: 'background 0.2s', whiteSpace: 'nowrap' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--navy)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'var(--blue-bright)'}
                >
                  {tr('Réserver via WhatsApp →', 'Book via WhatsApp →')}
                </a>
                <a href={EMAIL}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1.25rem 3rem', background: 'transparent', border: '1px solid var(--border)', color: 'var(--dark-muted)', fontFamily: 'Jost, sans-serif', fontSize: '1rem', fontWeight: 400, textDecoration: 'none', letterSpacing: '0.04em', transition: 'all 0.2s', whiteSpace: 'nowrap' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--blue-bright)'; (e.currentTarget as HTMLElement).style.color = 'var(--blue-bright)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.color = 'var(--dark-muted)' }}
                >
                  {tr('Écrire par email', 'Send an email')}
                </a>
                <Link to={href('/contact')}
                  style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mid)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--blue-bright)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--mid)'}
                >
                  {tr('Ou via le formulaire de contact →', 'Or via the contact form →')}
                </Link>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--mid)', marginTop: '0.5rem' }}>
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
