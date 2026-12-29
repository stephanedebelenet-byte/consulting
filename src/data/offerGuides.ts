// Guides d'aide au choix affichés sur les pages d'offre (29/12/2026).
// Module pur, sans React. Les liens s'écrivent [texte](/chemin) ; ils sont
// rendus par src/components/OfferGuide.tsx. Français uniquement.
// Les budgets de CONSEIL_GUIDE reprennent la grille de src/components/Conseil.tsx :
// modifier les deux ensemble.

export interface GuideSection {
  h2: string
  intro?: string
  table?: { head: string[]; rows: string[][] }
  list?: string[]
  outro?: string
}

export const CONSEIL_GUIDE: GuideSection[] = [
  {
    h2: 'Combien coûte un cabinet de conseil en supply chain au Maroc ?',
    intro:
      "Chez Nextinotech, une mission va de 25 000 MAD HT pour un cahier des charges simple à 550 000 MAD HT pour un mandat long de direction supply chain. Partez de votre problème : il détermine la mission, la durée et le budget.",
    table: {
      head: ['Votre situation', 'Mission adaptée', 'Durée', 'Budget HT'],
      rows: [
        ['Les coûts montent et vous ne savez pas pourquoi', '[Diagnostic Flash](/diagnostic-supply-chain)', '2 semaines', '35 000 – 55 000 MAD'],
        ['Plusieurs services se renvoient la responsabilité', '[Diagnostic Stratégique](/diagnostic-supply-chain)', '4 à 6 semaines', '80 000 – 130 000 MAD'],
        ['Trop de stock, et des ruptures quand même', 'Stock Quick Win', '4 à 6 semaines', '45 000 – 75 000 MAD'],
        ['Entrepôt saturé ou transport trop cher', 'Audit logistique', '4 à 6 semaines', '60 000 – 90 000 MAD'],
        ['Les prix fournisseurs ne sont jamais renégociés', 'Achats Quick Wins', '4 à 6 semaines', '50 000 – 80 000 MAD'],
        ['Vous allez consulter des éditeurs ou des prestataires', 'Cahier des charges simple', '2 à 3 semaines', '25 000 – 40 000 MAD'],
        ['Le projet WMS ou TMS est lancé, sans pilote côté client', 'AMOA complète', '3 à 8 mois', '180 000 – 350 000 MAD'],
        ['Il manque un directeur supply chain', '[Direction à temps partagé](/direction-supply-chain-temps-partage)', '4 à 10 mois', '180 000 – 550 000 MAD'],
      ],
    },
    outro: "Ces fourchettes sont indicatives. Le nombre de sites, la qualité des données et le nombre d'interlocuteurs fixent le montant final, confirmé par écrit avant le démarrage.",
  },
  {
    h2: 'Comment choisir un cabinet de conseil logistique ? 6 questions à poser',
    intro: 'Posez les mêmes questions à chaque cabinet consulté, y compris à nous. Les réponses doivent figurer dans la proposition écrite.',
    list: [
      "Qui fera le travail ? Demandez le nom et le parcours de la personne présente sur votre site, pas seulement ceux de l'associé qui vend.",
      'Touchez-vous une commission d’un éditeur, d’un intégrateur ou d’un transporteur ? Nextinotech n’en perçoit aucune.',
      'Quels documents nous restent à la fin ? Exigez les fichiers de calcul, pas uniquement une présentation.',
      'Comment le gain est-il mesuré ? La situation de départ doit être chiffrée et validée par les deux parties.',
      'Que devons-nous fournir ? Historique des ventes, stocks, factures de transport, temps des équipes : tout doit être listé.',
      'Que se passe-t-il si nous arrêtons après le diagnostic ? Vous devez pouvoir utiliser les résultats sans le cabinet.',
    ],
  },
  {
    h2: 'Conseil, formation ou recrutement : que choisir ?',
    table: {
      head: ['Votre besoin', 'Solution', 'Pourquoi'],
      rows: [
        ['Trouver la cause d’un problème', 'Conseil', 'Un regard extérieur compare les données au terrain'],
        ['Vos équipes connaissent le problème, pas la méthode', '[Formation](/formation)', 'La compétence reste dans l’entreprise'],
        ['Piloter la fonction pendant quelques mois', '[Direction à temps partagé](/direction-supply-chain-temps-partage)', 'Un décideur expérimenté, sans poste permanent'],
        ['Un besoin permanent, à temps plein', 'Recrutement', 'Voir le [comparatif CDI ou mandat](/dsc-vs-recrutement-cdi)'],
      ],
    },
    outro: 'Les solutions se combinent. Un diagnostic court peut servir à définir le programme de formation des équipes.',
  },
]

