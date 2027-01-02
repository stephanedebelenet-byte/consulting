import { useEffect, useRef, useState, useCallback, type Dispatch, type SetStateAction } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import {
  IconRuler2,
  IconCalculator,
  IconGauge,
  IconBuildingWarehouse,
  IconTruck,
  IconChartLine,
  IconChevronDown,
} from '@tabler/icons-react'
import { useMobileMenu } from '../contexts/MobileMenuContext'
import { useLocale, switchLocaleHref, toFrenchPath } from '../i18n/locale'

interface SimpleItem {
  label: string
  href: string
  disabled?: boolean
}

// Organisation par unité métier (26/09/2026) : Nextinotech Académie,
// Nextinotech Conseil, Nextinotech Digital. Aucune adresse ne change : chaque
// unité a pour page d'accueil une page existante (/formation, /conseil,
// /control-tower). Voir aussi MobileTabBar.tsx et Footer.tsx.
const ACADEMIE_ITEMS: SimpleItem[] = [
  { label: 'Nos formations', href: '/formation' },
  { label: 'Ingénierie de Formation', href: '/ingenierie-formation' },
  { label: 'Catalogue par métier', href: '/ingenierie-formation/catalogue' },
]

const CONSEIL_ITEMS: SimpleItem[] = [
  { label: 'Toutes nos missions', href: '/missions' },
  { label: 'Conformité & réglementation', href: '/missions#conformite' },
  { label: 'Normes & exigences clients', href: '/missions#normes' },
  { label: 'Coûts, contrôle de gestion & audit', href: '/missions#couts' },
  { label: 'Investissement & business plans', href: '/missions#investissement' },
  { label: 'Diagnostic & Conseil', href: '/conseil' },
  { label: 'Direction SC à Temps Partagé', href: '/direction-supply-chain-temps-partage' },
  { label: 'Statut OEA & Régimes Douaniers', href: '/accompagnement-oea' },
  { label: 'Pack Inventaire', href: '/prestations#pack-inventaire' },
  { label: 'Services Logistiques à Valeur Ajoutée', href: '/prestations#services-valeur-ajoutee' },
]

// Nextinotech Digital : offres en liste, puis simulateurs et démos en grille.
const DIGITAL_ITEMS: SimpleItem[] = [
  { label: 'Control Tower (WMS · TMS · IMS · AMS · IoT · IA)', href: '/control-tower' },
  { label: 'Intégrateur de Systèmes', href: '/prestations#solutions-it' },
]

const UNIT_NAMES: Partial<Record<GroupId, string>> = {
  academie: 'Nextinotech Académie',
  conseil: 'Nextinotech Conseil',
  digital: 'Nextinotech Digital',
}

const TOOLS_ITEMS = [
  { label: 'Dimensionnement entrepôt', href: '/outils/dimensionnement-entrepot', icon: IconRuler2 },
  { label: 'Coût global entrepôt', href: '/outils/cout-global-entrepot', icon: IconCalculator },
  { label: "Productivité engins & main d'œuvre", href: '/outils/productivite-engins-main-doeuvre', icon: IconGauge },
  { label: 'Démo WMS', href: '/demo/wms', icon: IconBuildingWarehouse },
  { label: 'Démo TMS', href: '/demo/tms', icon: IconTruck },
  { label: 'Démo APS', href: '/demo/aps', icon: IconChartLine },
]

const CABINET_ITEMS: SimpleItem[] = [
  { label: 'À propos', href: '/a-propos' },
  { label: 'Références', href: '/references' },
  { label: 'Baromètre Supply Chain 2027', href: '/barometre-supply-chain-maroc' },
  { label: 'FAQ', href: '/faq' },
]

// Anglais (27/09/2026) : mêmes destinations (hrefs français — voir
// src/i18n/locale.tsx : useLocale().href() ne préfixe /en que pour les pages
// déjà traduites, aujourd'hui seulement l'accueil), labels traduits.
const ACADEMIE_ITEMS_EN: SimpleItem[] = [
  { label: 'Our Training Programs', href: '/formation' },
  { label: 'Training Engineering', href: '/ingenierie-formation' },
  { label: 'Catalog by Profession', href: '/ingenierie-formation/catalogue' },
]

const CONSEIL_ITEMS_EN: SimpleItem[] = [
  { label: 'Diagnosis & Consulting', href: '/conseil' },
  { label: 'DDMRP', href: '/conseil' },
  { label: 'Part-Time Supply Chain Direction', href: '/direction-supply-chain-temps-partage' },
  { label: 'AEO Status & Customs Regimes', href: '/accompagnement-oea' },
  { label: 'Inventory Pack', href: '/prestations#pack-inventaire' },
  { label: 'Value-Added Logistics Services', href: '/prestations#services-valeur-ajoutee' },
]

