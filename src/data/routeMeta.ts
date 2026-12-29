import { BLOG_PAGE_COUNT, blogPagePath } from './blogPagination.ts'
// Source unique des méta-données par route, consommée par le plugin de prérendu
// (vite.config.ts) pour injecter <title>, meta description, canonical, OG et
// JSON-LD dans un fichier HTML statique par page — et pour générer le sitemap
// (voir generateSitemapXML dans vite.config.ts). Module pur (aucun React).
//
// `isOffer` marque une page qui vend un service réel (à distinguer des pages
// utilitaires/légales) : le script scripts/check-seo-consistency.mjs vérifie
// qu'elle est bien référencée par son URL dans public/llms.txt et
// public/llms-full.txt, pour qu'aucune offre ne soit oubliée de ces fichiers.
// `hidden` marque une page volontairement absente de la navigation et des
// fichiers llms.txt (voir audit UI/UX — vente indirecte par le contenu) :
// le contrôle de complétude l'ignore sciemment au lieu de la signaler.

import { VILLES, buildVilleSchema } from './villesFormation.ts'
import { POSTES, buildPosteSchema } from './postes.ts'
import { MISSIONS, FAMILLES, missionsDe, buildMissionSchema, missionDescription, missionTitle } from './missions.ts'
import { PROGRAMMES, buildProgrammeSchema, programmesSchema, buildProgrammesSchema, rlCourseSchema, importCourseSchema, catalogueMeta } from './formations.ts'
import { PROGRAMMES_EN, FAQ_EN } from './formationsEn.ts'
import { generateFAQSchema } from '../utils/seoData.ts'
import { PAGE_FAQ, INGENIERIE_FAQ } from './pageFaq.ts'
import { OFFER_TIERS, CONTROL_TOWER_FAQ, CONTROL_TOWER_VIDEO, CONTROL_TOWER_SCREENS, OFFER_TIERS_EN, CONTROL_TOWER_FAQ_EN, CONTROL_TOWER_VIDEO_EN, CONTROL_TOWER_SCREENS_EN } from './controlTower.ts'

export interface PrerenderRoute {
  path: string
  title: string
  description: string
  jsonLd?: unknown[]
  /** Sitemap : 0 à 1, défaut 0.6 si omis. */
  priority?: number
  /** Sitemap : défaut 'monthly' si omis. */
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  /** Sitemap : date ISO (YYYY-MM-DD). Défaut = date du build si omis. */
  lastmod?: string
  /** Page vendant un service réel — doit être référencée dans llms.txt/llms-full.txt. */
  isOffer?: boolean
  /** Page volontairement hors navigation et hors llms.txt — exclue du contrôle isOffer. */
  hidden?: boolean
  /**
   * HTML de contenu à injecter dans <div id="root"> lors du prérendu (voir
   * renderRoute dans vite.config.ts). Actuellement utilisé uniquement pour
   * les articles de blog (corps Markdown converti via parseMarkdown) — les
   * pages "app" n'ont pas encore d'équivalent, voir chantier 2 (rendu React
   * complet). Sans ce champ, la page prérendue garde un <body> vide : c'est
   * la cause du blocage d'indexation identifié le 22/09/2026.
   */
  bodyHtml?: string
  /**
   * Anglais (27/09/2026) : chemin de la même page dans l'autre langue, pour
   * la paire de balises hreflang réciproques (voir renderRoute, vite.config.ts).
   * Ex. sur '/', altPath: '/en' ; sur '/en', altPath: '/'.
   */
  altPath?: string
}

const SUFFIX = ' | Nextinotech'

// Longueurs maximales affichées sans troncature dans les résultats Google
// (audit SEO du 25/09/2026). Vérifiées au build par check-seo-consistency.mjs.
export const MAX_TITLE = 60
export const MAX_DESCRIPTION = 160