export const FORMATION_GUIDE: GuideSection[] = [
  {
    h2: 'Quelle formation logistique choisir selon votre poste ?',
    intro: 'Partez de ce que la personne doit savoir faire à son retour au bureau.',
    table: {
      head: ['Vous voulez…', 'Formation', 'Durée', 'Tarif'],
      rows: [
        ['Prendre un poste de responsable logistique', '[Responsable Logistique](/formation-rl)', '1 jour', '1 500 MAD TTC / participant'],
        ['Réussir une première importation', '[Première Importation](/formation-import)', '1 jour', '1 500 MAD TTC / participant'],
        ['Sécuriser les dossiers d’import-export', '[Douane & Logistique Internationale](/formation/douane-import-export)', '2 jours', '3 200 MAD TTC / participant'],
        ['Réduire les stocks sans créer de ruptures', '[Gestion des stocks](/formation/gestion-stocks-approvisionnements)', '2 jours', '3 200 MAD TTC / participant'],
        ['Choisir ou déployer un logiciel d’entrepôt', '[WMS · TMS · ERP](/formation/wms)', '2 jours', '32 000 – 48 000 MAD HT / groupe'],
        ['Former des caristes sur votre site', '[Préparation CACES R489](/formation/caces-cariste)', '3 à 5 jours', '2 500 MAD HT / participant'],
        ['Se former le soir, sans quitter son poste', '[Cursus à distance](/formation/cursus-sc-distance)', '6 semaines', '4 500 MAD TTC / participant'],
      ],
    },
  },
  {
    h2: 'Inter-entreprise ou intra-entreprise ?',
    list: [
      'Inter-entreprise : vous inscrivez une ou deux personnes. Elles échangent avec des professionnels d’autres sociétés, à Casablanca.',
      'Intra-entreprise : le groupe vient de votre entreprise et les exercices partent de votre activité, dans vos locaux partout au Maroc.',
      'Repère pratique : à partir de 5 participants, demandez un devis intra et comparez le coût total, déplacements compris.',
    ],
  },
  {
    h2: 'Comment préparer votre plan de formation 2027 ?',
    list: [
      'Listez 3 problèmes concrets à résoudre : erreurs de préparation, ruptures, frais de port…',
      'Associez à chacun un poste, une personne et un indicateur mesuré avant la formation.',
      'Vérifiez votre financement CSF ou GIAC avant de fixer les dates. Les délais et les conditions 2027 sont à confirmer auprès de l’OFPPT et du GIAC de votre secteur.',
      'Mesurez le même indicateur deux à trois mois après la formation.',
    ],
    outro: 'Pour un plan complet, voir notre [ingénierie de formation](/ingenierie-formation) : diagnostic, budget et dossier de financement.',
  },
]