const DIGITAL_ITEMS_EN: SimpleItem[] = [
  { label: 'Control Tower (WMS · TMS · IMS · AMS · IoT · AI)', href: '/control-tower' },
  { label: 'Systems Integration', href: '/prestations#solutions-it' },
]

const UNIT_NAMES_EN: Partial<Record<GroupId, string>> = {
  academie: 'Nextinotech Academy',
  conseil: 'Nextinotech Consulting',
  digital: 'Nextinotech Digital',
}

const TOOLS_ITEMS_EN = [
  { label: 'Warehouse Sizing', href: '/outils/dimensionnement-entrepot', icon: IconRuler2 },
  { label: 'Total Warehouse Cost', href: '/outils/cout-global-entrepot', icon: IconCalculator },
  { label: 'Equipment & Labor Productivity', href: '/outils/productivite-engins-main-doeuvre', icon: IconGauge },
  { label: 'WMS Demo', href: '/demo/wms', icon: IconBuildingWarehouse },
  { label: 'TMS Demo', href: '/demo/tms', icon: IconTruck },
  { label: 'APS Demo', href: '/demo/aps', icon: IconChartLine },
]

const CABINET_ITEMS_EN: SimpleItem[] = [
  { label: 'About', href: '/a-propos' },
  { label: 'References', href: '/references' },
  { label: 'FAQ', href: '/faq' },
]

const NAV_ENTRIES_EN: NavEntry[] = [
  { kind: 'dropdown', id: 'conseil', label: 'Consulting' },
  { kind: 'dropdown', id: 'academie', label: 'Academy' },
  { kind: 'dropdown', id: 'digital', label: 'Digital' },
  { kind: 'dropdown', id: 'cabinet', label: 'Firm' },
  { kind: 'link', id: 'carriere', label: 'Careers', href: '/carriere' },
  { kind: 'link', id: 'ressources', label: 'Resources', href: '/blog' },
]

type GroupId = 'academie' | 'conseil' | 'digital' | 'cabinet'

// Les 3 unités métier en tête, le conseil d'abord puis la formation (mission
// principale du cabinet, 29/12/2026), puis Cabinet, Carrière et Ressources en accès secondaires.
type NavEntry =
  | { kind: 'dropdown'; id: GroupId; label: string }
  | { kind: 'link'; id: 'carriere' | 'ressources'; label: string; href: string }

const NAV_ENTRIES: NavEntry[] = [
  { kind: 'dropdown', id: 'conseil', label: 'Conseil' },
  { kind: 'dropdown', id: 'academie', label: 'Académie' },
  { kind: 'dropdown', id: 'digital', label: 'Digital' },
  { kind: 'dropdown', id: 'cabinet', label: 'Cabinet' },
  { kind: 'link', id: 'carriere', label: 'Carrière', href: '/carriere' },
  { kind: 'link', id: 'ressources', label: 'Ressources', href: '/blog' },
]

function SimpleList({ items, onNavigate }: { items: SimpleItem[]; onNavigate: () => void }) {
  const { tr, href } = useLocale()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minWidth: 220 }}>
      {items.map((item) =>
        item.disabled ? (
          <span
            key={item.label}
            style={{
              padding: '0.75rem 1.25rem',
              fontSize: '0.85rem',
              color: 'rgba(27,53,84,0.32)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            {item.label}
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'rgba(27,53,84,0.28)' }}>
              {tr('Bientôt', 'Soon')}
            </span>
          </span>
        ) : (
          <Link
            key={item.label}
            to={href(item.href)}
            onClick={onNavigate}
            style={{
              padding: '0.75rem 1.25rem',
              fontSize: '0.85rem',
              color: 'var(--navy)',
              textDecoration: 'none',
              transition: 'background 0.15s, color 0.15s',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(47,111,181,0.06)'; (e.currentTarget as HTMLElement).style.color = 'var(--blue-bright)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'var(--navy)' }}
          >
            {item.label}
          </Link>
        )
      )}
    </div>
  )
}

