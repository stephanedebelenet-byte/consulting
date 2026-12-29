// index.css est importé par src/main.tsx (point d'entrée client). Ne pas le
// réimporter ici : App est aussi chargé par vite.config.ts pour le rendu SSR
// statique, et le chargeur de config Vite ne sait pas lire un import CSS.
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Layout from './components/Layout'
import { LocaleProvider, type Locale } from './i18n/locale'
import HomePage from './pages/HomePage'
import ConseilPage from './pages/ConseilPage'
import DiagnosticPage from './pages/DiagnosticPage'
import PrestationsPage from './pages/PrestationsPage'
import ServicesRedirect from './components/ServicesRedirect'
import ReferencesPage from './pages/ReferencesPage'
import FormationPage from './pages/FormationPage'
import FormationRLPage from './pages/FormationRLPage'
import FormationImportPage from './pages/FormationImportPage'
import FormationVillePage from './pages/FormationVillePage'
import { VILLES } from './data/villesFormation'
import FormationProgrammePage from './pages/FormationProgrammePage'
import AProposPage from './pages/AProposPage'
import BlogPage from './pages/BlogPage'
import EvenementPage from './pages/EvenementPage'
import MarquageTracabilitePage from './pages/MarquageTracabilitePage'
import CarteNfcPage from './pages/CarteNfcPage'
import ContactPage from './pages/ContactPage'
import ConfidentialitePage from './pages/ConfidentialitePage'
import DimensionnementEntrepotPage from './pages/DimensionnementEntrepotPage'
import ProductiviteEnginsPage from './pages/ProductiviteEnginsPage'
import CoutGlobalEntrepotPage from './pages/CoutGlobalEntrepotPage'
import FaqPage from './pages/FaqPage'
import PostePage from './pages/PostePage'
import MissionsPage from './pages/MissionsPage'
import MissionPage from './pages/MissionPage'
import DemoWmsPage from './pages/DemoWmsPage'
import DemoTmsPage from './pages/DemoTmsPage'
import DemoApsPage from './pages/DemoApsPage'
import CarrierePage from './pages/CarrierePage'
import DirecteurLogistiqueMiTempsPage from './pages/DirecteurLogistiqueMiTempsPage'
import DirecteurAchatsMiTempsPage from './pages/DirecteurAchatsMiTempsPage'
import DirectionSCTempsPartagePage from './pages/DirectionSCTempsPartagePage'
import BarometrePage from './pages/BarometrePage'
import DscVsRecrutementCdiPage from './pages/DscVsRecrutementCdiPage'
import AccompagnementOeaPage from './pages/AccompagnementOeaPage'
import IngenierieFormationPage from './pages/IngenierieFormationPage'
import CatalogueMetiersPage from './pages/CatalogueMetiersPage'
import ControlTowerPage from './pages/ControlTowerPage'
import NotFoundPage from './pages/NotFoundPage'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
}

