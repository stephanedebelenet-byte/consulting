---
title: "Dimensionner les stocks d'une nouvelle usine"
slug: "dimensionner-les-stocks-d-une-nouvelle-usine"
date: "2027-01-29"
author: "Youssef B"
image: "/images/charts.webp"
schema: "Article"
keywords: "stocks nouvelle usine, dimensionner magasin matières premières, stock produits finis usine, stock de sécurité usine, surface magasin usine"
description: "Matières, composants, en-cours, produits finis : calculer les stocks cibles d'une nouvelle usine pour dimensionner magasins et BFR."
---

# Dimensionner les stocks d'une nouvelle usine

**Les stocks d'une nouvelle usine se calculent par catégorie (matières et composants, en-cours, produits finis) à partir des consommations, des délais d'approvisionnement, des tailles de lots et de la variabilité.** Ce calcul sert deux fois : il dimensionne les magasins du bâtiment et il chiffre le besoin en fonds de roulement du business plan. Le sous-estimer sature l'usine dès la première année ; le surestimer immobilise du capital et du béton.

## Les quatre composantes d'un stock

1. **Stock de cycle** : la moitié du lot d'approvisionnement ou de fabrication en moyenne. Des lots fournisseurs importants (conteneur complet, minimum de commande) l'augmentent fortement.
2. **Stock de sécurité** : couvre la variabilité de la demande et du délai ; voir [la formule du stock de sécurité](/blog/stock-de-securite-formule-exemple-chiffre-et-pieges).
3. **Stock en transit ou en attente** : marchandises importées en mer, en dédouanement, en contrôle qualité avant libération.
4. **Stock d'anticipation** : constitué avant une saison, une maintenance planifiée, un transfert.

## Les spécificités d'une usine neuve

- **Fournisseurs lointains** : une matière importée d'Asie avec plusieurs semaines de transport et des commandes par conteneur demande un stock bien plus important qu'un fournisseur local.
- **Montée en cadence** : les premiers mois, les rendements sont plus bas et les rebuts plus élevés ; il faut plus de matière par produit fini.
- **Fiabilité inconnue** : sans historique, on prend des hypothèses prudentes sur les délais et la variabilité, à réviser après six mois.
- **Contrôle qualité à réception** : un délai de quarantaine allonge le stock.

## De la valeur à la surface

| Catégorie | Unité de calcul | Conversion surface |
|---|---|---|
| Matières en vrac ou sacs | Tonnes ou palettes | Stockage au sol ou racks |
| Composants | Palettes, bacs | Racks, étagères, bord de ligne |
| En-cours | Lots, conteneurs | Zones tampons entre opérations |
| Produits finis | Palettes | Racks, zone d'expédition |

On convertit chaque stock cible en emplacements, en tenant compte des conditionnements réels, puis en surface selon le système de stockage ; voir [dimensionner un entrepôt](/blog/dimensionner-un-entrepot-surfaces-quais-et-hauteur).

## Le lien avec la trésorerie

Le stock moyen valorisé entre dans le besoin en fonds de roulement, avec les délais clients et fournisseurs. Pour une usine nouvelle, c'est souvent un montant que le business plan sous-estime ; voir [le cycle cash-to-cash](/blog/cycle-cash-to-cash-dso-dio-et-dpo-pour-la-supply-chain).

## Questions fréquentes

### Comment calculer les stocks sans historique ?

À partir des prévisions de production, des nomenclatures, des délais fournisseurs négociés et d'hypothèses de variabilité prudentes, puis en ajustant après les premiers mois réels.

### Faut-il construire le magasin pour le stock de démarrage ou de croisière ?

Pour le stock de croisière à l'horizon retenu, avec une solution temporaire (stockage externe) si le démarrage demande davantage.

## Aller plus loin

Voir [le schéma des flux d'une usine](/blog/implanter-une-usine-commencer-par-le-schema-des-flux) et la mission [Programme BFR : cash et stocks](/missions/programme-bfr-cash-stocks).