function ToolsGrid({ onNavigate }: { onNavigate: () => void }) {
  const { locale, href } = useLocale()
  const items = locale === 'en' ? TOOLS_ITEMS_EN : TOOLS_ITEMS
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', minWidth: 480, padding: '0.5rem' }}>
      {items.map(({ label, href: itemHref, icon: Icon }) => (
        <Link
          key={label}
          to={href(itemHref)}
          onClick={onNavigate}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            padding: '1.25rem 1rem',
            textDecoration: 'none',
            border: '1px solid rgba(27,53,84,0.08)',
            transition: 'background 0.15s, border-color 0.15s',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement
            el.style.background = 'rgba(47,111,181,0.06)'
            el.style.borderColor = 'rgba(47,111,181,0.3)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement
            el.style.background = 'transparent'
            el.style.borderColor = 'rgba(27,53,84,0.08)'
          }}
        >
          <Icon size={22} stroke={1.6} color="var(--blue-bright)" />
          <span style={{ fontSize: '0.78rem', color: 'var(--navy)', lineHeight: 1.35 }}>{label}</span>
        </Link>
      ))}
    </div>
  )
}

function NavGroup({ id, label, active, openId, setOpenId }: { id: GroupId; label: string; active: boolean; openId: GroupId | null; setOpenId: Dispatch<SetStateAction<GroupId | null>> }) {
  const { locale, tr } = useLocale()
  const isOpen = openId === id
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const unitNames = locale === 'en' ? UNIT_NAMES_EN : UNIT_NAMES

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }
  const scheduleClose = () => {
    cancelClose()
    // Ne ferme que si ce menu est toujours celui ouvert : en passant d'un menu
    // au suivant, le minuteur du précédent refermait le nouveau.
    closeTimer.current = setTimeout(() => setOpenId((cur) => (cur === id ? null : cur)), 160)
  }

  return (
    <li
      style={{ position: 'relative' }}
      onMouseEnter={() => { cancelClose(); setOpenId(id) }}
      onMouseLeave={scheduleClose}
    >
      <button
        onClick={() => setOpenId(isOpen ? null : id)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.35rem',
          fontSize: '0.85rem',
          fontWeight: 500,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          color: active || isOpen ? 'var(--blue-bright)' : 'var(--mid)',
          background: 'none',
          border: 'none',
          padding: '4px 0',
          cursor: 'pointer',
          transition: 'color 0.2s',
        }}
      >
        {label}
        <IconChevronDown size={14} stroke={2} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              top: 'calc(100% + 1.25rem)',
              left: 0,
              background: '#ffffff',
              border: '1px solid rgba(27,53,84,0.1)',
              boxShadow: '0 20px 50px rgba(10,20,32,0.14)',
              zIndex: 120,
            }}
          >
            {unitNames[id] && (
              <div style={{ padding: '1rem 1.25rem 0.25rem', fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--mid)' }}>
                {unitNames[id]}
              </div>
            )}
            <SimpleList
              items={
                locale === 'en'
                  ? (id === 'academie' ? ACADEMIE_ITEMS_EN
                    : id === 'conseil' ? CONSEIL_ITEMS_EN
                    : id === 'digital' ? DIGITAL_ITEMS_EN
                    : CABINET_ITEMS_EN)
                  : (id === 'academie' ? ACADEMIE_ITEMS
                    : id === 'conseil' ? CONSEIL_ITEMS
                    : id === 'digital' ? DIGITAL_ITEMS
                    : CABINET_ITEMS)
              }
              onNavigate={() => setOpenId(null)}
            />
            {id === 'digital' && (
              <>
                <div style={{ padding: '0.75rem 1.25rem 0', fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'rgba(27,53,84,0.45)' }}>
                  {tr('Simulateurs & démos gratuits', 'Free simulators & demos')}
                </div>
                <ToolsGrid onNavigate={() => setOpenId(null)} />
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

function NavLinkItem({ label, href: linkHref, active }: { label: string; href: string; active: boolean }) {
  const { href } = useLocale()
  return (
    <li>
      <Link
        to={href(linkHref)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          fontSize: '0.85rem',
          fontWeight: 500,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          color: active ? 'var(--blue-bright)' : 'var(--mid)',
          textDecoration: 'none',
          padding: '4px 0',
          transition: 'color 0.2s',
        }}
      >
        {label}
      </Link>
    </li>
  )
}

// Sélecteur de langue FR/EN — bascule vers l'équivalent de la page courante
// si une traduction existe, sinon vers l'accueil de la langue cible (voir
// switchLocaleHref, src/i18n/locale.tsx : jamais de lien mort).
function LanguageSwitch({ pathname }: { pathname: string }) {
  const { locale } = useLocale()
  const target = switchLocaleHref(pathname)
  return (
    <Link
      to={target}
      aria-label={locale === 'en' ? 'Switch to French' : 'Passer en anglais'}
      style={{
        fontFamily: 'DM Mono, monospace',
        fontSize: '0.72rem',
        letterSpacing: '0.05em',
        color: 'var(--mid)',
        textDecoration: 'none',
        border: '1px solid rgba(27,53,84,0.18)',
        padding: '0.35rem 0.6rem',
        transition: 'color 0.2s, border-color 0.2s',
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--blue-bright)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--blue-bright)' }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--mid)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(27,53,84,0.18)' }}
    >
      {locale === 'en' ? 'FR' : 'EN'}
    </Link>
  )
}

