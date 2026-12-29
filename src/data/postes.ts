// Offres d'emploi ouvertes : source unique (29/12/2026).
// Lue par /carriere, les fiches /carriere/<id> et routeMeta.ts (JobPosting).
// Fermer un poste : retirer son entrée et rediriger son adresse vers /carriere.

export interface Poste {
  id: string
  titre: string
  metaTitle: string
  metaDescription: string
  niveau: string
  resume: string
  contexte: string
  missions: string[]
  profil: string[]
  plus: string[]
  offre: string[]
  candidature: string
  datePosted: string
  validThrough: string
}

export const POSTES: Poste[] = [
  {
    id: 'consultant-ia-senior',
    titre: 'Consultant(e) IA Senior, Supply Chain',
    metaTitle: 'Consultant IA senior supply chain, Casablanca | Emploi',
    metaDescription: 'Offre d’emploi : consultant(e) IA senior en supply chain à Casablanca, en CDI. Missions, profil recherché et candidature chez Nextinotech.',
    niveau: '5 ans d’expérience ou plus',
    resume: 'Vous menez les projets d’IA de nos clients, du choix du cas d’usage jusqu’à son utilisation par les équipes logistiques et achats.',
    contexte: 'Une PME n’a pas besoin d’une démonstration d’IA. Elle a besoin de moins de ruptures, de documents traités plus vite et de prévisions plus justes. Vous partez du problème, vous vérifiez que l’IA est la bonne réponse, puis vous la faites fonctionner sur le terrain.',
    missions: [
      'Repérer et classer les cas d’usage selon le gain attendu, la qualité des données et le risque',
      'Concevoir des solutions de prévision de la demande, de lecture de documents (factures, bons de livraison, dossiers de douane) et d’assistants métier',
      'Mesurer les résultats avant et après, et arrêter un projet qui n’apporte rien',
      'Poser les règles d’usage : confidentialité, données personnelles, contrôle humain',
      'Présenter les choix et les coûts à la direction du client',
      'Encadrer le consultant IA junior et animer des formations à l’IA',
    ],
    profil: [
      '5 ans d’expérience ou plus en data, IA ou systèmes d’information, dont au moins un projet d’IA utilisé au quotidien par des équipes métier',
      'Maîtrise de Python et SQL, et de l’intégration de modèles d’IA par API',
      'Capacité à expliquer un modèle et ses limites à un responsable d’entrepôt comme à un directeur financier',
      'Français courant, anglais professionnel',
    ],
    plus: [
      'Expérience en logistique, achats ou industrie',
      'Connaissance d’un ERP, d’un WMS ou d’un TMS',
      'Pratique de la darija avec les équipes terrain',
    ],
    offre: [
      'Des missions du diagnostic à la mise en service, chez des PME et ETI marocaines',
      'L’appui de consultants supply chain certifiés DDMRP sur la partie métier',
      'Une équipe resserrée, où vous construisez la méthode IA du cabinet',
    ],
    candidature: 'Envoyez votre CV et décrivez en une page un projet d’IA que vous avez mené : le problème, votre rôle, le résultat mesuré et ce que vous feriez autrement.',
    datePosted: '2026-12-29',
    validThrough: '2027-03-31',
  },
  {
    id: 'consultant-ia-junior',
    titre: 'Consultant(e) IA Junior, Supply Chain',
    metaTitle: 'Consultant IA junior supply chain, Casablanca | Emploi',
    metaDescription: 'Offre d’emploi : consultant(e) IA junior en supply chain à Casablanca, en CDI, jeunes diplômés bienvenus. Missions, profil et candidature.',
    niveau: 'Jeune diplômé(e) ou 0 à 2 ans d’expérience',
    resume: 'Vous préparez les données, testez les modèles et aidez les équipes de nos clients à se servir des outils d’IA, en binôme avec un consultant senior.',
    contexte: 'Vous apprenez deux métiers à la fois : l’IA appliquée et la logistique. Une partie du travail se fait devant un écran, l’autre en entrepôt, avec les personnes qui utiliseront l’outil.',
    missions: [
      'Extraire, nettoyer et contrôler les données de stock, de vente et de transport',
      'Construire des prototypes : prévision simple, lecture de documents, assistant de recherche',
      'Tester les réponses des modèles, noter les erreurs et documenter les limites',
      'Créer des tableaux de bord et des automatisations avec Excel, Power BI ou Python',
      'Rédiger les modes d’emploi et accompagner les utilisateurs au démarrage',
    ],
    profil: [
      'Diplôme d’ingénieur ou master en data, informatique, statistiques ou génie industriel',
      'Bases solides en Python et SQL, à l’aise avec Excel',
      'Un projet personnel, de stage ou d’école que vous savez expliquer simplement',
      'Curiosité pour le terrain : entrepôts, ateliers, transport',
      'Français courant, anglais professionnel',
    ],
    plus: [
      'Stage en logistique, achats ou industrie',
      'Pratique de Power BI ou d’un outil d’automatisation',
      'Pratique de la darija avec les équipes terrain',
    ],
    offre: [
      'Un binôme avec un consultant senior sur chaque mission',
      'La formation interne aux méthodes supply chain, dont le DDMRP',
      'Des responsabilités qui augmentent au fil des missions réussies',
    ],
    candidature: 'Envoyez votre CV et présentez en quelques lignes un projet de données ou d’IA. Ajoutez un lien vers le code ou le rapport si vous pouvez le partager.',
    datePosted: '2026-12-29',
    validThrough: '2027-03-31',
  },
  {
    id: 'consultant-supply-chain-junior',
    titre: 'Consultant(e) Supply Chain Junior',
    metaTitle: 'Consultant supply chain junior, Casablanca | Emploi',
    metaDescription: 'Offre d’emploi : consultant(e) supply chain junior à Casablanca, en CDI. Diagnostics, DDMRP et projets WMS ou TMS en binôme avec un senior.',
    niveau: 'Jeune diplômé(e)',
    resume: 'Vous appuyez nos consultants seniors sur des missions de diagnostic, de déploiement DDMRP et de systèmes WMS/TMS/APS, en binôme, sur le terrain.',
    contexte: 'Vous découvrez des entreprises et des secteurs différents, toujours avec un référent senior. La méthode s’apprend sur les missions, pas en salle.',
    missions: [
      'Participer aux diagnostics supply chain en binôme avec un consultant senior : cartographie de l’existant, identification des causes racines, chiffrage des écarts',
      'Contribuer au déploiement de projets DDMRP : paramétrage des buffers de découplage, formation des équipes clientes',
      'Appuyer les déploiements de systèmes WMS / TMS / APS : cahier des charges, tests de recette, accompagnement au démarrage',
      'Produire les livrables de mission : rapports, tableaux de bord, supports de restitution en comité de direction',
    ],
    profil: [
      'Jeune diplômé(e) ingénieur (génie industriel, logistique) ou école de commerce avec spécialisation supply chain',
      'Appétence terrain forte, à l’aise aussi bien en entrepôt ou en atelier que derrière un tableau de bord',
      'Rigueur analytique, à l’aise avec Excel avancé',
      'Français courant, anglais professionnel',
    ],
    plus: ['Pratique de Power BI'],
    offre: [
      'Un référent senior sur vos premières missions',
      'La formation interne DDMRP et l’accès aux supports de méthode',
      'Des missions variées : distribution, industrie, agroalimentaire, santé, BTP',
    ],
    candidature: 'Envoyez votre CV et quelques lignes sur ce qui vous attire dans le travail de terrain.',
    datePosted: '2026-08-12',
    validThrough: '2027-03-31',
  },
]