export const PROGRAMME_GUIDES: Record<string, GuideSection[]> = {
  wms: [
    {
      h2: 'WMS, TMS ou ERP : lequel répond à votre problème ?',
      intro: 'Un WMS pilote l’entrepôt, un TMS pilote le transport et un ERP relie les ventes, les achats, les stocks et la comptabilité. La formation commence par ce tri, car un mauvais choix se paie pendant des années.',
      table: {
        head: ['Problème constaté', 'Système à étudier', 'Ce qu’il ne réglera pas'],
        rows: [
          ['On cherche les articles, les emplacements sont faux', 'WMS', 'Des références en double dans le fichier articles'],
          ['Erreurs de préparation et de lots', 'WMS avec lecture code-barres', 'Des étiquettes fournisseurs absentes ou illisibles'],
          ['Camions mal remplis, livraisons impossibles à suivre', 'TMS', 'Des commandes transmises trop tard par les ventes'],
          ['Stock comptable différent du stock réel', 'ERP et inventaires tournants', 'Des mouvements jamais saisis'],
          ['Ressaisies entre plusieurs fichiers Excel', 'ERP, ou interface entre outils', 'Un processus que personne n’a décrit'],
        ],
      },
    },
    {
      h2: 'Exemple : chiffrer un WMS avant de rencontrer un éditeur',
      intro: 'Cet exercice est refait en salle avec vos propres chiffres. Les valeurs ci-dessous sont un exemple.',
      table: {
        head: ['Étape', 'Calcul', 'Résultat'],
        rows: [
          ['Erreurs par jour', '800 lignes préparées × 1,5 %', '12 erreurs'],
          ['Coût par jour', '12 erreurs × 100 MAD (retour, réexpédition, avoir)', '1 200 MAD'],
          ['Coût par an', '1 200 MAD × 250 jours', '300 000 MAD'],
          ['Gain si les erreurs baissent de moitié', '300 000 MAD × 50 %', '150 000 MAD par an'],
        ],
      },
      outro: 'Comparez ce gain au coût complet : licences, intégration, terminaux, formation et temps de vos équipes. S’il ne couvre pas le projet, il faut d’abord corriger le processus.',
    },
    {
      h2: 'Que préparer avant les deux jours ?',
      list: [
        'Le nombre de références, d’emplacements et de lignes préparées par jour.',
        'Un export du fichier articles, avec unités, codes-barres et dimensions s’ils existent.',
        'La liste des logiciels en place et des échanges entre eux.',
        'Trois incidents récents : une erreur, un retard et un écart de stock.',
      ],
      outro: 'Pour voir un outil avant la formation, essayez la [démo WMS](/demo/wms) et la [démo TMS](/demo/tms).',
    },
    {
      h2: 'Formation ou accompagnement de projet ?',
      intro: 'La formation convient si vos équipes doivent écrire le besoin, comparer les offres et suivre l’intégrateur. Si personne n’a de temps à y consacrer, une mission d’assistance est plus adaptée : voir notre [conseil et AMOA](/conseil).',
    },
  ],
  'douane-import-export': [
    {
      h2: 'Douane en 2027 : ce qui change pour les importateurs',
      intro: 'La loi de finances 2027 est votée. La formation intègre les points qui touchent vos dossiers.',
      list: [
        'À partir du 1er janvier 2027, de nouvelles lignes du tarif douanier s’appliquent. Voir [comment vérifier votre tarif](/blog/plf-2027-verifier-les-changements-du-tarif-douanier).',
        'À partir du 1er juillet 2027, une avance fiscale de 3 % de la valeur en douane vise certaines importations revendues en l’état. Voir [comment simuler l’avance](/blog/plf-2027-simuler-lavance-fiscale-a-limportation).',
        'Le tarif appliqué est, en principe, celui du jour où la déclaration est enregistrée. Voir [les commandes à cheval sur deux années](/blog/preparer-la-transition-tarifaire-entre-decembre-et-janvier).',
      ],
    },
    {
      h2: 'Exemple : calculer les droits et la TVA d’un import',
      intro: 'Les participants refont ce calcul sur un produit de leur entreprise. Ici, la valeur en douane est de 200 000 MAD et le droit d’importation est supposé à 10 %.',
      table: {
        head: ['Étape', 'Calcul', 'Montant'],
        rows: [
          ['Droit d’importation', '200 000 × 10 %', '20 000 MAD'],
          ['Base de TVA simplifiée', '200 000 + 20 000', '220 000 MAD'],
          ['TVA à l’importation', '220 000 × 20 %', '44 000 MAD'],
          ['Total à prévoir', '20 000 + 44 000', '64 000 MAD'],
        ],
      },
      outro: 'Exemple simplifié, hors taxe parafiscale et autres taxes propres au produit. Les taux réels se vérifient dans le tarif en vigueur.',
    },
    {
      h2: 'Les erreurs qui bloquent un conteneur',
      table: {
        head: ['Erreur', 'Conséquence', 'Travaillé en formation'],
        rows: [
          ['Nomenclature choisie par ressemblance', 'Droits erronés, risque de redressement', 'Classement à partir de la fiche technique'],
          ['Incoterm mal compris', 'Transport ou assurance payés deux fois', 'Répartition des coûts et des risques'],
          ['Facture et liste de colisage différentes', 'Questions de la douane, attente au port', 'Contrôle croisé du dossier avant départ'],
          ['Certificat d’origine absent ou incomplet', 'Droit réduit refusé', '[Règles de l’EUR.1](/blog/certificat-d-origine-eur1-les-regles-pratiques)'],
          ['Documents reçus après le navire', '[Surestaries et magasinage](/blog/surestaries-et-frais-de-magasinage-au-port-les-eviter)', 'Calendrier documentaire à rebours'],
        ],
      },
    },
    {
      h2: 'Cette formation ou « Réussir sa Première Importation » ?',
      list: [
        'Vous gérez déjà des dossiers ou une équipe import-export : choisissez cette formation de 2 jours.',
        'Vous lancez une activité et préparez votre premier achat à l’étranger : la formation [Réussir sa Première Importation](/formation-import) dure 1 jour.',
        'Vous visez le statut d’opérateur agréé : voir l’[accompagnement OEA](/accompagnement-oea).',
      ],
    },
  ],
  'gestion-stocks-approvisionnements': [
    {
      h2: 'Exemple : calculer un stock de sécurité et un point de commande',
      intro: 'C’est le calcul central de la formation. Exemple : un article se vend en moyenne à 100 unités par jour, avec un écart type de 20 unités. Le fournisseur livre en 9 jours et vous visez environ 95 % de cycles sans rupture.',
      table: {
        head: ['Étape', 'Calcul', 'Résultat'],
        rows: [
          ['Stock de sécurité', '1,65 × 20 × √9', '99 unités'],
          ['Besoin pendant le délai', '100 × 9 jours', '900 unités'],
          ['Point de commande', '900 + 99', '999 unités'],
        ],
      },
      outro: 'La formule suppose un délai fournisseur stable. Quand il varie, le stock de sécurité augmente : ce cas est traité en salle.',
    },
    {
      h2: 'Quelle règle de réapprovisionnement pour quel article ?',
      intro: 'Le classement ABC mesure la valeur, le classement XYZ mesure la régularité de la demande. Les deux ensemble évitent d’appliquer la même règle à tout le catalogue.',
      table: {
        head: ['Type d’article', 'Exemple', 'Règle de départ'],
        rows: [
          ['AX : forte valeur, demande régulière', 'Produit phare', 'Commandes fréquentes, stock de sécurité calculé'],
          ['AZ : forte valeur, demande irrégulière', 'Pièce coûteuse', 'Commande au besoin, validation par un responsable'],
          ['CX : faible valeur, demande régulière', 'Consommable', 'Seuil simple et quantités plus grandes'],
          ['CZ : faible valeur, demande rare', 'Référence ancienne', 'Commande à la demande ou arrêt de la référence'],
        ],
      },
    },
    {
      h2: 'Quelles données apporter ?',
      list: [
        '12 mois de sorties par article, en quantités.',
        'Le stock actuel et sa valeur.',
        'Les délais fournisseurs réels, de la commande à la réception.',
        'Les ruptures connues sur la période.',
      ],
      outro: 'Un échantillon de 30 à 50 références suffit pour les exercices. Les données peuvent être rendues anonymes avant l’envoi.',
    },
    {
      h2: 'Gestion des stocks, DDMRP ou mission de conseil ?',
      list: [
        'Vos paramètres sont fixés à l’habitude : commencez par cette formation.',
        'Les bases sont acquises, mais les délais longs créent des à-coups : voir la [formation DDMRP](/formation/ddmrp).',
        'Le stock bloque la trésorerie et il faut agir vite : voir nos [missions de conseil](/conseil).',
      ],
      outro: 'Pour réviser avant la session : [les 12 méthodes de gestion des stocks](/blog/gestion-des-stocks-les-12-methodes-essentielles-expliquees) et [la formule de Wilson](/blog/formule-de-wilson-la-quantite-economique-est-elle-depassee).',
    },
  ],
  'caces-cariste': [
    {
      h2: 'Le CACES est-il valable au Maroc ?',
      intro: 'Le CACES® est un dispositif français. Le certificat est délivré après un test passé auprès d’un organisme testeur certifié. Notre formation suit le contenu du référentiel R489, mais remet une attestation interne Nextinotech, pas un CACES® officiel.',
      list: [
        'Pour conduire dans votre entrepôt au Maroc : l’attestation documente la formation et l’évaluation pratique de chaque cariste. Vérifiez si un client, un assureur ou un donneur d’ordre exige autre chose.',
        'Pour un emploi en France : le certificat officiel peut être demandé. Il faut alors passer le test auprès d’un organisme certifié.',
      ],
      outro: 'Pour les règles françaises, voir la [foire aux questions CACES® de l’INRS](https://www.inrs.fr/dam/inrs/PDF/caces-faq.pdf).',
    },
    {
      h2: 'Quelle catégorie R489 pour quel chariot ?',
      table: {
        head: ['Catégorie', 'Engin', 'Usage courant'],
        rows: [
          ['1A', 'Transpalette à conducteur porté, levée jusqu’à 1,20 m', 'Préparation de commandes, quais'],
          ['1B', 'Gerbeur à conducteur porté, levée supérieure à 1,20 m', 'Stockage à faible hauteur'],
          ['3', 'Chariot frontal jusqu’à 6 tonnes', 'Chargement et déchargement de camions'],
          ['5', 'Chariot à mât rétractable', 'Allées étroites et palettiers hauts'],
        ],
      },
      outro: 'Le référentiel compte d’autres catégories : 2A, 2B, 4, 6 et 7. Indiquez-nous la marque et le modèle de vos engins pour vérifier la bonne catégorie.',
    },
    {
      h2: 'Quel budget pour une équipe de caristes ?',
      intro: 'Le tarif est de 2 500 MAD HT par participant. Pour un groupe complet de 6 caristes, comptez 15 000 MAD HT. La durée varie de 3 à 5 jours selon l’expérience du groupe et le nombre de catégories.',
    },
    {
      h2: 'Que préparer sur votre site ?',
      list: [
        'Un chariot en bon état, avec sa notice et son dernier rapport de vérification.',
        'Une zone libre et balisée, fermée aux piétons pendant la pratique.',
        'Des charges et des palettes représentatives de votre activité.',
        'Des chaussures de sécurité et un gilet pour chaque participant.',
      ],
      outro: 'À compléter par la [formation HSE entrepôt](/formation/hse-entrepot) pour les risques qui concernent toute l’équipe.',
    },
  ],
}