function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  // /blog et /blog/<slug> partagent une clé : ouvrir ou fermer un article
  // change l'URL sans remonter la page (pas de transition, pas de rechargement
  // des 512 articles). Les autres pages gardent une clé par adresse.
  const routeKey = location.pathname.startsWith('/blog') ? '/blog' : location.pathname
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={routeKey}>
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/en" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/conseil" element={<PageTransition><ConseilPage /></PageTransition>} />
        <Route path="/diagnostic-supply-chain" element={<PageTransition><DiagnosticPage /></PageTransition>} />
        <Route path="/en/consulting" element={<PageTransition><ConseilPage /></PageTransition>} />
        <Route path="/prestations" element={<PageTransition><PrestationsPage /></PageTransition>} />
        <Route path="/en/services" element={<PageTransition><PrestationsPage /></PageTransition>} />
        <Route path="/control-tower" element={<PageTransition><ControlTowerPage /></PageTransition>} />
        <Route path="/en/control-tower" element={<PageTransition><ControlTowerPage /></PageTransition>} />
        <Route path="/services" element={<ServicesRedirect />} />
        <Route path="/barometre-supply-chain-maroc" element={<PageTransition><BarometrePage /></PageTransition>} />
        <Route path="/references" element={<PageTransition><ReferencesPage /></PageTransition>} />
        <Route path="/formation" element={<PageTransition><FormationPage /></PageTransition>} />
        <Route path="/en/training" element={<PageTransition><FormationPage /></PageTransition>} />
        {/* Le canon (sitemap.xml, llms.txt, liens internes) utilise l'URL avec
            slash final ; on enregistre les deux formes pour ne rien casser. */}
        <Route path="/formation-rl" element={<PageTransition><FormationRLPage /></PageTransition>} />
        <Route path="/formation-rl/" element={<PageTransition><FormationRLPage /></PageTransition>} />
        <Route path="/formation-import" element={<PageTransition><FormationImportPage /></PageTransition>} />
        <Route path="/formation-import/" element={<PageTransition><FormationImportPage /></PageTransition>} />
        {/* Une route par ville : React Router 6 ne sait pas lire un paramètre
            collé à du texte (« /formation-logistique-:ville » ne correspondait
            à rien et servait la page 404, en SSR comme dans le navigateur). */}
        {VILLES.map((v) => (
          <Route key={v.slug} path={`/formation-logistique-${v.slug}`} element={<PageTransition><FormationVillePage slug={v.slug} /></PageTransition>} />
        ))}
        <Route path="/formation/:programme" element={<PageTransition><FormationProgrammePage /></PageTransition>} />
        <Route path="/a-propos" element={<PageTransition><AProposPage /></PageTransition>} />
        <Route path="/en/about" element={<PageTransition><AProposPage /></PageTransition>} />
        <Route path="/blog" element={<PageTransition><BlogPage /></PageTransition>} />
        <Route path="/blog/page/:page" element={<PageTransition><BlogPage /></PageTransition>} />
        <Route path="/blog/:slug" element={<PageTransition><BlogPage /></PageTransition>} />
        <Route path="/evenements/:slug" element={<PageTransition><EvenementPage /></PageTransition>} />
        <Route path="/solutions/marquage-et-tracabilite" element={<PageTransition><MarquageTracabilitePage /></PageTransition>} />
        <Route path="/solutions/carte-visite-digitale-nfc" element={<PageTransition><CarteNfcPage /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
        <Route path="/en/contact" element={<PageTransition><ContactPage /></PageTransition>} />
        <Route path="/confidentialite" element={<PageTransition><ConfidentialitePage /></PageTransition>} />
        <Route path="/outils/dimensionnement-entrepot" element={<PageTransition><DimensionnementEntrepotPage /></PageTransition>} />
        <Route path="/outils/productivite-engins-main-doeuvre" element={<PageTransition><ProductiviteEnginsPage /></PageTransition>} />
        <Route path="/outils/cout-global-entrepot" element={<PageTransition><CoutGlobalEntrepotPage /></PageTransition>} />
        <Route path="/faq" element={<PageTransition><FaqPage /></PageTransition>} />
        <Route path="/demo/wms" element={<PageTransition><DemoWmsPage /></PageTransition>} />
        <Route path="/demo/tms" element={<PageTransition><DemoTmsPage /></PageTransition>} />
        <Route path="/demo/aps" element={<PageTransition><DemoApsPage /></PageTransition>} />
        <Route path="/carriere" element={<PageTransition><CarrierePage /></PageTransition>} />
        <Route path="/carriere/:poste" element={<PageTransition><PostePage /></PageTransition>} />
        <Route path="/directeur-logistique-mi-temps" element={<PageTransition><DirecteurLogistiqueMiTempsPage /></PageTransition>} />
        <Route path="/directeur-achats-mi-temps" element={<PageTransition><DirecteurAchatsMiTempsPage /></PageTransition>} />
        <Route path="/direction-supply-chain-temps-partage" element={<PageTransition><DirectionSCTempsPartagePage /></PageTransition>} />
        <Route path="/dsc-vs-recrutement-cdi" element={<PageTransition><DscVsRecrutementCdiPage /></PageTransition>} />
        <Route path="/missions" element={<PageTransition><MissionsPage /></PageTransition>} />
        <Route path="/missions/:mission" element={<PageTransition><MissionPage /></PageTransition>} />
        <Route path="/accompagnement-oea" element={<PageTransition><AccompagnementOeaPage /></PageTransition>} />
        <Route path="/ingenierie-formation" element={<PageTransition><IngenierieFormationPage /></PageTransition>} />
        <Route path="/ingenierie-formation/catalogue" element={<PageTransition><CatalogueMetiersPage /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  )
}

// Arbre de composants indépendant du routeur, réutilisé côté client
// (BrowserRouter, ci-dessous) et côté build pour le rendu SSR statique des
// pages "app" (StaticRouter, voir renderAppRoute dans vite.config.ts — le
// chantier qui corrige le <body> vide de ces pages pour les crawlers qui
// n'exécutent pas de JS, voir audit GEO du 25/09/2026).
export function AppRoutes() {
  const { pathname } = useLocation()
  // Anglais (27/09/2026) : locale dérivée du préfixe d'URL /en, jamais d'un
  // choix de navigateur ou d'un cookie — chaque langue a sa propre adresse
  // indexable (SEO), voir src/i18n/locale.tsx. '/en' et '/en/' visent la même
  // page que '/'. Englobe Layout (Nav/Footer/MobileTabBar en dépendent aussi).
  const locale: Locale = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'fr'
  return (
    <LocaleProvider locale={locale}>
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </LocaleProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
