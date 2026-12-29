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
  { id: 'ia-supply-chain', start: '2027-04-02', fr: 'IA Générative Supply Chain & Achats', en: 'Generative AI for Supply Chain & Procurement' },
  { id: 'ddmrp', start: '2027-04-08', end: '2027-04-09', fr: 'DDMRP Practitioner', en: 'DDMRP Practitioner' },
  { id: 'import', start: '2027-04-16', fr: 'Réussir sa Première Importation', en: 'Your First Import' },
  { id: 'chef-projet', start: '2027-04-22', end: '2027-04-23', fr: 'Chef de Projet Opérationnel', en: 'Operational Project Manager' },
  { id: 'rl', start: '2027-04-30', fr: 'Responsable Logistique', en: 'Logistics Manager' },
  { id: 'douane-import-export', start: '2027-05-27', end: '2027-05-28', fr: 'Douane & Logistique Internationale', en: 'Customs & International Logistics' },
  { id: 'ia-supply-chain', start: '2027-06-04', fr: 'IA Générative Supply Chain & Achats', en: 'Generative AI for Supply Chain & Procurement' },
  { id: 'rl', start: '2027-06-11', fr: 'Responsable Logistique', en: 'Logistics Manager' },
  { id: 'six-sigma', start: '2027-06-14', end: '2027-06-18', fr: 'Lean Six Sigma Green Belt', en: 'Lean Six Sigma Green Belt' },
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
