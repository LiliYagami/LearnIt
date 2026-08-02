# Exercice — Dictionnaire des variables et des formules

*Sujet officiel (Dossier 2, Tronc Commun) : automatisation de la paie d'une société de BTP.*

## Contexte

Le classeur comporte 3 feuilles : `Grille` (taux horaires par qualification et niveau),
`Salaries` (matricule, nom, prénom, qualification, niveau), `Recapitulatif` (relevé journalier
des heures par salarié et par chantier, colonnes A à F, lignes 6 à 129, puis synthèse par
salarié lignes 134 à 150). Temps de travail de référence : 140h. Heures sup : +25 % jusqu'à 20h
de dépassement, +50 % au-delà.

## Travail à faire

1. Élaborez le **dictionnaire des variables** de la feuille `Recapitulatif` (distinguer zones de
   saisie et zones de formules).
2. Présentez le **dictionnaire des formules** (une ligne par cellule/plage calculée, avec la
   formule exacte et son explication).

## Corrigé

### 1. Dictionnaire des variables

| Zone | Plages | Type | Rôle |
|---|---|---|---|
| Relevés journaliers | `A6:B129`, `D6:E129` | Saisie | Matricule, chantier, heures effectuées (entrées manuellement) |
| Nom/prénom calculés | `C6:C129` | Formule | Recherche via `RECHERCHEV` à partir du matricule |
| Montant journalier | `F6:F129` | Formule | Taux horaire (via `INDEX`) × heures |
| Synthèse par salarié | `A134:A149` | Saisie | Liste des matricules |
| Totaux par salarié | `B134:D149`, `F134:F149` | Formule | `SOMME.SI` + tranches `SI` |
| Totaux généraux | `C150:F150` | Formule | `SOMME` des colonnes de synthèse |

### 2. Dictionnaire des formules

Voir `cours.md` section 3 pour le détail de chaque formule (`CONCATENER`+`RECHERCHEV`, `INDEX`
croisé, `SOMME.SI`, `SI` imbriqués pour les tranches 25 %/50 %).

## Exercice 2 — Statistiques par filière

*Inspiré d'une planche de TD bureautique (BTS) : frais de scolarité par filière SIL/GI/RIT.*

### Contexte

Une feuille `Etudiants` liste, pour chaque étudiant (lignes 2 à 26) : son nom (colonne A) et son
code filière (colonne B, valeurs `SIL`, `GI` ou `RIT`). Une feuille `Tarifs` donne les frais
annuels par filière (`SIL` = 375 000, `GI` = 425 000, `RIT` = 450 000, en A2:B4).

### Travail à faire

1. Écrivez la formule de la cellule C2 (frais dus par l'étudiant) à recopier jusqu'à C26.
2. Écrivez la formule donnant le nombre d'étudiants inscrits en filière `SIL`.
3. Écrivez la formule donnant la moyenne des frais dus, tous étudiants confondus.

### Corrigé

```
' C2 : frais dus, selon la filière de l'étudiant en B2
=RECHERCHEV(B2; Tarifs!$A$2:$B$4; 2; FAUX)

' Nombre d'étudiants en filière SIL
=NB.SI(B2:B26; "SIL")

' Moyenne des frais dus sur l'ensemble des étudiants
=MOYENNE(C2:C26)
```

**Point de vigilance** : le 4ᵉ argument `FAUX` de `RECHERCHEV` impose une correspondance
**exacte** avec le code filière — sans lui, `RECHERCHEV` accepte une correspondance approchée
(utile pour une recherche par tranche, mais source d'erreur silencieuse ici si un code est mal
orthographié : la fonction renverrait quand même un résultat, faux).
