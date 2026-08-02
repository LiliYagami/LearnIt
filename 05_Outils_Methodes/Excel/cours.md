# Bureautique — Tableur Excel (NEB 2103)

> Dossier 2 de l'épreuve de Tronc Commun (3h). L'épreuve porte systématiquement sur
> l'automatisation d'un calcul de paie ou de facturation par tranches, à partir d'un classeur
> multi-feuilles.

## 1. Dictionnaire des variables : la règle de base

Avant toute formule, on distingue strictement deux types de cellules :
- **Zones de saisie** : données brutes entrées manuellement (matricules, heures travaillées…).
  Jamais de formule dedans.
- **Zones de formules** : cellules calculées automatiquement (recherches, sommes,
  conditions). Jamais de saisie manuelle dedans — uniquement des formules.

Un « dictionnaire des variables » liste, pour chaque zone du classeur, son rôle, sa plage de
cellules et son type (saisie ou formule).

## 2. Fonctions clés attendues

| Fonction | Usage typique |
|---|---|
| `RECHERCHEV(valeur; plage; colonne)` | Retrouver une info (nom, taux…) à partir d'une clé (matricule, code) |
| `INDEX(plage; ligne; colonne)` | Lire une valeur dans un tableau croisé à deux entrées (ex. grille de taux par qualification × niveau) |
| `CONCATENER(a; " "; b)` | Assembler plusieurs cellules en une chaîne (ex. prénom + nom) |
| `SOMME(plage)` | Total simple |
| `SOMME.SI(plage_critère; critère; plage_somme)` | Total conditionnel (ex. total des heures d'un salarié précis) |
| `NB.SI(plage; critère)` | Compter les cellules qui remplissent une condition (ex. nombre d'étudiants d'une filière) |
| `MOYENNE(plage)` / `MAX(plage)` / `MIN(plage)` | Statistiques simples sur une plage |
| `ET(condition1; condition2; …)` | Vrai seulement si **toutes** les conditions le sont — se combine avec `SI(ET(...); alors; sinon)` |
| `SI(condition; alors; sinon)` | Calcul par tranches (imbrication de `SI` pour plusieurs seuils) |

## 3. Étude de cas résolue — paie BTP (heures supplémentaires par tranches)

Contexte : temps de travail de référence = 140h. Heures sup payées **+25 %** jusqu'à 20h de
dépassement, puis **+50 %** au-delà.

```
' Retrouver nom + prénom à partir du matricule
=CONCATENER(RECHERCHEV(B6; Salaries!A$3:E$23; 3); " "; RECHERCHEV(B6; Salaries!A$3:E$23; 2))

' Taux horaire croisé (qualification × niveau), multiplié par le temps passé
=INDEX(Grille!C$4:D$9; RECHERCHEV(B6; Salaries!A$3:E$23; 4); RECHERCHEV(B6; Salaries!A$3:E$23; 5)) * E6

' Cumul des heures d'un salarié sur tous les chantiers du mois
=SOMME.SI(B$6:B$129; A134; E$6:E$129)

' Tranche 1 : heures sup à 25%, plafonnées à 20h (de 141h à 160h)
=SI(B134<=140; 0; SI(B134<160; B134-140; 20))

' Tranche 2 : heures sup à 50%, au-delà de la 160e heure
=SI(B134<=160; 0; B134-160)
```

**Lecture des formules imbriquées** : le `SI` de la tranche 1 traite trois cas dans l'ordre —
pas d'heures sup (`≤140`), heures sup partielles (`140` à `160`), heures sup plafonnées à 20
(`≥160`, la suite étant absorbée par la tranche 2).

## 4. Remises échelonnées et lecture par seuils

Autre schéma classique de `SI` imbriqués : une **remise dont le taux dépend d'un seuil de
montant**, plutôt qu'un cumul par tranches successives (comme en section 3).

```
' Taux de remise selon le total hors taxes (Total HT en H2) :
'   < 50 000  → 0 %
'   50 000 à 80 000  → 5 %
'   80 000 à 100 000 → 8 %
'   > 100 000        → 10 %
=SI(H2<50000; 0; SI(H2<80000; 5%; SI(H2<100000; 8%; 10%)))
```

**Lecture** : contrairement aux tranches cumulatives (chaque palier ajoute son propre montant),
ici **un seul taux s'applique à la totalité** du montant une fois le seuil franchi — piège
fréquent de confondre les deux logiques.

**Combiner deux conditions** avec `ET` : une remise supplémentaire de 5 % s'applique aux
grossistes **uniquement si** leur montant hors taxes dépasse 10 000 €.

```
=SI(ET(B2="Grossiste"; H2>10000); 5%; 0)
```

## Ressources
- `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` — module 2 (Bureautique).
- `Epreuve/PDFs/retranscription_epreuves_SIL_p13_20.pdf` — sujet Tronc Commun complet (Dossier 2 + annexes).
- `CoursEcole/excel/exo excel.pdf` — planche de TD bureautique (BTS 2008, filières GC/MRH) +
  partiel IRGIB Africa 2023 : source des sections 2 (NB.SI/MOYENNE/ET) et 4 (remises échelonnées).