// Le suffixe de marque n'est gardé que s'il tient dans MAX_TITLE : la marque
// figure déjà dans og:site_name et le JSON-LD, inutile de faire tronquer le
// titre pour elle.
// Réécritures ciblées des <title> / meta description qui dépassaient les
// limites même sans suffixe (audit SEO du 25/09/2026). N'affecte que les
// balises <head> : les textes visibles des pages (villesFormation.ts,
// formations.ts...) restent inchangés.
const SEO_OVERRIDES: Record<string, { title?: string; description?: string }> = {
  '/': {
    title: 'Conseil & Formation Supply Chain au Maroc | Nextinotech',
    description: 'Cabinet indépendant de conseil et formation Supply Chain, Logistique et Achats au Maroc : diagnostic, stocks et DDMRP, schéma logistique, AMOA WMS/TMS.',
  },
  '/conseil': {
    title: 'Cabinet de conseil logistique et supply chain au Maroc',
    description: 'Nextinotech accompagne les PME et ETI au Maroc : audit logistique, optimisation des stocks, planification et choix ou déploiement WMS.',
  },
  '/prestations': {
    description: "Prestations logistiques au Maroc : inventaires d'entrepôt, co-packing, étiquetage, kitting, palettisation et Control Tower (WMS, TMS, IoT, IA).",
  },
  '/control-tower': {
    title: 'Nextinotech Digital : Control Tower WMS, TMS, IoT, IA',
    description: 'Pilotez votre supply chain en temps réel : WMS, TMS, IMS, AMS, IoT et IA réunis dans une tour de contrôle. Offre en 3 paliers, formation et conseil.',
  },
  '/blog': {
    description: 'Articles Supply Chain, Logistique et Achats au Maroc : métiers et salaires, DDMRP, S&OP, Lean, douane, IA, e-commerce et secteurs clés.',
  },
  '/contact': { title: 'Contact — Conseil & Formation Supply Chain, Casablanca' },
  '/carriere': {
    title: 'Carrière Supply Chain au Maroc : Métiers et Compétences',
    description: 'Construire sa carrière Supply Chain, Logistique et Achats au Maroc : métiers, compétences recherchées, salaires, plan de développement et formations.',
  },
  '/formation': {
    title: 'Formations supply chain et logistique au Maroc',
    description: 'Formez vos équipes en logistique, stocks, S&OP ou DDMRP. Sessions interentreprises à Casablanca et formations sur site partout au Maroc.',
  },
  '/formation/gestion-stocks-approvisionnements': { title: 'Formation Gestion Stocks & Approvisionnements au Maroc' },
  '/formation/prevision-demande-approvisionnements': { title: 'Formation Prévision et Approvisionnement au Maroc' },
  '/formation/power-bi-logistique-supply-chain': { title: 'Formation Power BI Logistique au Maroc' },
  '/formation/logistique-chaine-froid-produits-sensibles': { title: 'Formation Logistique Chaîne du Froid au Maroc' },
  '/formation/transport-routier-couts-performance': { title: 'Formation Transport Routier au Maroc' },
  '/formation/qualite-donnees-reference-supply-chain': { title: 'Formation Qualité des Données Supply Chain' },
  '/formation-rl': {
    description: 'Formation Responsable Logistique à Casablanca : 1 journée intensive, 1 500 MAD tout inclus. Stocks, transport, KPI, WMS/TMS. Financement CSF / GIAC.',
  },
  '/dsc-vs-recrutement-cdi': {
    description: 'Coût réel, délai, engagement, résultat : le comparatif chiffré entre recruter un Directeur Supply Chain en CDI et un mandat à temps partagé.',
  },
  '/accompagnement-oea': {
    title: 'Accompagnement Statut OEA au Maroc | Nextinotech',
    description: "Obtenez le statut OEA auprès de l'ADII : diagnostic, mise en conformité, dossier de candidature, audit à blanc et coaching le jour de l'audit.",
  },
  '/evenements/formation-ou-consulting-quelle-approche': {
    title: 'Webinaire — Formation ou Consulting, Quelle Approche ?',
  },
  '/ingenierie-formation': {
    title: 'Ingénierie de Formation au Maroc — Plan & Financement',
    description: 'Diagnostic des compétences, plan de formation chiffré et dossier de financement GIAC/OFPPT pour les entreprises logistique et supply chain au Maroc.',
  },
  '/ingenierie-formation/catalogue': {
    description: 'Catalogue des formations par métier : Supply Chain, Management, Finance, RH, Marketing, Production, Qualité, IA. Sans commission éditeur.',
  },
  '/formation-logistique-casablanca': {
    description: 'Formations logistique et supply chain à Casablanca : responsable logistique, WMS/TMS, achats, DDMRP. Présentiel et intra-entreprise, financement CSF/GIAC.',
  },
  '/formation-logistique-rabat': {
    description: 'Formations logistique et supply chain à Rabat et Kénitra : responsable logistique, S&OP, DDMRP, achats. Présentiel et intra, financement CSF/GIAC.',
  },
  '/formation-logistique-tanger': {
    description: 'Formations logistique et supply chain à Tanger : DDMRP, WMS/TMS, Lean, écosystème Tanger Med et automobile. Présentiel et intra, financement CSF/GIAC.',
  },
  '/formation-logistique-marrakech': {
    description: 'Formations logistique et supply chain à Marrakech : responsable logistique, fondamentaux, préparation de commandes. Présentiel et intra, CSF/GIAC.',
  },
  '/formation-logistique-agadir': {
    description: 'Formations logistique et supply chain à Agadir : S&OP, DDMRP, chaîne du froid, export et pêche du Souss-Massa. Présentiel et intra, CSF/GIAC.',
  },
  '/formation-logistique-fes': {
    description: 'Formations logistique et supply chain à Fès et Meknès : responsable logistique, Lean, fondamentaux, agro-industrie. Présentiel et intra, CSF/GIAC.',
  },
  '/formation/ia-supply-chain': { title: 'Formation IA Générative Supply Chain & Achats au Maroc' },
  '/formation/negociation-achats': { title: 'Formation Négociation Achats & Supply Chain au Maroc' },
  '/formation/maturite-logistique': { title: 'Formation Maturité Logistique au Maroc | Nextinotech' },
  '/formation/cursus-sc-distance': { title: 'Cursus Supply Chain Management 100% à Distance' },
}

function fitTitle(title: string): string {
  for (const s of [SUFFIX, ' — Nextinotech']) {
    if (title.length > MAX_TITLE && title.endsWith(s)) return title.slice(0, -s.length)
  }
  return title
}

