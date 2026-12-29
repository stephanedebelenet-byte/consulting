import type { GuideSection } from './offerGuides'

// Page /barometre-supply-chain-maroc (29/12/2026). Module pur, sans React.
// À l'ouverture de la collecte : renseigner formUrl (lien du questionnaire).
// La page affiche alors « Répondre au questionnaire » à la place de l'inscription.
// Ne citer un partenaire qu'après son accord écrit.
export const BAROMETRE = {
  formUrl: '',
  email: `mailto:contact@nextinotech.com?subject=${encodeURIComponent('Baromètre Supply Chain Maroc 2027')}&body=${encodeURIComponent(
    'Bonjour,\n\nPrévenez-moi de l’ouverture du questionnaire du Baromètre Supply Chain Maroc 2027.\n\nMerci,',
  )}`,
  relais: `mailto:contact@nextinotech.com?subject=${encodeURIComponent('Baromètre Supply Chain Maroc 2027 : devenir relais')}`,
}

export const BAROMETRE_SECTIONS: GuideSection[] = [
  {
    h2: 'Que mesure le baromètre ?',
    intro: '20 questions sur l’année 2026 et les projets 2027. Si une donnée n’est pas suivie chez vous, « Non mesuré » est une réponse prévue, et utile.',
    table: {
      head: ['Thème', 'Ce que vous pourrez comparer'],
      rows: [
        ['Service client', 'Part des commandes livrées complètes et à l’heure'],
        ['Stocks', 'Jours de couverture, fiabilité et fréquence des ruptures'],
        ['Coûts', 'Poids de la logistique dans le chiffre d’affaires et évolution en 2026'],
        ['Outils et IA', 'Excel, ERP, WMS, TMS et usage réel de l’intelligence artificielle'],
        ['Compétences', 'Profils difficiles à recruter et jours de formation'],
        ['Priorités 2027', 'Budgets et chantiers prévus'],
      ],
    },
  },
  {
    h2: 'Qui peut répondre ?',
    list: [
      'Vous travaillez au Maroc dans la logistique, la supply chain, les achats, la production ou la direction générale.',
      'Votre entreprise est industrielle, commerciale ou prestataire logistique, quelle que soit sa taille.',
      'Une seule réponse par entreprise. Transmettez le lien à la personne la mieux placée.',
    ],
  },
  {
    h2: 'Trois chiffres à préparer avant de répondre',
    intro: 'Le questionnaire prend environ 7 minutes si vous avez ces chiffres sous la main. Calculez-les sur l’année 2026.',
    table: {
      head: ['Indicateur', 'Calcul', 'Exemple'],
      rows: [
        ['Commandes complètes et à l’heure ([OTIF](/blog/otif-definition-calcul-et-pieges-de-l-indicateur-roi))', 'Commandes livrées complètes et à l’heure ÷ commandes livrées', '920 ÷ 1 000 = 92 %'],
        ['Couverture de stock', 'Valeur moyenne du stock ÷ coût des ventes par jour', '6 000 000 ÷ 100 000 = 60 jours'],
        ['Poids des coûts logistiques', 'Transport + entrepôt + stock ÷ chiffre d’affaires', '8 ÷ 100 millions MAD = 8 %'],
      ],
    },
  },
  {
    h2: 'Calendrier',
    table: {
      head: ['Date', 'Étape'],
      rows: [
        ['À partir du 18 janvier 2027', 'Ouverture du questionnaire'],
        ['26 mars 2027', 'Fin de la collecte'],
        ['Mai 2027', 'Envoi du rapport aux participants inscrits, puis publication gratuite sur cette page'],
      ],
    },
    outro: 'Ces dates sont prévisionnelles. Toute modification sera indiquée ici.',
  },
  {
    h2: 'Comment vos réponses sont-elles protégées ?',
    list: [
      'Le questionnaire ne demande ni votre nom, ni celui de votre entreprise.',
      'L’adresse e-mail est facultative et saisie dans un formulaire séparé, sans lien avec vos réponses. Elle sert uniquement à envoyer le rapport.',
      'Aucun résultat n’est publié pour un groupe de moins de 10 réponses.',
      'Aucune réponse individuelle n’est vendue, ni transmise à un tiers.',
    ],
  },
  {
    h2: 'Quelle est la méthode ?',
    list: [
      'Participation volontaire : les résultats décrivent les répondants, pas toutes les entreprises marocaines. Le rapport le rappellera.',
      'Le nombre de réponses et les dates de collecte accompagneront chaque résultat.',
      'Les prestataires logistiques sont analysés à part, car leurs coûts ne se comparent pas à ceux d’un industriel.',
      'En dessous de 50 réponses valides, la collecte est prolongée ou les résultats sont présentés comme une simple note.',
    ],
    outro: 'L’enquête est réalisée et financée par [Nextinotech](/a-propos), cabinet de conseil et de formation en supply chain. Nous proposons des services sur ces sujets : c’est pourquoi le questionnaire et la méthode seront publiés avec le rapport.',
  },
]