export const getPoste = (id?: string) => POSTES.find((p) => p.id === id)

export const mailPoste = (p: Poste) =>
  `mailto:contact@nextinotech.com?subject=${encodeURIComponent(`Candidature - ${p.titre}`)}`

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const ul = (t: string, l: string[]) => `<p><strong>${t}</strong></p><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`

export function buildPosteSchema(p: Poste) {
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: p.titre,
    description: `<p>${esc(p.resume)}</p><p>${esc(p.contexte)}</p>${ul('Missions', p.missions)}${ul('Profil recherché', p.profil)}${ul('Un plus', p.plus)}${ul('Ce que nous offrons', p.offre)}<p>${esc(p.candidature)}</p>`,
    datePosted: p.datePosted,
    validThrough: `${p.validThrough}T23:59`,
    employmentType: 'FULL_TIME',
    hiringOrganization: { '@type': 'Organization', '@id': 'https://nextinotech.com/#organization', name: 'Nextinotech', sameAs: 'https://nextinotech.com/' },
    jobLocation: {
      '@type': 'Place',
      address: { '@type': 'PostalAddress', streetAddress: 'Technopark, route de Nouaceur', addressLocality: 'Casablanca', addressRegion: 'Casablanca-Settat', addressCountry: 'MA' },
    },
    url: `https://nextinotech.com/carriere/${p.id}`,
  }
}