const STATIC: PrerenderRoute[] = [
  {
    path: '/',
    title: 'Nextinotech — Conseil & Formation Supply Chain, Logistique et Achats au Maroc',
    description:
      "Cabinet indépendant de conseil et de formation en Supply Chain, Logistique et Achats au Maroc. Diagnostic, optimisation des stocks (DDMRP), schéma logistique, AMOA WMS/TMS, 39 formations. 20+ ans de terrain.",
    priority: 1.0,
    changefreq: 'monthly',
    lastmod: '2026-08-05',
    altPath: '/en',
  },
  {
    path: '/conseil',
    title: 'Conseil Supply Chain au Maroc — Diagnostic, Stocks, Achats, Schéma Logistique' + SUFFIX,
    description:
      "Conseil Supply Chain et Logistique pour PME et ETI marocaines : diagnostic, optimisation des stocks et DDMRP, performance achats, schéma logistique, cahiers des charges, IA & automatisation, AMOA.",
    priority: 0.9,
    changefreq: 'weekly',
    lastmod: '2026-11-11',
    isOffer: true,
    altPath: '/en/consulting',
  },
  {
    path: '/diagnostic-supply-chain',
    title: 'Audit logistique et diagnostic supply chain au Maroc',
    description: 'Identifiez les causes des ruptures, surstocks et retards. Diagnostic supply chain au Maroc dès 35 000 MAD HT, avec une feuille de route.',
    priority: 0.85,
    changefreq: 'monthly',
    lastmod: '2026-11-11',
    isOffer: true,
  },
  {
    path: '/prestations',
    title: 'Prestations Logistiques Opérationnelles au Maroc' + SUFFIX,
    description:
      "Pack Inventaire (entreprises et experts comptables — certification d'inventaire de fin d'exercice), services logistiques à valeur ajoutée (co-packing, fardelage, étiquetage, kitting, contrôle qualité, palettisation), et offre Control Tower (WMS, TMS, IMS, AMS, IoT, IA) pour piloter la supply chain en temps réel. Prestations opérationnelles pour entrepôts au Maroc.",
    priority: 0.85,
    changefreq: 'weekly',
    lastmod: '2026-09-22',
    isOffer: true,
    altPath: '/en/services',
  },
  {
    path: '/control-tower',
    title: 'Control Tower Supply Chain — WMS, TMS, IMS, AMS, IoT, IA' + SUFFIX,
    description:
      "Piloter votre supply chain en temps réel en intégrant WMS, TMS, IMS, AMS, IoT et IA dans une seule tour de contrôle. Offre en 3 paliers, formation des équipes et accompagnement conseil.",
    priority: 0.85,
    changefreq: 'weekly',
    lastmod: '2026-09-22',
    isOffer: true,
    altPath: '/en/control-tower',
  },
  {
    path: '/barometre-supply-chain-maroc',
    title: 'Baromètre Supply Chain Maroc 2027 | Nextinotech',
    description:
      'Enquête anonyme en 20 questions : service, stocks, coûts, IA et compétences. Comparez votre logistique aux autres entreprises du Maroc. Rapport gratuit.',
    priority: 0.7,
    changefreq: 'monthly',
    lastmod: '2026-12-29',
  },
  {
    path: '/references',
    title: 'Références & Missions — Renault, L’Oréal, Nestlé, OCP, DHL' + SUFFIX,
    description:
      "Plus de 110 missions de conseil et de formation Supply Chain au Maroc : Renault-Nissan, L’Oréal, Nestlé, Groupe Addoha, OCP, DHL, Huawei, J&J, P&G.",
    priority: 0.8,
    changefreq: 'monthly',
    lastmod: '2026-08-24',
  },
  {
    path: '/a-propos',
    title: 'À propos — Cabinet Supply Chain Indépendant au Maroc' + SUFFIX,
    description:
      "Nextinotech, cabinet indépendant de conseil et d’AMOA en Supply Chain dédié aux PME et ETI marocaines. 20+ ans d’expérience terrain, équipe certifiée DDMRP.",
    priority: 0.75,
    changefreq: 'monthly',
    lastmod: '2026-08-24',
    altPath: '/en/about',
  },
  {
    path: '/blog',
    title: 'Blog Supply Chain, Logistique & Achats au Maroc' + SUFFIX,
    description:
      "Plus de 300 articles sur la Supply Chain, la Logistique et les Achats au Maroc : formation, métiers et salaires, méthodes (DDMRP, S&OP, Lean), douane, IA, e-commerce, secteurs.",
    priority: 0.85,
    changefreq: 'weekly',
    lastmod: '2026-08-21',
  },
  {
    path: '/contact',
    title: 'Contact — Cabinet Conseil & Formation Supply Chain, Casablanca' + SUFFIX,
    description:
      "Contactez Nextinotech pour un diagnostic Supply Chain, une mission de conseil ou une formation. Échange sous 24h. Casablanca, Maroc — contact@nextinotech.com.",
    priority: 0.7,
    changefreq: 'monthly',
    lastmod: '2026-08-05',
    altPath: '/en/contact',
  },
  {
    path: '/carriere',
    title: 'Carrière en Supply Chain au Maroc — Métiers, Compétences, Évolution' + SUFFIX,
    description:
      "Construire sa carrière en Supply Chain, Logistique et Achats au Maroc : cartographie des métiers, compétences recherchées, salaires, plan de développement et formations.",
    priority: 0.75,
    changefreq: 'monthly',
    lastmod: '2026-08-24',
  },
  {
    path: '/faq',
    title: 'FAQ — Conseil & Formation Supply Chain au Maroc' + SUFFIX,
    description:
      "Réponses aux questions fréquentes sur le conseil Supply Chain, les formations, les tarifs, le financement (CSF / GIAC), les délais et les résultats attendus.",
    // Pas de FAQPage ici (audit du 27/09/2026) : cette page regroupe les FAQ
    // de /conseil et /formation, déjà balisées sur ces pages. Google demande de
    // ne baliser une question répétée qu'une seule fois sur le site ; la règle 14
    // de check-seo-consistency l'impose.
    priority: 0.75,
    changefreq: 'monthly',
    lastmod: '2026-08-24',
  },
  {
    path: '/confidentialite',
    title: 'Politique de Confidentialité' + SUFFIX,
    description:
      "Données collectées par le site Nextinotech, finalités, cookies, sous-traitants et vos droits au titre de la loi 09-08.",
    priority: 0.2,
    changefreq: 'yearly',
    lastmod: '2026-09-02',
  },
  {
    path: '/formation',
    title: catalogueMeta.title,
    description: catalogueMeta.description,
    jsonLd: [programmesSchema],
    priority: 0.95,
    changefreq: 'weekly',
    lastmod: '2026-11-11',
    isOffer: true,
    altPath: '/en/training',
  },
  {
    path: '/formation-rl',
    title: 'Formation Responsable Logistique — Casablanca' + SUFFIX,
    description:
      "Formation Responsable Logistique de référence au Maroc : 1 journée intensive à Casablanca, 1 500 MAD tout inclus. Fondamentaux, stocks, transport, KPI, WMS/TMS. Financement CSF / GIAC.",
    jsonLd: [rlCourseSchema],
    priority: 0.9,
    changefreq: 'weekly',
    lastmod: '2026-10-02',
    isOffer: true,
  },
  {
    path: '/formation-import',
    title: 'Formation Réussir sa Première Importation' + SUFFIX,
    description:
      "Formation import 1 jour à Casablanca pour porteurs de projet : prix de revient, fournisseurs, transport, douane, nomenclature, stockage. 1 500 MAD tout inclus.",
    jsonLd: [importCourseSchema],
    priority: 0.9,
    changefreq: 'weekly',
    lastmod: '2026-09-08',
    isOffer: true,
  },
  {
    path: '/directeur-logistique-mi-temps',
    title: 'Directeur Logistique à Temps Partagé au Maroc' + SUFFIX,
    description:
      "Direction opérationnelle de vos entrepôts, transport et flux physiques à temps partagé. Mandat 180k-550k MAD, opérationnel en 2 semaines. PME & ETI Maroc.",
    priority: 0.75,
    changefreq: 'monthly',
    lastmod: '2026-08-24',
    isOffer: true,
  },
  {
    path: '/directeur-achats-mi-temps',
    title: 'Directeur Achats à Temps Partagé au Maroc' + SUFFIX,
    description:
      "Sourcing, négociation fournisseurs et réduction des coûts d'achat à temps partagé. 11% d'économies chez Addoha. Mandat 180k-550k MAD, PME & ETI Maroc.",
    priority: 0.75,
    changefreq: 'monthly',
    lastmod: '2026-08-24',
    isOffer: true,
  },
  {
    path: '/direction-supply-chain-temps-partage',
    title: 'Direction Supply Chain à Temps Partagé au Maroc' + SUFFIX,
    description:
      "Direction supply chain à temps partagé pour PME et ETI marocaines. Mandat en 3 phases, 180k-550k MAD, opérationnel en 2 semaines — sans recrutement CDI.",
    priority: 0.8,
    changefreq: 'monthly',
    lastmod: '2026-08-24',
    isOffer: true,
  },
  {
    path: '/dsc-vs-recrutement-cdi',
    title: 'DSC en CDI ou Mandat à Temps Partagé ? Le Comparatif Complet' + SUFFIX,
    description:
      "Coût réel, délai de démarrage, engagement, résultat en sortie : le comparatif chiffré entre recruter un Directeur Supply Chain en CDI et un mandat à temps partagé.",
    priority: 0.7,
    changefreq: 'monthly',
    lastmod: '2026-08-24',
    isOffer: true,
  },
  {
    path: '/accompagnement-oea',
    title: 'Accompagnement Statut OEA (Opérateur Économique Agréé) au Maroc' + SUFFIX,
    description:
      "Cabinet d'accompagnement pour l'obtention du statut OEA — Simplifications Douanières — auprès de l'ADII. Diagnostic, mise en conformité, dossier de candidature, audit à blanc, coaching le jour de l'audit.",
    priority: 0.8,
    changefreq: 'monthly',
    lastmod: '2026-09-17',
    isOffer: true,
  },
  {
    path: '/outils/dimensionnement-entrepot',
    title: 'Simulateur de Dimensionnement d’Entrepôt' + SUFFIX,
    description:
      "Estimez la surface, le nombre d’emplacements et les allées de votre futur entrepôt à partir de vos volumes. Outil gratuit Nextinotech.",
    priority: 0.7,
    changefreq: 'monthly',
    lastmod: '2026-08-05',
  },
  {
    path: '/outils/productivite-engins-main-doeuvre',
    title: 'Simulateur de Productivité — Engins & Main-d’œuvre Entrepôt' + SUFFIX,
    description:
      "Calculez le nombre d’engins de manutention et de préparateurs nécessaires selon votre activité entrepôt. Outil gratuit Nextinotech.",
    priority: 0.7,
    changefreq: 'monthly',
    lastmod: '2026-08-05',
  },
  {
    path: '/outils/cout-global-entrepot',
    title: 'Simulateur de Coût Global d’Entrepôt' + SUFFIX,
    description:
      "Estimez le coût complet d’exploitation d’un entrepôt : loyer, main-d’œuvre, engins, énergie, système. Outil gratuit Nextinotech.",
    priority: 0.7,
    changefreq: 'monthly',
    lastmod: '2026-08-05',
  },
  {
    path: '/evenements/transformation-supply-chain-en-90-jours',
    title: 'Webinaire Gratuit — Transformation Supply Chain en 90 Jours' + SUFFIX,
    description:
      'Webinaire gratuit 45 min : transformation supply chain réaliste en 90 jours, roadmap détaillée, risques mitigés, ROI calculé. Inscription gratuite.',
    priority: 0.8,
    changefreq: 'yearly',
    lastmod: '2026-06-21',
  },
  {
    // Page discrète : accessible par lien direct (articles de blog), pas de
    // navigation principale, pas de mention dans llms.txt — voir audit UI/UX.
    path: '/solutions/marquage-et-tracabilite',
    title: 'Marquage Industriel & Traçabilité RFID au Maroc' + SUFFIX,
    description:
      'Conseil, fourniture et intégration de solutions de marquage industriel et de traçabilité RFID pour entrepôts et sites de production au Maroc.',
    priority: 0.4,
    changefreq: 'yearly',
    lastmod: '2026-09-20',
    isOffer: true,
    hidden: true,
  },
  {
    // Idem : page discrète, hors navigation et hors llms.txt.
    path: '/solutions/carte-visite-digitale-nfc',
    title: 'Carte de Visite Digitale NFC au Maroc' + SUFFIX,
    description:
      'Carte de visite digitale NFC avec QR code de secours : partagez vos coordonnées et votre profil professionnel en un tap.',
    priority: 0.4,
    changefreq: 'yearly',
    lastmod: '2026-09-20',
    isOffer: true,
    hidden: true,
  },
  {
    path: '/evenements/formation-ou-consulting-quelle-approche',
    title: 'Webinaire Gratuit — Formation ou Consulting, Quelle Approche ?' + SUFFIX,
    description:
      'Webinaire gratuit 50 min : formation seule, consulting ou approche hybride. Guide de décision, comparaison ROI, cas réels.',
    priority: 0.8,
    changefreq: 'yearly',
    lastmod: '2026-06-21',
  },
  {
    path: '/ingenierie-formation',
    title: 'Ingénierie de Formation au Maroc — Diagnostic & Plan de Formation' + SUFFIX,
    description:
      "Diagnostic des besoins en compétences, plan de formation chiffré et dossier de financement GIAC/OFPPT pour les entreprises de la Supply Chain, du transport et de la logistique au Maroc.",
    priority: 0.85,
    changefreq: 'weekly',
    lastmod: '2026-09-18',
    isOffer: true,
  },
  {
    path: '/ingenierie-formation/catalogue',
    title: 'Catalogue de Formation par Métier — Ingénierie de Formation' + SUFFIX,
    description:
      "Le catalogue complet des thèmes de formation par métier : Supply Chain, Management, Finance, RH, Marketing, Production, Qualité, IA et tendances. Nextinotech ou réseau de partenaires, sans commission éditeur.",
    priority: 0.6,
    changefreq: 'monthly',
    lastmod: '2026-09-18',
  },
  {
    path: '/demo/wms',
    title: 'Démo WMS — Gestion d’Entrepôt' + SUFFIX,
    description: "Démonstration interactive d’un WMS : réception, mise en stock, préparation, expédition, inventaire.",
    priority: 0.65,
    changefreq: 'monthly',
    lastmod: '2026-08-05',
  },
  {
    path: '/demo/tms',
    title: 'Démo TMS — Gestion du Transport' + SUFFIX,
    description: "Démonstration interactive d’un TMS : planification des tournées, affrètement, suivi et coûts de transport.",
    priority: 0.65,
    changefreq: 'monthly',
    lastmod: '2026-08-05',
  },
  {
    path: '/demo/aps',
    title: 'Démo APS — Planification de la Demande' + SUFFIX,
    description: "Démonstration interactive d’un APS : prévision de la demande, plan industriel et commercial, S&OP.",
    priority: 0.65,
    changefreq: 'monthly',
    lastmod: '2026-08-05',
  },
]

