# Exercices — Facturation, prêts et statistiques (Applications 10-14)

*Source : `Epreuve/PDFs/ADITIONALPDFs/exo complet excel.pdf` (manuel « Tableur Excel — Applications »,
éditeur SoftDom). Extrait scanné sans couche texte, transcrit à partir des pages images.*

## Application 10 — Inscriptions scolaires (frais de scolarité par filière)

### Contexte

Un établissement gère le point financier des inscriptions au jour le jour. La totalité de la
scolarité est versée à l'inscription.

**Feuille Filiere** (table horizontale, ligne 2 = codes, ligne 3 = libellés, ligne 4 = scolarité) :

| | AC | BF | CG | IG |
|---|---|---|---|---|
| Libellé | Action commerciale | Banque et Finance | Comptabilité et Gestion | Informatique de Gestion |
| Scolarité | 300 000 | 350 000 | 300 000 | 400 000 |

**Feuille Etudiant** : Matricule (E01-E13), Nom, Prénom, Code filière.

### Travail à faire

1. Proposer un exemplaire de la feuille **Inscription** : date du jour, informations de
   l'étudiant et sa filière, recette journalière, nombre total d'inscrits, nombre d'inscrits en
   Informatique de Gestion, recette perçue chez les étudiants en Comptabilité et Gestion.
2. Élaborer le dictionnaire des formules.

### Corrigé

Feuille **Inscription** proposée (une ligne par inscription du jour : `Matricule` saisi, le
reste calculé) :

| Cellule | Formule | Rôle |
|---|---|---|
| Date du jour | `=AUJOURDHUI()` | Date système |
| Nom / Prénom | `=RECHERCHEV(Matricule; Etudiant!$A$4:$D$16; 2; FAUX)` (3 pour le prénom) | Identité de l'étudiant |
| Code filière | `=RECHERCHEV(Matricule; Etudiant!$A$4:$D$16; 4; FAUX)` | Filière de l'étudiant |
| Libellé filière | `=RECHERCHEH(CodeFilière; Filiere!$B$2:$E$4; 2; FAUX)` | Recherche **horizontale** (table Filiere organisée en lignes, pas en colonnes) |
| Montant à payer | `=RECHERCHEH(CodeFilière; Filiere!$B$2:$E$4; 3; FAUX)` | Scolarité de la filière (ligne 3 de la table) |
| Recette journalière | `=SOMME(plage_montants_du_jour)` | Total encaissé du jour |
| Nombre total d'inscrits | `=NBVAL(plage_matricules_du_jour)` | Compte les lignes saisies |
| Nombre d'inscrits en IG | `=NB.SI(plage_codes_du_jour; "IG")` | — |
| Recette perçue en CG | `=SOMME.SI(plage_codes_du_jour; "CG"; plage_montants_du_jour)` | — |

## Application 11 — Facturation AMY (deux tarifs, remise sur quantité)

### Contexte

Règles de gestion : Prix 2 pour un ancien client, Prix 1 pour un nouveau client ; remise de 10 %
si quantité ≥ 12 ; TVA 18 %.

**Feuille Produit** : Code (P1-P5), Libellé, Prix 1, Prix 2.

### Travail à faire

1. Facture d'un ancien client.
2. Facture d'un nouveau client.
3. Dictionnaire des formules, en tenant compte de la recopie.

### Corrigé

| Cellule | Formule (ligne de facture) |
|---|---|
| PU (ancien client) | `=RECHERCHEV(Code; Produit!$B$2:$D$7; 3; FAUX)` *(Prix 2, colonne D)* |
| PU (nouveau client) | `=RECHERCHEV(Code; Produit!$B$2:$D$7; 2; FAUX)` *(Prix 1, colonne C)* |
| Montant brut | `=Qté*PU` |
| Remise | `=SI(Qté>=12; MontantBrut*10%; 0)` |
| Montant net | `=MontantBrut-Remise` |
| TVA | `=MontantNet*18%` |
| Montant TTC | `=MontantNet+TVA` (ou `=MontantNet*1,18`) |

Toutes les formules utilisent des références **relatives** pour `Qté`/`PU`/`Montant` (recopie
verticale ligne par ligne) et une plage **absolue** (`$B$2:$D$7`) pour la table `Produit`, qui ne
doit pas se décaler à la recopie.

## Application 12 — Mensualité d'un prêt (fonction VPM)

Prêt de 400 000 F sur 36 mois, taux annuel 9 %.

| Cellule | Formule |
|---|---|
| B4 (Mensualité) | `=VPM(B3/12; B2; -B1)` *(taux mensuel = taux annuel/12 ; signe négatif sur le montant du prêt car c'est une sortie d'argent pour l'emprunteur, VPM renvoie alors un résultat positif)* |

## Application 13 — Remboursement d'un capital (tableau d'amortissement)

Emprunt 1 000 000 F, taux annuel 13,75 %, 12 échéances mensuelles constantes.

| Cellule | Formule | Vérification |
|---|---|---|
| B5 (Annuité) | `=VPM($B$2/12; $E$2; -$D$3)` | 89 669,53 — constante, recopiée sur toute la colonne |
| D5 (Intérêt période 1) | `=$D$3*$B$2/12` | 1 000 000 × 13,75 %/12 = 11 458,33 |
| D6 (Intérêt période suivante) | `=($D$3-SOMME($C$5:C5))*$B$2/12` | Intérêt = capital restant dû × taux mensuel ; recopiée vers le bas |
| C5 (Amortissement) | `=$B$5-D5` | 89 669,53 − 11 458,33 = 78 211,20 |
| E5 (Amortissement + Intérêt) | `=C5+D5` | Doit toujours redonner l'annuité (89 669,53) |
| Ligne 17 (totaux) | `=SOMME(...)` sur chaque colonne | Amortissement total = capital emprunté (1 000 000) |

## Application 14 — Statistiques des ventes par zone et semestre (société YAKABE)

**Feuille RELEVE** : Représentant, Sexe, Zone (Nord/Sud), Semestre (1/2), CA.
**Feuille STATISTIQUE**, cellules à compléter :

| Cellule | Formule |
|---|---|
| Nombre de représentantes du Nord au 2ᵉ semestre | `=NB.SI.ENS(Sexe; "F"; Zone; "Nord"; Semestre; 2)` |
| Total des CA des représentants du Nord | `=SOMME.SI(Zone; "Nord"; CA)` |
| Total des CA du Sud au 2ᵉ semestre | `=SOMME.SI.ENS(CA; Zone; "Sud"; Semestre; 2)` |
