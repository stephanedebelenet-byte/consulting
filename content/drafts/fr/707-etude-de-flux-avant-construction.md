---
title: "Étude de flux avant construction : la méthode"
slug: "etude-de-flux-avant-construction-la-methode"
date: "2026-12-09"
author: "Youssef B"
image: "/images/analytics.webp"
schema: "Article"
keywords: "étude de flux logistique, analyse des flux entrepôt, flux physiques usine, étude flux avant construction, données dimensionnement entrepôt"
description: "Quelles données extraire, comment les nettoyer et quels indicateurs calculer pour qu'une étude de flux serve vraiment à concevoir un entrepôt ou une usine."
---

# Étude de flux avant construction : la méthode

**Une étude de flux transforme l'historique des commandes, des réceptions et des stocks en chiffres de dimensionnement : palettes reçues et expédiées par heure de pointe, lignes préparées, stock en emplacements, profil des articles.** C'est le socle de tout projet de bâtiment logistique ou industriel. Elle se fait sur des données réelles, sur au moins douze mois, et se projette ensuite à l'horizon du projet.

## Les données à extraire

| Donnée | Source habituelle | Usage |
|---|---|---|
| Lignes de commandes clients (date, article, quantité, client) | ERP | Préparation, expédition, saisonnalité |
| Réceptions fournisseurs (date, article, quantité, conditionnement) | ERP ou WMS | Quais entrants, zone de réception |
| Stock par article et par jour ou semaine | ERP ou WMS | Emplacements, systèmes de stockage |
| Fiche article (dimensions, poids, colisage, palettisation) | Base article | Conversion en palettes et colis |
| Départs transport (date, heure, véhicule) | TMS, registre | Quais sortants, horaires |

La fiche article est presque toujours le maillon faible : dimensions manquantes, palettisation inexacte. Prévoyez une campagne de mesure sur les articles qui pèsent le plus dans les volumes.

## Les indicateurs à calculer

1. **Saisonnalité** : volumes par mois, par semaine, par jour de la semaine, par heure. On retient un jour de pointe représentatif, souvent le 90e ou 95e centile plutôt que le maximum absolu.
2. **Profil des commandes** : lignes par commande, unités par ligne, part des commandes en palette complète, en colis, à l'unité.
3. **Analyse ABC en fréquence** : quelle part des lignes est faite par quelle part des articles. Elle oriente le slotting et le choix de la méthode de préparation.
4. **Conversion en unités logistiques** : palettes, colis, unités de vente, par flux.
5. **Stock en emplacements** : nombre d'emplacements par type (palette pleine, demi-palette, étagère, vrac), à la pointe.

## La projection

Appliquez les hypothèses de croissance par famille de produits ou par canal, validées avec le commercial et la direction générale. Distinguez la croissance des volumes et l'évolution du profil : le passage au e-commerce, par exemple, multiplie les lignes à l'unité sans forcément augmenter les palettes.

## Les pièges

- **Travailler sur les factures plutôt que sur les commandes** : on perd le rythme réel de l'activité.
- **Ignorer les flux non tracés** : retours, transferts entre sites, échantillons, emballages.
- **Moyenner la pointe** : un entrepôt dimensionné sur un jour moyen sature tous les lundis.
- **Ne pas faire valider les hypothèses** : la projection doit être signée par ceux qui portent l'objectif commercial.

## Le livrable

Un rapport de quinze à trente pages avec les tableaux de dimensionnement, les hypothèses et leurs sources, plus le fichier de calcul. C'est l'annexe du [programme fonctionnel](/blog/programme-fonctionnel-d-un-entrepot-le-document-cle).

## Questions fréquentes

### Combien de mois d'historique faut-il pour une étude de flux ?

Douze mois au minimum pour capter la saisonnalité, vingt-quatre si possible pour distinguer tendance et accident.

### Que faire si les données sont de mauvaise qualité ?

Les nettoyer sur les articles qui comptent (la loi de Pareto joue en votre faveur), compléter par des mesures terrain et documenter les hypothèses retenues.

## Aller plus loin

Voir [dimensionner un entrepôt](/blog/dimensionner-un-entrepot-surfaces-quais-et-hauteur) et notre approche d'[ingénierie logistique](/blog/ingenierie-logistique-au-maroc-conception-flux-et). La mission [Faisabilité d'une nouvelle plateforme](/missions/nouvelle-plateforme-logistique-faisabilite) commence par cette étude.