function programmeDescription(subtitle: string, price: string, unit: string): string {
  const base = `${subtitle} ${price} ${unit}. Financement CSF / GIAC possible.`
  return base.length > 158 ? base.slice(0, 155).trimEnd() + '…' : base
}

export function getPrerenderRoutes(): PrerenderRoute[] {
  const villes: PrerenderRoute[] = VILLES.map((v) => ({
    path: `/formation-logistique-${v.slug}`,
    title: v.metaTitle,
    description: v.metaDescription,
    jsonLd: [buildVilleSchema(v)],
    priority: 0.85,
    changefreq: 'monthly',
    lastmod: '2026-09-01',
    // Pas de isOffer ici : ce sont des déclinaisons de l'offre /formation,
    // déjà référencée par motif (formation-logistique-<ville>) dans llms.txt.
  }))

  const programmes: PrerenderRoute[] = PROGRAMMES.filter((p) => p.id !== 'rl' && p.id !== 'import').map((p) => ({
    path: `/formation/${p.id}`,
    // Certains programmes s'appellent déjà "Formation …" : ne pas produire
    // "Formation Formation …".
    title: `${/^formation\b/i.test(p.title) ? '' : 'Formation '}${p.title} au Maroc${SUFFIX}`,
    description: programmeDescription(p.subtitle, p.price, p.unit),
    jsonLd: [buildProgrammeSchema(p)],
    priority: 0.8,
    changefreq: 'monthly',
    lastmod: '2026-09-02',
    // Idem : déclinaisons de /formation, déjà couvertes par le motif
    // /formation/<id> dans llms.txt.
  }))

  // Catalogue des missions (15/11/2026) : la page /missions est l'offre
  // référencée dans llms.txt ; chaque mission en est une déclinaison.
  const missionsHub: PrerenderRoute = {
    path: '/missions',
    title: 'Missions de conseil achats et logistique au Maroc',
    description: 'Conformité, normes, exigences clients, filiales de groupes, coûts, investissement et audit : 42 missions de conseil, avec durée et budget indicatif.',
    priority: 0.9,
    changefreq: 'weekly',
    lastmod: '2026-11-15',
    isOffer: true,
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      '@id': 'https://nextinotech.com/missions#liste',
      name: 'Missions de conseil Nextinotech',
      itemListElement: FAMILLES.flatMap((f) => missionsDe(f.id)).map((x, i) => ({
        '@type': 'ListItem', position: i + 1, name: x.titre, url: `https://nextinotech.com/missions/${x.id}`,
      })),
    }],
  }
  const missions: PrerenderRoute[] = MISSIONS.map((x) => ({
    path: `/missions/${x.id}`,
    title: missionTitle(x).length <= 47 ? `${missionTitle(x)}${SUFFIX}` : missionTitle(x),
    description: missionDescription(x),
    jsonLd: buildMissionSchema(x),
    priority: 0.8,
    changefreq: 'monthly',
    lastmod: '2026-11-15',
  }))

  const postes: PrerenderRoute[] = POSTES.map((p) => ({
    path: `/carriere/${p.id}`,
    title: p.metaTitle,
    description: p.metaDescription,
    jsonLd: [buildPosteSchema(p)],
    priority: 0.6,
    changefreq: 'weekly' as const,
    lastmod: '2026-12-29',
  }))

  const fr = [...STATIC, ...villes, ...programmes, missionsHub, ...missions, ...postes].map((r) => {
    const o = SEO_OVERRIDES[r.path] ?? {}
    const route = { ...r, title: o.title ?? fitTitle(r.title), description: o.description ?? r.description }
    const extra = pageSchemas(route)
    return withBreadcrumb(extra.length ? { ...route, jsonLd: [...(route.jsonLd ?? []), ...extra] } : route)
  })
  // Anglais (27/09/2026) : routes séparées, hors du pipeline français
  // (SEO_OVERRIDES, pageSchemas, withBreadcrumb sont pensés pour le français
  // — FAQ non traduites, fil d'Ariane français…) — chaque entrée d'EN_ROUTES
  // porte déjà son propre jsonLd complet. Voir src/i18n/locale.tsx : EN_PATHS
  // doit être tenu à jour en parallèle de cette liste.
  const blogPages: PrerenderRoute[] = Array.from({ length: BLOG_PAGE_COUNT - 1 }, (_, i) => ({
    path: blogPagePath(i + 2),
    title: `Supply Chain au Maroc : blog, page ${i + 2} | Nextinotech`,
    description: `Articles Supply Chain, logistique, stocks et systèmes au Maroc. Page ${i + 2} du blog Nextinotech.`,
    changefreq: 'weekly',
    priority: 0.4,
  }))
  return [...fr, ...EN_ROUTES, ...blogPages.map(withBreadcrumb)]
}

