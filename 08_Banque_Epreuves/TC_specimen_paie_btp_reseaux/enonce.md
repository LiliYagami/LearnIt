# Spécimen d'Épreuve de Tronc Commun — Architecture, Bureautique (paie BTP), Réseaux

*Source : `Epreuve/PDFs/SYSTÈMES INFORMATIQUES ET LOGICIELS- TC.pdf` (MESRS/DGES/DEPES) —
Durée : 3 heures.*

## Dossier 1 : Architecture des ordinateurs

Présentez dans un tableau, selon le format ci-après, les termes suivants : Microprocesseur,
RAM, Mbits/s, pixel, MODEM, To, capacité, fréquence, GHz, Disque Dur, résolution, Moniteur,
débit, Go.

| Éléments | Composants (C) / Périphériques (P) | Caractéristiques | Unité de mesure |
|---|---|---|---|
| *(à compléter)* | | | |

## Dossier 2 : Bureautique

Une société de bâtiments et de travaux publics souhaite automatiser la gestion des
rémunérations de ses agents par un tableur. Le classeur permettant ces calculs comporte une
feuille de calcul contenant les données concernant les agents (**Salariés**), une feuille de la
grille tarifaire (**Grille**) et une feuille par mois contenant le relevé journalier des heures
effectuées par les membres du personnel par projet (**Annexe**).

Le temps de travail normal est de **140 heures** pour les salariés. Les heures
supplémentaires sont payées **+25 %** jusqu'à 20 heures supplémentaires, puis **+50 %**
au-delà de ces 20 heures.

**Annexe — Classeur**

*Feuille `Grille`* (taux horaires par qualification et niveau) :

| Code | Désignation | Niveau 1 | Niveau 2 |
|---|---|---|---|
| 1 | Apprenti | 2 250 | 3 140 |
| 2 | Ouvrier d'exécution | 4 100 | 4 700 |
| 3 | Ouvrier professionnel | 4 550 | 5 150 |
| 4 | Compagnon professionnel | 5 400 | 5 800 |
| 5 | Maître ouvrier | 6 200 | 6 500 |
| 6 | Chef d'équipe | 7 000 | 7 750 |

*Feuille `Salaries`* (colonnes A à E, données à partir de la ligne 3) :

| Matricule | Nom | Prénom | Qualification professionnelle | Niveau (1 ou 2) |
|---|---|---|---|---|
| S01 | BOUFFON | Jean | 5 | 1 |
| S02 | ABALO | Luc | 4 | 2 |
| S03 | PAPOU | Jean | 2 | 2 |
| S04 | AZALOU | Cossi | 1 | 2 |
| … | … | … | … | … |
| S20 | ZANNOU | Atalagba | 4 | 1 |
| S21 | ALLAGBE | Louis | 3 | 2 |

*Feuille `RECAPITULATIF`* — Bloc 1, « Relevé des heures » (Année : 2017, Mois : Mars),
colonnes A à F, en-têtes ligne 5, données lignes 6 à 129 :

| Jour | Matricule | Prénom & Nom | Chantier | Temps passé (heures) | Montant |
|---|---|---|---|---|---|
| 1 | S04 | Cossi AZALOU | C465 | 8 | 25 120 |
| 1 | S20 | Atalagba ZANNOU | C465 | 6 | 32 400 |
| 1 | S01 | Jean BOUFFON | C465 | 7 | 43 400 |
| … | … | … | … | … | … |
| 2 | S01 | Jean BOUFFON | C658 | 5 | 31 000 |
| 2 | S20 | Atalagba ZANNOU | C465 | 6 | 32 400 |
| … | | | | | |
| **Totaux (ligne 130)** | | | | **1 000** | **500 000** |

*Feuille `RECAPITULATIF`* — Bloc 2, « Récapitulatif » par salarié, en-têtes ligne 133,
données à partir de la ligne 134 :

| Salarié | Total des heures | Heures sup. 25 % | Heures sup. 50 % | Chantier | Coût |
|---|---|---|---|---|---|
| S20 | 150 | 10 | 0 | C465 | 200 000 |
| S01 | 170 | 20 | 10 | C658 | 150 000 |
| S04 | 130 | 0 | 0 | | |
| **Totaux (ligne 150)** | **1 000** | **210** | **85** | Totaux | **500 000** |

**Travail à faire :**
1. Élaborer le dictionnaire des variables de la feuille `RECAPITULATIF`.
2. Présenter le dictionnaire des formules.

## Dossier 3 : Réseaux informatiques

Dans l'optique d'une sécurisation de ses données, une entreprise envisage de séparer le réseau
administratif des différents serveurs accessibles au public, par une subdivision de son
réseau. L'adresse IP du poste du standard est `212.122.148.50 / 24`.

**Travail à faire :**
1. Quelle est l'adresse du réseau de l'entreprise ?
2. Le masque de sous-réseau, si les sous-réseaux devront comporter 20 machines.
3. L'adresse du sous-réseau de la machine du standard.
4. Le numéro de la machine du standard dans le sous-réseau.
