import { readFileSync } from 'node:fs'
import { parseMarkdown } from '../src/utils/markdownParser.ts'
import { arabicPages } from '../src/data/arabicPages.ts'
import { arabicEntries, relatedTo, topics } from './arabicTopics.ts'

const site = 'https://nextinotech.com'

function escapeHtml(value: string) {
  return value.replace(/[&<">]/g, char => ({ '&': '&amp;', '<': '&lt;', '"': '&quot;', '>': '&gt;' })[char]!)
}

const style = `<style>
:root{font-family:Tahoma,Arial,sans-serif;color:#173254;background:#f8f7f3;line-height:1.9}
body{margin:0}header,footer{background:#142e4d;color:#fff}nav,main{max-width:52rem;margin:auto;padding:1.25rem}
nav{display:flex;gap:1rem;align-items:center;flex-wrap:wrap}nav strong{margin-inline-end:auto}
main{padding-block:2.5rem}h1{font-size:clamp(2rem,5vw,3.25rem);line-height:1.35}h2{line-height:1.5}
p,li{font-size:1.075rem}a{color:#175c99}nav a{color:inherit}a:focus-visible{outline:2px solid currentColor;outline-offset:4px}
.related{border-top:1px solid #d9dee5;margin-top:2.5rem;padding-top:1rem}.topics{display:flex;flex-wrap:wrap;gap:.5rem 1.25rem;padding:0;list-style:none}
.list{padding:0;list-style:none}.list li{padding:.9rem 0;border-bottom:1px solid #d9dee5}.list a{font-weight:700}.list p{margin:.2rem 0 0;font-size:1rem;color:#4a5a6c}
</style>`

const header = (french: string) => `<header><nav aria-label="التنقل"><strong lang="en" dir="ltr">Nextinotech</strong><a href="/ar/conseil">الاستشارات</a><a href="/ar/formation">التكوين</a><a href="/ar/blog">المقالات</a><a href="${french}" hreflang="fr" lang="fr">Français</a></nav></header>`

const footer = `<footer><nav aria-label="روابط إضافية"><a href="/ar/formation/douane-import-export">التكوين في الجمارك واللوجستيك الدولي</a><a href="/contact" hreflang="fr">تواصل مع الفريق</a></nav></footer>`

const share = (type: 'article' | 'website') => `<meta property="og:type" content="${type}">
<meta property="og:image" content="${site}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`

export function renderArabicPage(page: typeof arabicPages[number]) {
  const article = parseMarkdown(readFileSync('content/ar/' + page.file + '.md', 'utf8'))
  const titles: Record<string, string> = {
    'plf-2027-avance-importation': 'مشروع مالية 2027: محاكاة التسبيق عند الاستيراد',
  }
  const fullTitle = titles[page.file] ?? article.title
  const title = escapeHtml(fullTitle.length <= 60 ? fullTitle : fullTitle.slice(0, 57).replace(/\s+\S*$/, '') + '…')
  const description = escapeHtml(article.description ?? article.title)
  const url = site + page.ar
  const french = site + page.fr
  const isArticle = page.ar.startsWith('/ar/blog/')
  const structured = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': isArticle ? 'Article' : 'WebPage',
    headline: article.title,
    description: article.description,
    mainEntityOfPage: url,
    inLanguage: 'ar',
    ...(isArticle ? { datePublished: article.date } : {}),
    publisher: { '@type': 'Organization', name: 'Nextinotech' },
  }).replaceAll('<', '\\u003c')

  const related = isArticle ? relatedTo(page.file) : []
  const relatedHtml = related.length
    ? `<section class="related"><h2>مقالات في الموضوع نفسه</h2><ul>${related.map((entry) => `<li><a href="${entry.url}">${escapeHtml(entry.title)}</a></li>`).join('')}</ul><p><a href="/ar/blog">جميع المقالات بالعربية</a></p></section>`
    : ''

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="ar" href="${url}">
<link rel="alternate" hreflang="fr" href="${french}">
<link rel="alternate" hreflang="fr-MA" href="${french}">
<link rel="alternate" hreflang="x-default" href="${french}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
${share(isArticle ? 'article' : 'website')}
<script type="application/ld+json">${structured}</script>
${style}
</head>
<body>
${header(french)}
<main><article>${article.htmlContent}</article>${relatedHtml}</main>
${footer}
</body>
</html>`
}

/** Sommaire de tous les articles arabes : /ar/blog. */
export function renderArabicIndex() {
  const url = site + '/ar/blog'
  const french = site + '/blog'
  const heading = 'مقالات اللوجستيك وسلاسل الإمداد بالعربية'
  const title = heading + ' | Nextinotech'
  const description = 'أدلة عملية بالعربية للمقاولات المغربية: الجمارك والاستيراد، المستودعات، المخزون والجرد، الشراء وآجال الأداء، والتكوين.'
  const groups = topics
    .map((topic) => ({ ...topic, entries: arabicEntries.filter((entry) => entry.topic === topic.id) }))
    .filter((group) => group.entries.length)
  const structured = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: heading,
    description,
    url,
    inLanguage: 'ar',
    publisher: { '@type': 'Organization', name: 'Nextinotech' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: groups.flatMap((group) => group.entries).map((entry, i) => ({ '@type': 'ListItem', position: i + 1, name: entry.title, url: site + entry.url })),
    },
  }).replaceAll('<', '\\u003c')

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="ar" href="${url}">
<link rel="alternate" hreflang="fr" href="${french}">
<link rel="alternate" hreflang="fr-MA" href="${french}">
<link rel="alternate" hreflang="x-default" href="${french}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
${share('website')}
<script type="application/ld+json">${structured}</script>
${style}
</head>
<body>
${header(french)}
<main><h1>${heading}</h1><p>${description}</p>
<nav aria-label="المواضيع"><ul class="topics">${groups.map((group) => `<li><a href="#${group.id}">${group.title}</a></li>`).join('')}</ul></nav>
${groups.map((group) => `<section id="${group.id}"><h2>${group.title}</h2><ul class="list">${group.entries.map((entry) => `<li><a href="${entry.url}">${escapeHtml(entry.title)}</a><p>${escapeHtml(entry.description)}</p></li>`).join('')}</ul></section>`).join('\n')}
</main>
${footer}
</body>
</html>`
}