// Fil d'Ariane propre à chaque page (audit du 26/09/2026). Auparavant, un
// unique BreadcrumbList "Accueil > Conseil > Contact", copié depuis
// index.html, était déclaré sur toutes les pages. Les pages dont le jsonLd
// en contient déjà un (formations, villes, programmes) sont laissées telles
// quelles. Pas de niveau intermédiaire vers /outils, /demo, /solutions ou
// /evenements : ces adresses n'existent pas (404).
// Unités métier (26/09/2026) : chaque page d'offre a son unité comme niveau
// intermédiaire du fil d'Ariane. Les pages d'accueil d'unité (/conseil,
// /formation, /control-tower) prennent le nom de l'unité via leur title.
const CONSEIL = { path: '/conseil', name: 'Nextinotech Conseil' }
const ACADEMIE = { path: '/formation', name: 'Nextinotech Académie' }
const DIGITAL = { path: '/control-tower', name: 'Nextinotech Digital' }

function breadcrumbParents(path: string): { path: string; name: string }[] {
  if (['/direction-supply-chain-temps-partage', '/directeur-logistique-mi-temps', '/directeur-achats-mi-temps', '/dsc-vs-recrutement-cdi', '/accompagnement-oea', '/prestations'].includes(path)) return [CONSEIL]
  if (path === '/ingenierie-formation/catalogue') return [ACADEMIE, { path: '/ingenierie-formation', name: 'Ingénierie de formation' }]
  if (['/formation-rl', '/formation-import', '/ingenierie-formation'].includes(path) || path.startsWith('/evenements/')) return [ACADEMIE]
  if (path === '/missions') return [CONSEIL]
  if (path.startsWith('/carriere/')) return [{ path: '/carriere', name: 'Carrière' }]
  if (path.startsWith('/missions/')) return [CONSEIL, { path: '/missions', name: 'Missions' }]
  if (path.startsWith('/outils/') || path.startsWith('/demo/') || path.startsWith('/solutions/')) return [DIGITAL]
  return []
}

