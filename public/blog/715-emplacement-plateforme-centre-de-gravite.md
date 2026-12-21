---
title: "Localiser un entrepôt : la méthode du centre de gravité"
slug: "localiser-un-entrepot-la-methode-du-centre-de-gravite"
date: "2026-12-21"
author: "Youssef B"
image: "/images/charts.webp"
schema: "Article"
keywords: "centre de gravité logistique, localisation entrepôt, où implanter un entrepôt, optimisation réseau logistique, choix emplacement plateforme Maroc"
description: "Calculer le centre de gravité des flux pour localiser un entrepôt, puis le corriger par le coût réel du transport, les délais et les contraintes du terrain."
---

# Localiser un entrepôt : la méthode du centre de gravité

**La méthode du centre de gravité localise le point qui minimise la somme des distances pondérées par les volumes vers les fournisseurs et les clients.** C'est un point de départ, pas une réponse : le résultat doit ensuite être confronté au réseau routier réel, aux tarifs de transport, aux délais promis et aux terrains disponibles.

## Le calcul

Pour chaque point du réseau (usine, port, fournisseur, client ou zone de livraison), on relève ses coordonnées (latitude, longitude) et son volume annuel (tonnes, palettes ou expéditions), éventuellement pondéré par le coût unitaire du transport.

> X centre = Σ (xi × Vi × Ci) / Σ (Vi × Ci)
> Y centre = Σ (yi × Vi × Ci) / Σ (Vi × Ci)

où Vi est le volume et Ci le coût de transport par unité de distance (plus élevé en distribution fine qu'en approvisionnement par camion complet).

## Exemple simplifié

| Point | Rôle | Volume annuel (palettes) | Poids coût |
|---|---|---|---|
| Port de Casablanca | Approvisionnement import | 12 000 | 1 |
| Usine de Berrechid | Approvisionnement local | 6 000 | 1 |
| Grand Casablanca | Clients | 9 000 | 2 |
| Rabat-Kénitra | Clients | 5 000 | 2 |
| Marrakech | Clients | 3 000 | 2 |
| Fès-Meknès | Clients | 3 000 | 2 |

Le coût plus élevé de la distribution tire le centre vers les clients. Dans ce type de configuration, le centre tombe généralement dans l'axe Casablanca-Berrechid ; c'est ensuite le calcul des coûts réels sur deux ou trois terrains candidats qui tranche.

## Les corrections indispensables

1. **Distances routières réelles** au lieu des distances à vol d'oiseau, et temps de trajet aux heures de livraison.
2. **Tarifs réels** : un camion complet et une tournée de livraison n'ont pas la même structure de prix.
3. **Délais de service** : un client livré en J+1 avant 10 h impose un rayon maximal.
4. **Contraintes foncières** : le centre tombe rarement sur un terrain disponible et conforme.
5. **Scénarios** : refaire le calcul avec les volumes à cinq ans, et avec un ou deux sites.

## Un ou plusieurs sites

Ajouter une plateforme réduit le coût de distribution mais augmente le stock total (stock de sécurité dupliqué), les coûts fixes et la complexité. La comparaison se fait sur le coût total : transport amont et aval, stockage, coûts fixes de site, coût du stock immobilisé. Voir [l'optimisation du réseau logistique multi-sites](/blog/optimisation-du-reseau-logistique-au-maroc-strategie-multi) pour l'approche réseau.

## Questions fréquentes

### Le centre de gravité suffit-il pour choisir un terrain ?

Non : il désigne une zone de recherche. Le choix final se fait en comparant les coûts complets de deux ou trois terrains réels.

### Quels outils pour ce calcul ?

Un tableur suffit pour le centre de gravité ; pour comparer des réseaux à plusieurs sites, on utilise des outils de modélisation de réseau ou un modèle d'optimisation.

## Aller plus loin

Après la zone, appliquez [la grille de choix d'un terrain](/blog/choisir-un-terrain-logistique-au-maroc-la-grille). Notre mission [Faisabilité d'une nouvelle plateforme](/missions/nouvelle-plateforme-logistique-faisabilite) réalise la modélisation et la comparaison des sites.
