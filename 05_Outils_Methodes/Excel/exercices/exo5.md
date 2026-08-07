# Exercices — Crédit avec grâce, ristournes, heures sup, notes, paie, commissions (Applications 25-30)

*Source : `Epreuve/PDFs/ADITIONALPDFs/exo complet excel.pdf` (manuel « Tableur Excel — Applications »,
éditeur SoftDom).*

## Application 25 — Crédit avec période de grâce (micro-finance)

Taux mensuel fixe de 2 % sur le restant dû. Une **période de grâce** (en mois) retarde le début
du remboursement : l'annuité se calcule alors sur la durée **résiduelle** (durée totale − période
de grâce).

| Cellule | Formule |
|---|---|
| Annuité | `=VPM(2%; Durée-PériodeDeGrâce; -MontantPrêté)` |
| Nombre de crédits sans période de grâce | `=NB.SI(plage_PériodeDeGrâce; 0)` |

*Vérification : C0001 (durée 8, montant 2 000 000, grâce 0) → `VPM(2%;8;-2000000)` ≈ 273 020 —
correspond au classeur.*

## Application 26 — Ristournes progressives SOAYEDORO (barème par tranches de CA)

Barème **progressif** (comme un barème d'impôt) : chaque tranche de chiffre d'affaires est
ristournée à son propre taux, pas seulement la tranche la plus haute atteinte.

| Tranche de CA | Taux |
|---|---|
| < 2 000 000 | 0 % |
| 2 000 000 – 3 000 000 | 2 % |
| 3 000 000 – 5 000 000 | 3 % |
| 5 000 000 – 7 000 000 | 5 % |
| > 7 000 000 | 8 % |

**Formule (SI imbriqués, cumul tranche par tranche)** :

```
=SI(CA<=2000000; 0;
  SI(CA<=3000000; (CA-2000000)*2%;
    SI(CA<=5000000; 20000+(CA-3000000)*3%;
      SI(CA<=7000000; 80000+(CA-5000000)*5%;
        180000+(CA-7000000)*8%))))
```

*Vérification (double) :*
- *EDJEMESSI, CA = 4 000 000 → tranche 2 (2M-3M) : 1M×2 % = 20 000 ; tranche 3 (3M-4M) :
  1M×3 % = 30 000 ; total = **50 000** — correspond au classeur.*
- *TOUGLO, CA = 10 000 000 → 20 000 + 60 000 + 100 000 + (10M−7M)×8 % = 180 000 + 240 000 =
  **420 000** — correspond au classeur.*

Autres cellules :

| Cellule | Formule |
|---|---|
| Recette annuelle | `=SOMME(plage_CA)` |
| Total des ristournes | `=SOMME(plage_Ristourne)` |
| Nombre de clients non bénéficiaires | `=NB.SI(plage_CA; "<2000000")` |
| Total des CA des clients hommes | `=SOMME.SI(plage_Sexe; "M"; plage_CA)` |
| Nombre de clientes avec CA > 3 000 000 | `=NB.SI.ENS(plage_Sexe; "F"; plage_CA; ">3000000")` |
| Total des ristournes entre 100 000 et 500 000 | `=SOMME.SI.ENS(plage_Ristourne; plage_Ristourne; ">=100000"; plage_Ristourne; "<=500000")` |

## Application 27 — Heures supplémentaires ESSEKPE (majorations 25 % / 50 %)

Temps de travail de référence : 150 h/mois. Au-delà : 25 % de majoration pour les 30 premières
heures supplémentaires, 50 % au-delà.

| Cellule | Formule |
|---|---|
| Heures sup. totales | `=MAX(0; TotalHeures-150)` |
| Heures sup. à 25 % | `=MIN(HeuresSupTotales; 30)` |
| Heures sup. à 50 % | `=MAX(0; HeuresSupTotales-30)` |
| Taux horaire | `=RECHERCHEH(Qualification; Base!$C$14:$E$16; 3; FAUX)` |
| Salaire | `=TauxHoraire*(MIN(TotalHeures;150) + HeuresSup25%*1,25 + HeuresSup50%*1,5)` |
| Nombre de salariés sans heures sup | `=NB.SI(plage_TotalHeures; "<="&150)` |
| Nombre d'ouvriers ayant fait des heures sup | `=NB.SI.ENS(plage_Qualification; "O"; plage_HeuresSupTotales; ">0")` |
| Masse salariale des employés qualification A | `=SOMME.SI(plage_Qualification; "A"; plage_Salaire)` |

## Application 28 — Relevé de notes, collège LA VICTOIRE

Moyenne pondérée : Devoir (poids 1) + Composition (poids 2) pour toutes les classes, sauf la
3ème où tout est de poids 1. Appréciation lue dans une grille par tranche de note.

| Cellule | Formule |
|---|---|
| Moyenne générale | `=SI(Classe="3ème"; MOYENNE(NoteDevoir;NoteCompo); (NoteDevoir*1+NoteCompo*2)/3)` |
| Rang | `=RANG(MoyenneGénérale; plage_Moyennes; 0)` |
| Appréciation | `=RECHERCHEV(MoyenneGénérale; BAREME!$A$3:$C$9; 3; VRAI)` *(recherche approchée sur la borne inférieure de la grille)* |

## Application 29 — Point financier TAKPAMANCHÈ (prime par service × grade)

**Feuille GRILLE** : prime à double entrée Service (Informatique/Comptabilité/Secrétariat) ×
Grade (1=Chef, 2=Assistant, 3=Employé). Salaire de base fixe : 250 000 F.

| Cellule | Formule |
|---|---|
| Prime | `=INDEX(Grille!$C$4:$E$6; EQUIV(NomService; Grille!$B$4:$B$6; 0); Grade)` |
| Retenue | `=SI(Sexe="M"; 10000; SI(NbEnfants>4; 3%*$H$2; SI(NbEnfants>=2; 5%*$H$2; 10000)))` *(H2 = salaire de base)* |
| Salaire net | `=SalaireDeBase+Prime-Retenue` |
| Agents bénéficiant de plus de 40 000 F de prime | `=NB.SI(plage_Prime; ">40000")` |
| Agents à la comptabilité de grade 3 | `=NB.SI.ENS(plage_Service; "Comptabilité"; plage_Grade; 3)` |
| Total salaires (service Comptabilité, prime > 40 000) | `=SOMME.SI.ENS(plage_SalaireNet; plage_Service; "Comptabilité"; plage_Prime; ">40000")` |

*Vérification : Aline DAH (F, 6 enfants, salaire base 250 000) → retenue = 3 % × 250 000 = 7 500 ;
Pascaline BIO (F, 3 enfants) → retenue = 5 % × 250 000 = 12 500 — les deux correspondent au
classeur.*

## Application 30 — Commission d'un vendeur automobile YAKUS

Trois barèmes en cascade : commission selon la **catégorie** du vendeur, remise selon le **prix
HT** du véhicule, abattement selon le croisement **catégorie × taux de remise**.

| Cellule | Formule |
|---|---|
| Taux de remise | `=RECHERCHEV(PrixHT; BASE!$A$4:$C$7; 3; VRAI)` *(barème par tranche de prix)* |
| Remise | `=PrixHT*TauxRemise` |
| Prix net HT | `=PrixHT-Remise` |
| Taux de commission | `=RECHERCHEV(Catégorie; BASE!$E$4:$F$7; 2; FAUX)` *(barème par catégorie de vendeur)* |
| Commission avant abattement | `=PrixNetHT*TauxCommission` |
| Taux d'abattement | Recherche croisée dans la table `ABAT` (catégorie du vendeur × taux de remise appliqué) |
| Abattement | `=CommissionAvantAbattement*TauxAbattement` |
| Commission du vendeur | `=CommissionAvantAbattement-Abattement` |

*Vérification (vendeur V09, catégorie C, véhicule 6 000 000 F) : taux de remise 5 % → remise
300 000, prix net HT 5 700 000 ; taux de commission catégorie C = 4,8 % → commission avant
abattement 273 600 ; taux d'abattement 3 % → abattement 8 208 ; commission finale = 273 600 −
8 208 = **265 392** — correspond exactement au classeur source.*

**Point de vigilance** : la table `ABAT` (barème d'abattement croisant catégorie et taux de
remise) est partiellement illisible sur le scan source (texte en diagonale, plusieurs valeurs
ambiguës) — seul le résultat final pour le vendeur V09 a pu être vérifié avec certitude.