// Données structurées propres aux pages qui n'en avaient pas (audit du
// 27/09/2026) : accueil, contact, Control Tower, simulateurs et démos.
// Construites à partir du title/description de la route et des données
// affichées (src/data/controlTower.ts), jamais saisies en double.
const SITE_URL = 'https://nextinotech.com'
const ORG_REF = { '@id': `${SITE_URL}/#organization` }
const DIGITAL_REF = { '@id': `${SITE_URL}/#digital` }

// Anglais (27/09/2026) : pages traduites, voir src/i18n/locale.tsx
// (FR_TO_EN) pour la table des pages qui ont une version anglaise et
// Nav/Footer/MobileTabBar pour le sélecteur de langue. jsonLd autonome
// (WebPage), référence les mêmes nœuds partagés (#organization, #website)
// que le graphe français d'index.html — c'est la même entreprise, juste
// décrite dans une autre langue, pas une entité distincte. Référencée par
// getPrerenderRoutes() ci-dessus (défini avant ce point du fichier, mais
// exécuté après : les fonctions ne s'évaluent qu'à l'appel).
const EN_ROUTES: PrerenderRoute[] = [
  {
    path: '/en/about',
    title: 'About — Independent Supply Chain Firm' + SUFFIX,
    description:
      'Nextinotech, an independent Supply Chain firm for Moroccan SMEs and mid-caps. 20+ years on the ground, DDMRP certified team.',
    priority: 0.75,
    changefreq: 'monthly',
    lastmod: '2026-09-27',
    altPath: '/a-propos',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${SITE_URL}/en/about#webpage`,
      url: `${SITE_URL}/en/about`,
      name: 'About Nextinotech — Independent Supply Chain Firm',
      description:
        'Nextinotech, an independent Supply Chain firm for Moroccan SMEs and mid-caps. 20+ years on the ground, DDMRP certified team.',
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: ORG_REF,
    }],
  },
  {
    path: '/en/contact',
    title: 'Contact — Supply Chain Consulting & Training, Casablanca',
    description:
      'Contact Nextinotech for a Supply Chain diagnosis, consulting mission or training. Reply within 24h. Casablanca, Morocco — contact@nextinotech.com.',
    priority: 0.7,
    changefreq: 'monthly',
    lastmod: '2026-09-27',
    altPath: '/contact',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      '@id': `${SITE_URL}/en/contact#webpage`,
      url: `${SITE_URL}/en/contact`,
      name: 'Contact — Supply Chain Consulting & Training, Casablanca',
      description:
        'Contact Nextinotech for a Supply Chain diagnosis, consulting mission or training. Reply within 24h. Casablanca, Morocco — contact@nextinotech.com.',
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: ORG_REF,
    }],
  },
  {
    path: '/en/control-tower',
    title: 'Nextinotech Digital: Control Tower WMS, TMS, IoT, AI',
    description:
      'Run your supply chain in real time: WMS, TMS, IMS, AMS, IoT and AI in one control tower. Offer in 3 tiers, team training and advisory included.',
    priority: 0.85,
    changefreq: 'weekly',
    lastmod: '2026-09-27',
    isOffer: true,
    altPath: '/control-tower',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}/en/control-tower#service`,
        name: 'Supply Chain Control Tower',
        serviceType: 'Real-time supply chain steering (WMS, TMS, IMS, AMS, IoT, AI)',
        description:
          'Run your supply chain in real time: WMS, TMS, IMS, AMS, IoT and AI in one control tower. Offer in 3 tiers, team training and advisory included.',
        url: `${SITE_URL}/en/control-tower`,
        provider: DIGITAL_REF,
        areaServed: { '@type': 'Country', name: 'Morocco' },
        image: CONTROL_TOWER_SCREENS_EN.map((s) => ({
          '@type': 'ImageObject',
          contentUrl: SITE_URL + s.src,
          name: s.title,
          description: s.alt,
          width: s.w,
          height: s.h,
        })),
        subjectOf: { '@id': `${SITE_URL}/en/control-tower#video` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Control Tower Tiers',
          itemListElement: OFFER_TIERS_EN.map((t) => ({
            '@type': 'Offer',
            name: t.name,
            description: `${t.desc} · ${t.duration}`,
            priceSpecification: { '@type': 'PriceSpecification', minPrice: Number(t.price.replace(/\D/g, '')) || undefined, priceCurrency: 'MAD', valueAddedTaxIncluded: false },
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        '@id': `${SITE_URL}/en/control-tower#video`,
        name: CONTROL_TOWER_VIDEO_EN.name,
        description: CONTROL_TOWER_VIDEO_EN.description,
        thumbnailUrl: SITE_URL + CONTROL_TOWER_VIDEO_EN.poster,
        contentUrl: SITE_URL + CONTROL_TOWER_VIDEO_EN.src,
        uploadDate: CONTROL_TOWER_VIDEO_EN.uploadDate,
        duration: CONTROL_TOWER_VIDEO_EN.duration,
        width: CONTROL_TOWER_VIDEO_EN.width,
        height: CONTROL_TOWER_VIDEO_EN.height,
        inLanguage: 'en',
        publisher: ORG_REF,
      },
      { ...generateFAQSchema(CONTROL_TOWER_FAQ_EN), '@id': `${SITE_URL}/en/control-tower#faq` },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/en/control-tower#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/en` },
          { '@type': 'ListItem', position: 2, name: 'Control Tower', item: `${SITE_URL}/en/control-tower` },
        ],
      },
    ],
  },
  {
    path: '/en/services',
    title: 'Operational Logistics Services in Morocco' + SUFFIX,
    description:
      'Inventory counting, value-added logistics (co-packing, labeling, kitting, palletizing) and Control Tower integration — run by our own teams in Morocco.',
    priority: 0.85,
    changefreq: 'weekly',
    lastmod: '2026-09-27',
    isOffer: true,
    altPath: '/prestations',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${SITE_URL}/en/services#webpage`,
        url: `${SITE_URL}/en/services`,
        name: 'Operational Logistics Services in Morocco',
        description:
          'Inventory counting, value-added logistics (co-packing, labeling, kitting, palletizing) and Control Tower integration — run by our own teams in Morocco.',
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: ORG_REF,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/en/services#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/en` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/en/services` },
        ],
      },
    ],
  },
  {
    path: '/en/training',
    title: 'Nextinotech Academy: Supply Chain Training in Morocco',
    description:
      '39 training programs in Supply Chain, Logistics, Management and more. Public and in-company courses across Morocco; 2027 dates published.',
    priority: 0.95,
    changefreq: 'weekly',
    lastmod: '2026-10-02',
    isOffer: true,
    altPath: '/formation',
    jsonLd: [buildProgrammesSchema(PROGRAMMES_EN, FAQ_EN, {
      lang: 'en',
      url: `${SITE_URL}/en/training`,
      itemListName: 'Nextinotech Training Catalogue',
      academieName: 'Nextinotech Academy',
      credential: 'Nextinotech Training Certificate',
      category: 'Professional Training',
      hotelLocation: '5-star hotel, Casablanca',
      clientLocation: "Client company's premises",
      breadcrumb: { home: 'Home', academie: 'Nextinotech Academy' },
    })],
  },
  {
    path: '/en/consulting',
    title: 'Nextinotech Consulting — Supply Chain, Stocks, Procurement',
    description:
      "Supply Chain consulting for Moroccan SMEs & mid-caps: diagnosis, inventory & DDMRP, procurement, network design, specifications, AI, PMA.",
    priority: 0.9,
    changefreq: 'weekly',
    lastmod: '2026-09-27',
    isOffer: true,
    altPath: '/conseil',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${SITE_URL}/en/consulting#webpage`,
        url: `${SITE_URL}/en/consulting`,
        name: 'Nextinotech Consulting — Supply Chain, Stocks, Procurement',
        description:
          "Supply Chain consulting for Moroccan SMEs & mid-caps: diagnosis, inventory & DDMRP, procurement, network design, specifications, AI, PMA.",
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: ORG_REF,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/en/consulting#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/en` },
          { '@type': 'ListItem', position: 2, name: 'Consulting', item: `${SITE_URL}/en/consulting` },
        ],
      },
    ],
  },
  {
    path: '/en',
    title: 'Nextinotech — Supply Chain Consulting & Training in Morocco',
    description:
      'Independent Supply Chain & Logistics consulting and training firm in Morocco. Diagnosis, DDMRP, network design, WMS/TMS advisory. 20+ years on the ground.',
    priority: 1.0,
    changefreq: 'monthly',
    lastmod: '2026-09-27',
    altPath: '/',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${SITE_URL}/en#webpage`,
      url: `${SITE_URL}/en`,
      name: 'Nextinotech — Supply Chain Consulting & Training in Morocco',
      description:
        'Independent Supply Chain & Logistics consulting and training firm in Morocco. Diagnosis, DDMRP, network design, WMS/TMS advisory. 20+ years on the ground.',
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: ORG_REF,
      mainEntity: ORG_REF,
    }],
  },
]

