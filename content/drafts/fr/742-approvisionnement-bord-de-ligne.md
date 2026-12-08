---
title: "Approvisionnement bord de ligne : concevoir le système"
slug: "approvisionnement-bord-de-ligne-concevoir-le-systeme"
date: "2027-01-27"
author: "Youssef B"
image: "/images/business.webp"
schema: "Article"
keywords: "approvisionnement bord de ligne, alimentation des lignes de production, magasin bord de ligne, logistique interne usine, kitting production"
description: "Stock bord de ligne, conditionnements, fréquences, kitting ou séquencement, signal de réapprovisionnement : concevoir l'alimentation des postes de production."
---

# Approvisionnement bord de ligne : concevoir le système

**L'approvisionnement bord de ligne consiste à amener aux postes de production les bonnes pièces, dans le bon conditionnement, au bon moment, avec un stock au poste juste suffisant pour ne jamais arrêter la ligne.** Sa conception fixe la surface au poste, les allées logistiques, les conditionnements et le nombre de personnes qui alimentent. Mal conçu, il encombre les postes et fait marcher les opérateurs ; bien conçu, il libère du temps de production.

## Les décisions de conception

### 1. Le mode de présentation par pièce

| Mode | Principe | Pour quelles pièces |
|---|---|---|
| Stock au poste en bac | Bacs réapprovisionnés par signal | Petites pièces courantes, consommation régulière |
| Palette ou grand conteneur au poste | Conteneur complet remplacé à vide | Pièces volumineuses, forte consommation |
| Kitting | Kit de pièces préparé par produit ou par lot | Grande variété, faible espace au poste |
| Séquencement | Pièces livrées dans l'ordre de passage des produits | Variantes nombreuses et volumineuses (ex. automobile) |

### 2. Le conditionnement

Petits conditionnements ergonomiques au poste (bacs manipulables), avec un reconditionnement entre la palette fournisseur et le bac si nécessaire. Le conditionnement fixe la fréquence de passage et la surface au poste.

### 3. Le signal de réapprovisionnement

Kanban (carte ou bac vide), signal électronique, appel par le système de pilotage de production, ou tournée à fréquence fixe avec rattrapage. Voir [le Kanban en production](/blog/kanban-en-production-la-mise-en-place-pas-a-pas).

### 4. Les tournées

Un « petit train » ou un opérateur logistique parcourt un circuit fixe à fréquence régulière, dépose les pleins et reprend les vides. Le temps de cycle de la tournée détermine le stock au poste.

## Le calcul du stock au poste

> Stock au poste ≈ consommation pendant (intervalle entre deux passages + temps de réaction) + sécurité

Exemple : une pièce consommée à 60 unités par heure, tournée toutes les 60 minutes, réaction de 30 minutes, sécurité de 30 minutes : stock au poste d'environ 120 unités, soit deux bacs de 60 en double bac.

## L'impact sur l'implantation

- Allées logistiques séparées des allées opérateurs, le long des lignes.
- Face d'alimentation des postes côté allée logistique.
- Supermarché ou zone de préparation proche des lignes, placé selon [le schéma des flux de l'usine](/blog/implanter-une-usine-commencer-par-le-schema-des-flux).
- Zone de retour des vides et des emballages.

## Questions fréquentes

### Kitting ou stock au poste ?

Le kitting économise l'espace au poste et réduit les erreurs de choix de pièce, mais ajoute une préparation en amont. Il se justifie quand la variété est forte et la place au poste limitée.

### Qui doit alimenter les lignes ?

Une fonction logistique dédiée plutôt que les opérateurs de production : chaque minute d'opérateur passée à chercher des pièces est une minute de production perdue.

## Aller plus loin

Voir [la logistique industrielle](/blog/logistique-industrielle-au-maroc-organisation-flux-et) et [le juste-à-temps hors automobile](/blog/juste-a-temps-hors-automobile-applicable-ou-illusion).
