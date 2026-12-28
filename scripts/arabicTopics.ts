import { readFileSync } from 'node:fs'
import { parseMarkdown } from '../src/utils/markdownParser.ts'
import { arabicArticles } from '../src/data/arabicPages.ts'

// Classement des articles arabes, partagé par le sommaire /ar/blog et par le
// bloc « à lire aussi ». Les nouveaux articles sont rangés automatiquement
// d'après leur nom de fichier : première règle qui correspond, sinon « other ».
export const topics = [
  { id: 'formation', title: 'التكوين وتطوير الفرق' },
  { id: 'customs', title: 'الجمارك والاستيراد والتصدير' },
  { id: 'finance', title: 'الشراء والمالية وآجال الأداء' },
  { id: 'stocks', title: 'المخزون والجرد' },
  { id: 'warehouse', title: 'المستودعات: التصميم والاستغلال' },
  { id: 'factory', title: 'اللوجستيك الصناعي' },
  { id: 'steering', title: 'قيادة سلسلة الإمداد والتدقيق والنقل' },
] as const
type TopicId = typeof topics[number]['id']

// Guides numérotés sans mot-clé dans leur nom : classés par numéro.
function guideTopic(n: number): TopicId {
  if ([34, 35, 47, 48, 49].includes(n)) return 'formation'
  if (n <= 33) return 'customs'
  if ([37, 38, 39, 40].includes(n)) return 'stocks'
  if ([43, 44, 45, 46].includes(n)) return 'warehouse'
  return 'steering'
}

const rules: [RegExp, TopicId][] = [
  [/formation|ofppt|giac|former-/, 'formation'],
  [/entrepot-sous-douane|recette-wms/, 'warehouse'],
  [/(?<!b)usine|industriel|production|atelier|bord-de-ligne|ramp-up|mmog/, 'factory'],
  [/douan|tarif|importation|transitaires|exporter|eudr|ppwr|importe|europeen/, 'customs'],
  [/inventaire|stock(?!age)|demarque/, 'stocks'],
  [/achats?|69-21|paiement|facture|facturation|fournisseur|budget|pl-|bfr|capex|opex|van-tri|financement|credit|business-plan|prix|rentabilite|cost-to-serve|sapin|appel-d-offres|primes|calendrier|controle-de-gestion|conseil-administration|post-investissement|daf/, 'finance'],
  [/entrepot|site|quai|terrain|bail|batiment|racks?|dalle|toiture|zone-|plateforme|hub|flux|cour-|hauteur|locaux|chariots|manutention|occupation|actif/, 'warehouse'],
]

export function topicOf(file: string): TopicId {
  const guide = file.match(/^guide-fr-ar-(\d+)$/)
  if (guide) return guideTopic(Number(guide[1]))
  return rules.find(([pattern]) => pattern.test(file))?.[1] ?? 'steering'
}

export interface ArabicEntry { file: string; url: string; title: string; description: string; date: string; topic: TopicId }

// Article servi tel quel depuis public/, hors de arabicArticles.
const recette: ArabicEntry = {
  file: 'recette-wms-scenarios-tests',
  url: '/ar/blog/recette-wms-scenarios-tests',
  title: 'اختبار قبول نظام إدارة المستودعات WMS في المغرب',
  description: 'ثمانية سيناريوهات عملية لاختبار نظام إدارة المستودعات، مع نموذج لتوثيق النتائج ومعايير لاتخاذ قرار التشغيل.',
  date: '2026-11-09',
  topic: 'warehouse',
}

// Du plus récent au plus ancien.
export const arabicEntries: ArabicEntry[] = [
  recette,
  ...arabicArticles.map(({ file }) => {
    const article = parseMarkdown(readFileSync('content/ar/' + file + '.md', 'utf8'))
    return { file, url: '/ar/blog/' + file, title: article.title, description: article.description ?? '', date: article.date, topic: topicOf(file) }
  }),
].sort((a, b) => b.date.localeCompare(a.date) || b.file.localeCompare(a.file))

/** Articles du même thème qui suivent `file` dans la liste, en boucle : chaque article en reçoit autant qu'il en donne. */
export function relatedTo(file: string, count = 4): ArabicEntry[] {
  const self = arabicEntries.find((entry) => entry.file === file)
  if (!self) return []
  const group = arabicEntries.filter((entry) => entry.topic === self.topic)
  const start = group.indexOf(self)
  return Array.from({ length: Math.min(count, group.length - 1) }, (_, i) => group[(start + i + 1) % group.length])
}
