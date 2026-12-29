// Calendrier des sessions inter-entreprises : source unique (29/12/2026).
// Lu par le catalogue, les fiches formation, les pages phares, la version
// anglaise et les données structurées. Pour ajouter une session : une ligne ici.
// Les sessions passées disparaissent d'elles-mêmes. Module pur, sans React.

interface Entree { id: string; start: string; end?: string; fr: string; en: string }

const CALENDRIER: Entree[] = [
  { id: 'rl', start: '2027-01-29', fr: 'Responsable Logistique', en: 'Logistics Manager' },
  { id: 'douane-import-export', start: '2027-02-04', end: '2027-02-05', fr: 'Douane & Logistique Internationale', en: 'Customs & International Logistics' },
  { id: 'rl', start: '2027-03-19', fr: 'Responsable Logistique', en: 'Logistics Manager' },
  { id: 'cursus-sc-distance', start: '2027-03-22', end: '2027-04-30', fr: 'Cursus Supply Chain Management à distance', en: 'Remote Supply Chain Management Programme' },
  { id: 'maturite-logistique', start: '2027-03-26', fr: 'Maturité Logistique', en: 'Logistics Maturity' },
  { id: 'ia-supply-chain', start: '2027-04-02', fr: 'IA Générative Supply Chain & Achats', en: 'Generative AI for Supply Chain & Procurement' },
  { id: 'ddmrp', start: '2027-04-08', end: '2027-04-09', fr: 'DDMRP Practitioner', en: 'DDMRP Practitioner' },
  { id: 'developpement-carriere', start: '2027-04-14', fr: 'Développement de Carrière en Supply Chain', en: 'Career Development in Supply Chain' },
  { id: 'import', start: '2027-04-16', fr: 'Réussir sa Première Importation', en: 'Your First Import' },
  { id: 'chef-projet', start: '2027-04-22', end: '2027-04-23', fr: 'Chef de Projet Opérationnel', en: 'Operational Project Manager' },
  { id: 'rl', start: '2027-04-30', fr: 'Responsable Logistique', en: 'Logistics Manager' },
  { id: 'douane-import-export', start: '2027-05-27', end: '2027-05-28', fr: 'Douane & Logistique Internationale', en: 'Customs & International Logistics' },
  { id: 'ia-supply-chain', start: '2027-06-04', fr: 'IA Générative Supply Chain & Achats', en: 'Generative AI for Supply Chain & Procurement' },
  { id: 'rl', start: '2027-06-11', fr: 'Responsable Logistique', en: 'Logistics Manager' },
  { id: 'six-sigma', start: '2027-06-14', end: '2027-06-18', fr: 'Lean Six Sigma Green Belt', en: 'Lean Six Sigma Green Belt' },
  { id: 'business-case', start: '2027-06-25', fr: 'Construire un Business Case & ROI', en: 'Building a Business Case & ROI' },
  { id: 'transport-routier-couts-performance', start: '2027-07-01', end: '2027-07-02', fr: 'Transport Routier : Coûts, Flotte et Performance', en: 'Road Transport: Cost, Fleet and Performance' },
  { id: 'power-bi-logistique-supply-chain', start: '2027-09-09', end: '2027-09-10', fr: 'Power BI pour la Logistique et la Supply Chain', en: 'Power BI for Logistics and Supply Chain' },
  { id: 'rl', start: '2027-09-17', fr: 'Responsable Logistique', en: 'Logistics Manager' },
  { id: 'douane-import-export', start: '2027-09-23', end: '2027-09-24', fr: 'Douane & Logistique Internationale', en: 'Customs & International Logistics' },
  { id: 'ia-supply-chain', start: '2027-10-01', fr: 'IA Générative Supply Chain & Achats', en: 'Generative AI for Supply Chain & Procurement' },
  { id: 'ddmrp', start: '2027-10-07', end: '2027-10-08', fr: 'DDMRP Practitioner', en: 'DDMRP Practitioner' },
  { id: 'cursus-sc-distance', start: '2027-10-11', end: '2027-11-19', fr: 'Cursus Supply Chain Management à distance', en: 'Remote Supply Chain Management Programme' },
  { id: 'import', start: '2027-10-15', fr: 'Réussir sa Première Importation', en: 'Your First Import' },
  { id: 'gestion-stocks-approvisionnements', start: '2027-10-21', end: '2027-10-22', fr: 'Gestion des Stocks et des Approvisionnements', en: 'Inventory and Procurement Management' },
  { id: 'rl', start: '2027-10-29', fr: 'Responsable Logistique', en: 'Logistics Manager' },
  { id: 'chef-projet', start: '2027-11-04', end: '2027-11-05', fr: 'Chef de Projet Opérationnel', en: 'Operational Project Manager' },
  { id: 'maturite-logistique', start: '2027-11-12', fr: 'Maturité Logistique', en: 'Logistics Maturity' },
  { id: 'business-case', start: '2027-11-26', fr: 'Construire un Business Case & ROI', en: 'Building a Business Case & ROI' },
  { id: 'rl', start: '2027-12-03', fr: 'Responsable Logistique', en: 'Logistics Manager' },
  { id: 'six-sigma', start: '2027-12-06', end: '2027-12-10', fr: 'Lean Six Sigma Green Belt', en: 'Lean Six Sigma Green Belt' },
  { id: 'prevision-demande-approvisionnements', start: '2027-12-16', end: '2027-12-17', fr: 'Prévision de la Demande et Planification des Approvisionnements', en: 'Demand Forecasting and Procurement Planning' },
]

export interface Session {
  date: string
  titre: string
  format: string
  id: string
  startDate?: string
  endDate?: string
}
export interface MoisSessions { mois: string; sessions: Session[] }

const MOIS = {
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}

export function todayInMorocco(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date())
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? ''
  return `${part('year')}-${part('month')}-${part('day')}`
}

function libelle(start: string, end: string, lang: 'fr' | 'en'): string {
  const [y, m1, d1] = start.split('-').map(Number)
  const [, m2, d2] = end.split('-').map(Number)
  const nom = (m: number) => MOIS[lang][m - 1]
  const jour = (d: number) => (lang === 'fr' && d === 1 ? '1er' : String(d))
  if (start === end) return `${jour(d1)} ${nom(m1)} ${y}`
  if (m1 === m2) return `${jour(d1)}–${d2} ${nom(m1)} ${y}`
  return `${jour(d1)} ${nom(m1)} – ${jour(d2)} ${nom(m2)} ${y}`
}

/** Sessions à venir, regroupées par mois de début. Une session commencée n'est plus proposée. */
export function sessionsParMois(lang: 'fr' | 'en'): MoisSessions[] {
  const today = todayInMorocco()
  const out: MoisSessions[] = []
  for (const s of [...CALENDRIER].sort((a, b) => a.start.localeCompare(b.start))) {
    if (s.start < today) continue
    const [y, m] = s.start.split('-').map(Number)
    const nom = MOIS[lang][m - 1]
    const mois = `${nom[0].toUpperCase()}${nom.slice(1)} ${y}`
    const end = s.end ?? s.start
    const item: Session = { date: libelle(s.start, end, lang), titre: s[lang], format: 'inter', id: s.id, startDate: s.start, endDate: end }
    const bloc = out.find((b) => b.mois === mois)
    if (bloc) bloc.sessions.push(item)
    else out.push({ mois, sessions: [item] })
  }
  return out
}

/** Prochaines sessions d'une formation. */
export function prochainesSessions(id: string, lang: 'fr' | 'en' = 'fr'): Session[] {
  return sessionsParMois(lang).flatMap((b) => b.sessions).filter((s) => s.id === id)
}