// FAQ ajoutées par l'audit du 27/09/2026 (src/data/pageFaq.ts) : même tableau
// que la section visible, jamais recopié.
function pageSchemas(route: PrerenderRoute): unknown[] {
  const faq = route.path === '/ingenierie-formation' ? INGENIERIE_FAQ : PAGE_FAQ[route.path]
  const schemas = baseSchemas(route)
  if (faq?.length) schemas.push({ ...generateFAQSchema(faq), '@id': `${SITE_URL}${route.path === '/' ? '/' : route.path}#faq` })
  return schemas
}

function baseSchemas(route: PrerenderRoute): unknown[] {
  const url = SITE_URL + (route.path === '/' ? '/' : route.path)
  const name = breadcrumbName(route.title)
  const base = { '@context': 'https://schema.org', url, inLanguage: 'fr-MA', isPartOf: { '@id': `${SITE_URL}/#website` } }
  if (route.path === '/') {
    return [{ ...base, '@type': 'WebPage', '@id': `${url}#webpage`, name: route.title, description: route.description, about: ORG_REF, mainEntity: ORG_REF }]
  }
  if (route.path === '/contact') {
    return [{ ...base, '@type': 'ContactPage', '@id': `${url}#webpage`, name: route.title, description: route.description, mainEntity: ORG_REF }]
  }
  if (route.path === '/control-tower') {
    const minPrice = (price: string) => Number(price.replace(/\D/g, '')) || undefined
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'Control Tower Supply Chain',
        serviceType: 'Pilotage supply chain en temps réel (WMS, TMS, IMS, AMS, IoT, IA)',
        description: route.description,
        url,
        provider: DIGITAL_REF,
        areaServed: { '@type': 'Country', name: 'Maroc' },
        image: CONTROL_TOWER_SCREENS.map((s) => ({
          '@type': 'ImageObject',
          contentUrl: SITE_URL + s.src,
          name: s.title,
          description: s.alt,
          width: s.w,
          height: s.h,
        })),
        subjectOf: { '@id': `${url}#video` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Paliers Control Tower',
          itemListElement: OFFER_TIERS.map((t) => ({
            '@type': 'Offer',
            name: t.name,
            description: `${t.desc} · ${t.duration}`,
            priceSpecification: { '@type': 'PriceSpecification', minPrice: minPrice(t.price), priceCurrency: 'MAD', valueAddedTaxIncluded: false },
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        '@id': `${url}#video`,
        name: CONTROL_TOWER_VIDEO.name,
        description: CONTROL_TOWER_VIDEO.description,
        thumbnailUrl: SITE_URL + CONTROL_TOWER_VIDEO.poster,
        contentUrl: SITE_URL + CONTROL_TOWER_VIDEO.src,
        uploadDate: CONTROL_TOWER_VIDEO.uploadDate,
        duration: CONTROL_TOWER_VIDEO.duration,
        width: CONTROL_TOWER_VIDEO.width,
        height: CONTROL_TOWER_VIDEO.height,
        inLanguage: 'fr-MA',
        publisher: ORG_REF,
      },
      { ...generateFAQSchema(CONTROL_TOWER_FAQ), '@id': `${url}#faq` },
    ]
  }
  if (route.path.startsWith('/outils/') || route.path.startsWith('/demo/')) {
    return [{
      ...base,
      '@type': 'WebApplication',
      '@id': `${url}#app`,
      name,
      description: route.description,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'MAD' },
      provider: DIGITAL_REF,
    }]
  }
  return []
}

function hasBreadcrumb(jsonLd: unknown[] | undefined): boolean {
  return JSON.stringify(jsonLd ?? []).includes('"BreadcrumbList"')
}

function breadcrumbName(title: string): string {
  return title.replace(/ \| Nextinotech$/, '').split(/ — | : /)[0].trim()
}

function withBreadcrumb(route: PrerenderRoute): PrerenderRoute {
  if (route.path === '/' || hasBreadcrumb(route.jsonLd)) return route
  const url = `https://nextinotech.com${route.path}`
  const items = [
    { name: 'Accueil', item: 'https://nextinotech.com/' },
    ...breadcrumbParents(route.path).map((p) => ({ name: p.name, item: `https://nextinotech.com${p.path}` })),
    { name: breadcrumbName(route.title), item: url },
  ]
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, ...it })),
  }
  return { ...route, jsonLd: [...(route.jsonLd ?? []), breadcrumb] }
}
