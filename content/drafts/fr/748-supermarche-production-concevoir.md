---
title: "Supermarché de production : le concevoir et le dimensionner"
slug: "supermarche-de-production-le-concevoir-et-le-dimensionner"
date: "2027-02-04"
author: "Youssef B"
image: "/images/business.webp"
schema: "Article"
keywords: "supermarché de production, supermarché lean, zone de préparation bord de ligne, flux tiré usine, magasin avancé production"
description: "Près des lignes, une place par référence, quantités min-max, préparation des tournées : concevoir le supermarché qui alimente les lignes en flux tiré."
---

# Supermarché de production : le concevoir et le dimensionner

**Un supermarché de production est une zone de stock tampon placée près des lignes, où chaque référence a une place fixe et une quantité limitée, et où les tournées logistiques prélèvent ce que les lignes ont consommé.** C'est la pièce centrale d'un flux tiré : il découple le magasin principal (palettes, grands lots) des postes (petits conditionnements, consommation régulière).

## Les principes

1. **Une place fixe par référence**, identifiée et visible, avec une quantité minimale et maximale.
2. **Accès facile** pour le préparateur des tournées, en face avant ; réapprovisionnement par l'arrière quand c'est possible (étagères dynamiques, premier entré premier sorti).
3. **Proximité des lignes** pour des tournées courtes.
4. **Gestion visuelle** : on voit d'un coup d'œil ce qui manque.
5. **Réapprovisionnement par signal** depuis le magasin principal (kanban, appel système).

## Le dimensionnement

Pour chaque référence :

> Quantité maximale ≈ consommation pendant le délai de réapprovisionnement du supermarché + sécurité, arrondie au conditionnement

Le délai de réapprovisionnement est le temps entre le signal et le retour du conditionnement plein (préparation au magasin principal, transport, rangement). La surface du supermarché se déduit du nombre de références, de leurs conditionnements et du type de rayonnage.

| Type de référence | Présentation au supermarché |
|---|---|
| Petites pièces en bacs | Étagères dynamiques inclinées |
| Pièces moyennes | Chariots ou étagères statiques |
| Pièces volumineuses | Palettes au sol ou en rack bas |
| Kits | Zone de préparation de kits dédiée |

## Les erreurs fréquentes

- Laisser le supermarché devenir un second magasin, sans limite de quantité.
- Placer les références au hasard au lieu de suivre l'ordre de préparation des tournées.
- Ne pas mettre à jour les quantités quand la cadence change.

## Questions fréquentes

### Supermarché et magasin principal : faut-il les deux ?

Dans la plupart des usines, oui : le magasin stocke les lots fournisseurs, le supermarché présente des petites quantités prêtes à partir vers les lignes.

### Le supermarché doit-il être géré dans le WMS ou l'ERP ?

Au minimum comme un emplacement distinct pour que les stocks restent justes ; le détail par place peut rester visuel au début.

## Aller plus loin

Voir [la logistique interne d'usine](/blog/logistique-interne-d-usine-petit-train-kanban-allees), [l'approvisionnement bord de ligne](/blog/approvisionnement-bord-de-ligne-concevoir-le-systeme) et [le Kanban en production](/blog/kanban-en-production-la-mise-en-place-pas-a-pas).