export default function Nav() {
  const { pathname } = useLocation()
  const { menuOpen, setMenuOpen } = useMobileMenu()
  const { locale, tr, href } = useLocale()
  const navEntries = locale === 'en' ? NAV_ENTRIES_EN : NAV_ENTRIES

  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [openGroup, setOpenGroup] = useState<GroupId | null>(null)
  const navRef = useRef<HTMLElement>(null)

  const handleScroll = useCallback(() => {
    const y = window.scrollY
    setScrolled(y > 40)
    const docH = document.documentElement.scrollHeight - window.innerHeight
    setProgress(docH > 0 ? (y / docH) * 100 : 0)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenGroup(null)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const frPathname = toFrenchPath(pathname)
  const groupActive = (id: GroupId) => {
    if (id === 'academie') return frPathname === '/formation' || frPathname.startsWith('/formation-') || frPathname.startsWith('/formation/') || frPathname.startsWith('/ingenierie-formation') || frPathname.startsWith('/evenements/')
    if (id === 'conseil') return frPathname === '/conseil' || frPathname === '/services' || frPathname === '/prestations' || frPathname === '/direction-supply-chain-temps-partage' || frPathname === '/directeur-logistique-mi-temps' || frPathname === '/directeur-achats-mi-temps' || frPathname === '/dsc-vs-recrutement-cdi' || frPathname === '/accompagnement-oea'
    if (id === 'digital') return frPathname === '/control-tower' || frPathname.startsWith('/outils') || frPathname.startsWith('/demo') || frPathname.startsWith('/solutions/')
    if (id === 'cabinet') return frPathname === '/a-propos' || frPathname === '/references' || frPathname === '/barometre-supply-chain-maroc' || frPathname === '/faq'
    return false
  }

  const linkActive = (id: 'carriere' | 'ressources') => {
    if (id === 'carriere') return pathname === '/carriere'
    if (id === 'ressources') return pathname === '/blog'
    return false
  }

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />

      <motion.nav
        ref={navRef}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.25rem var(--sp-x)',
          background: scrolled ? 'rgba(245,243,238,0.96)' : 'rgba(245,243,238,0.92)',
          backdropFilter: 'blur(20px) saturate(1.5)',
          borderBottom: '1px solid var(--border)',
          boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.08)' : 'none',
          transition: 'background 0.5s ease, border-color 0.5s ease, box-shadow 0.3s ease',
        }}
      >
        {/* Logo */}
        <Link
          to={href('/')}
          style={{
            textDecoration: 'none',
            zIndex: 110,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLElement).style.opacity = '0.8')}
          onMouseLeave={e => ((e.currentTarget as HTMLElement).style.opacity = '1')}
        >
          <img
            src="/logo-lockup.webp"
            alt="Nextinotech"
            width={300}
            height={99}
            style={{ height: 34, width: 'auto', display: 'block' }}
          />
        </Link>

        {/* Desktop nav — groupes déroulants */}
        <ul className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2.25rem', listStyle: 'none' }}>
          {navEntries.map((entry) =>
            entry.kind === 'dropdown' ? (
              <NavGroup key={entry.id} id={entry.id} label={entry.label} active={groupActive(entry.id)} openId={openGroup} setOpenId={setOpenGroup} />
            ) : (
              <NavLinkItem key={entry.id} label={entry.label} href={entry.href} active={linkActive(entry.id)} />
            )
          )}
          <li>
            <LanguageSwitch pathname={pathname} />
          </li>
          <li>
            <Link
              to={href('/contact')}
              style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: 'var(--paper)',
                background: 'var(--ink)',
                textDecoration: 'none',
                padding: '0.6rem 1.4rem',
                borderRadius: '2px',
                transition: 'background 0.5s, color 0.5s',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.background = 'var(--blue-bright)'
                el.style.color = '#0e1f30'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.background = 'var(--ink)'
                el.style.color = 'var(--paper)'
              }}
            >
              {tr('Contact', 'Contact')}
            </Link>
          </li>
        </ul>
      </motion.nav>

      {/* Mobile overlay — les 3 unités métier, Cabinet, puis liens directs
          Carrière / Ressources / Contact. La barre d'onglets mobile
          (MobileTabBar.tsx) donne en plus un accès direct à l'Académie, au
          Conseil et aux outils de Nextinotech Digital. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed', inset: 0,
              background: 'var(--paper)',
              zIndex: 190,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start', // centrage par marges auto ci-dessous : un contenu plus haut que l'écran reste accessible en défilant
              padding: '2rem 3rem',
              overflowY: 'auto',
            }}
          >
            <nav style={{ marginBottom: '2.5rem', marginTop: 'auto' }}>
              <Link
                to={href('/contact')}
                className="mobile-nav-item"
                onClick={() => setMenuOpen(false)}
                style={{ display: 'block', textDecoration: 'none', color: 'var(--blue-bright)', marginBottom: '2.5rem' }}
              >
                {tr('Contact →', 'Contact →')}
              </Link>

              {/* Les 3 unités métier, chacune avec sa section, puis Cabinet.
                  Les simulateurs et démos de Nextinotech Digital restent
                  accessibles par l'onglet "Digital" de la barre mobile. */}
              {(locale === 'en'
                ? [
                    ['Nextinotech Academy', ACADEMIE_ITEMS_EN],
                    ['Nextinotech Consulting', CONSEIL_ITEMS_EN],
                    ['Nextinotech Digital', DIGITAL_ITEMS_EN],
                  ] as const
                : [
                    ['Nextinotech Académie', ACADEMIE_ITEMS],
                    ['Nextinotech Conseil', CONSEIL_ITEMS],
                    ['Nextinotech Digital', DIGITAL_ITEMS],
                  ] as const
              ).map(([unit, items]) => (
                <div key={unit} style={{ marginBottom: '2rem' }}>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'rgba(27,53,84,0.4)', marginBottom: '0.75rem' }}>
                    {unit}
                  </div>
                  {items.map(({ label, href: itemHref }, i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, x: 32 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
                    >
                      <Link to={href(itemHref)} className="mobile-nav-item" onClick={() => setMenuOpen(false)} style={{ display: 'block', textDecoration: 'none' }}>
                        {label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              ))}

              <div style={{ marginBottom: '2rem' }}>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'rgba(27,53,84,0.4)', marginBottom: '0.75rem' }}>
                  {tr('Cabinet', 'Firm')}
                </div>
                {(locale === 'en' ? CABINET_ITEMS_EN : CABINET_ITEMS).map(({ label, href: itemHref }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
                  >
                    <Link to={href(itemHref)} className="mobile-nav-item" onClick={() => setMenuOpen(false)} style={{ display: 'block', textDecoration: 'none' }}>
                      {label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Carrière et Ressources : liens directs (la FAQ est dans Cabinet). */}
              {(locale === 'en'
                ? [{ label: 'Careers', href: '/carriere' }, { label: 'Resources', href: '/blog' }]
                : [{ label: 'Carrière', href: '/carriere' }, { label: 'Ressources', href: '/blog' }]
              ).map(({ label, href: itemHref }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + (CABINET_ITEMS.length + i) * 0.06 }}
                >
                  <Link to={href(itemHref)} className="mobile-nav-item" onClick={() => setMenuOpen(false)} style={{ display: 'block', textDecoration: 'none' }}>
                    {label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                style={{ marginTop: '1.5rem' }}
              >
                <Link
                  to={switchLocaleHref(pathname)}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: 'inline-block',
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.75rem',
                    letterSpacing: '0.04em',
                    color: 'var(--mid)',
                    textDecoration: 'none',
                    border: '1px solid rgba(27,53,84,0.18)',
                    padding: '0.5rem 0.9rem',
                  }}
                >
                  {locale === 'en' ? 'Français (FR)' : 'English (EN)'}
                </Link>
              </motion.div>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '0.72rem',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                color: 'rgba(27,53,84,0.35)',
                display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: 'auto',
              }}
            >
              <span>Nextinotech</span>
              <span>◆</span>
              <span>{tr('Casablanca, Maroc', 'Casablanca, Morocco')}</span>
              <span>◆</span>
              <span>{tr('DDMRP Certifié', 'DDMRP Certified')}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
