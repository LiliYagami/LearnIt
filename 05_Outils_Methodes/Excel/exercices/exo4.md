# Exercices — Récapitulatifs, assurance, livraisons, paie (Applications 20-24)

*Source : `Epreuve/PDFs/ADITIONALPDFs/exo complet excel.pdf` (manuel « Tableur Excel — Applications »,
éditeur SoftDom).*

## Application 20 — Récapitulatif des opérations TRANSFINANCE (envois/réceptions)

**Feuille RECAPITULATIF** : liste des opérations du mois (Date, N° Caissier, Nom, Sexe, Nature
[E=Envoi / R=Réception], Montant), puis un tableau de synthèse par caissier.

| Cellule | Formule |
|---|---|
| Nombre d'opérations (par caissier) | `=NB.SI(plage_NCaissier; A21)` |
| Total encaissé | `=SOMME.SI(plage_NCaissier; A21; plage_Montant)` |
| Envoi — Nombre | `=NB.SI.ENS(plage_NCaissier; A21; plage_Nature; "E")` |
| Envoi — Total | `=SOMME.SI.ENS(plage_Montant; plage_NCaissier; A21; plage_Nature; "E")` |
| Réception — Nombre | `=NB.SI.ENS(plage_NCaissier; A21; plage_Nature; "R")` |
| Réception — Total | `=SOMME.SI.ENS(plage_Montant; plage_NCaissier; A21; plage_Nature; "R")` |

**Point de vigilance signalé plutôt que masqué** : la dernière ligne du classeur source
(« Nombre de caissières bénéficiant de montant en dessous de 5 000 000 : 2 ») ne se recoupe pas
avec les totaux encaissés visibles sur le scan (tous ≥ 8 000 000 pour les 3 caissiers actifs du
mois) — la formule générale est `=NB.SI.ENS(plage_Sexe; "F"; plage_TotalEncaissé; "<5000000")`,
mais la valeur numérique attendue (2) n'a pas pu être vérifiée avec les données lisibles sur ce
scan.

## Application 21 — Prime d'assurance automobile PREVOYANCE-LTD

**Feuille BASE** : deux barèmes de prime de base (Puissance × Zone), un pour les véhicules
« Particulier » (puissances exactes 4/7/9/11), un pour les « Utilitaire » (puissance ≤ 15 ou
> 15). **Feuille ASSURES** : liste des véhicules (Type P/U, Zone, Puissance, Accident(s)).

| Cellule | Formule |
|---|---|
| Base (prime de base) | `=SI(Type="P"; INDEX(BASE!$C$5:$E$8; EQUIV(Puissance; BASE!$B$5:$B$8; 0); Zone); INDEX(BASE!$G$5:$I$6; SI(Puissance<=15;1;2); Zone))` |
| Bonus/Malus | `=SI(Accidents=0; -20%; SI(Accidents=1; 10%; 30%)) * 90% * Base` |
| NAP (Nouvelle Assiette de Prime) | `=Base+Bonus/Malus` |
| Nombre d'assurés bénéficiant du bonus | `=NB.SI(plage_Accidents; 0)` |
| Véhicules de promenade sans accident | `=NB.SI.ENS(plage_Type; "P"; plage_Accidents; 0)` |

*Vérification : Aliou ADJOBI (0 accident, base 50 000) → Bonus/Malus = −20 % × 90 % × 50 000 =
−9 000, NAP = 41 000 — correspond exactement au classeur. Un **bonus** (0 accident) **réduit**
la prime (signe négatif) ; un **malus** (≥ 1 accident) l'**augmente** (signe positif).*

## Application 22 — Point de livraison fournisseur UNIVERMAG

Remise accordée seulement au-delà d'un plafond de quantité (propre à chaque fournisseur), au taux
de remise du fournisseur.

| Cellule | Formule |
|---|---|
| Remise | `=SI(QtéLivrée>$Plafond; QtéLivrée*Prix*$TauxRemise; 0)` |
| Montant | `=QtéLivrée*Prix-Remise` |
| Total livraison des produits bénéficiant de remise | `=SOMME.SI(plage_Remise; ">0"; plage_Montant)` |
| Produits qté > 25 sans remise | `=NB.SI.ENS(plage_Qté; ">25"; plage_Remise; 0)` |
| Total montants entre 100 000 et 250 000 F | `=SOMME.SI.ENS(plage_Montant; plage_Montant; ">=100000"; plage_Montant; "<=250000")` |

*Vérification : Carolight, qté 120 > plafond 100, prix 750, taux 10 % → remise = 120×750×10 % =
9 000, montant = 90 000 − 9 000 = 81 000 — correspond au classeur.*

## Application 23 — Paie des enseignants, collège LA RÉUSSITE

**Feuille Base** : taux horaire des vacataires par cycle (1 200 F cycle 1, 1 500 F cycle 2) ;
salaire fixe des permanents (50 000 F, quel que soit le cycle) ; salaire fixe des enseignants du
primaire (43 000 F, quel que soit le statut).

| Cellule | Formule |
|---|---|
| Salaire | `=SI(Niveau="Primaire"; 43000; SI(Statut="Permanent"; 50000; Heures*RECHERCHEH(Cycle; Base!$B$2:$C$4; 3; FAUX)))` |
| Nombre d'enseignants du secondaire | `=NB.SI(Enseignant!$D$3:$D$12; "Secondaire")` |
| Total des salaires des enseignants du primaire | `=SOMME.SI(Enseignant!$D$3:$D$12; "Primaire"; Releve!$F$4:$F$13)` |

*Vérification : HANOU Fredy, vacataire, cycle 1, 10h → 10 × 1 200 = 12 000 F — correspond au
classeur. TOURE Yaya, permanent, cycle 2 → 50 000 F fixe, indépendant des heures.*

## Application 24 — Paie des enseignants avec bonification CAPES

Règles : les **permanents** titulaires du CAPES touchent +10 000 F sur leur salaire fixe ; les
**vacataires** titulaires du CAPES intervenant en Maths ou SPCT au second cycle touchent un taux
horaire majoré du tiers (soit ×4/3).

| Cellule | Formule |
|---|---|
| Salaire de base | `=SI(Statut="Permanent"; 50000; Heures*RECHERCHEH(Cycle; Base!$B$3:$C$4; 2; FAUX))` |
| Bonus CAPES (permanents) | `=SI(ET(Diplôme="CAPES"; Statut="Permanent"); 10000; 0)` |
| Majoration vacataire CAPES Maths/SPCT cycle 2 | `=SI(ET(Statut="Vacataire"; Diplôme="CAPES"; OU(Matière="Maths"; Matière="SPCT"); Cycle=2); Heures*RECHERCHEH(2; Base!$B$3:$C$4; 2; FAUX)/3; 0)` |
| Salaire | `=SalaireDeBase+BonusCAPES+MajorationVacataireSpécial` |

*Point de vigilance signalé* : la feuille `PAYE` du classeur source utilise des matricules
préfixés `E` (E01…E13) alors que la feuille `ENSEIGNANT` utilise des matricules préfixés `M`
(M01…M13) pour la même liste de 13 enseignants — incohérence de préfixe du document source,
transcrite telle quelle ; les deux séries de codes doivent être considérées comme équivalentes
terme à terme pour que les `RECHERCHEV` fonctionnent.
