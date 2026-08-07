# Exercices — Recopie de formules, crédits, primes (Applications 15-19)

*Source : `Epreuve/PDFs/ADITIONALPDFs/exo complet excel.pdf` (manuel « Tableur Excel — Applications »,
éditeur SoftDom).*

## Application 15 — Recopie de formules (références relatives/absolues/mixtes)

Trois formules à recopier de leur cellule d'origine vers une cellule cible ; il faut déterminer
la formule obtenue **après recopie** en appliquant la règle : une référence **relative** se
décale de l'écart (colonnes, lignes) entre la cellule d'origine et la cellule cible ; une
référence **absolue** (`$col$ligne`) ou la partie figée d'une référence **mixte** ne bouge jamais.

| Origine → Cible | Formule d'origine | Écart | Formule après recopie |
|---|---|---|---|
| E4 → A5 | `=SOMME.SI($M7:$M15; G7; P$7:P$15)` | −4 colonnes, +1 ligne | `=SOMME.SI($M8:$M16; C8; L$7:L$15)` |
| K12 → M9 | `=NB.SI(F6:F11; ">=125000")` | +2 colonnes, −3 lignes | `=NB.SI(H3:H8; ">=125000")` |
| B3 → G1 | `=NB.SI.ENS(D4:D9; "0"; F4:F9; $C$2)` | +5 colonnes, −2 lignes | `=NB.SI.ENS(I2:I7; "0"; K2:K7; $C$2)` |

*Méthode : pour `$M7:$M15`, la colonne `M` est figée (`$`) donc invariante ; la ligne `7`/`15` est
relative donc se décale de +1 (→ 8/16). Pour `P$7:P$15`, c'est l'inverse : la colonne `P` se
décale de −4 (→ L), les lignes `7`/`15` sont figées et invariantes.*

## Application 16 — Crédit ACCÈS FINANCE (durée en unité variable + fonds de garantie)

Crédit à taux annuel de 24 %, remboursement mensuel. La durée est saisie dans une unité variable
(1 = année, 2 = mois, 3 = trimestre). Le fonds de garantie vaut 10 % du montant emprunté, réparti
sur toute la durée du crédit.

| Cellule | Formule |
|---|---|
| Nombre de mois | `=SI(Unité=1; Durée*12; SI(Unité=2; Durée; Durée*3))` |
| Annuité (mensualité) | `=VPM($B$13/12; NombreDeMois; -MontantEmprunté)` *(taux mensuel = 24 %/12 = 2 %)* |
| Fond (garantie mensuelle) | `=(MontantEmprunté*10%)/NombreDeMois` |
| Total Échéance | `=Annuité+Fond` |
| Total perçu | `=SOMME(plage_TotalÉchéance)` |

*Vérification (C0001, 2 ans, 2 000 000 F) : nombre de mois = 24 ; Fond = 2 000 000 × 10 % / 24 =
8 333,33 — correspond à la valeur du classeur (8 333).*

## Application 17 — TRI et VAN d'un investissement

Investissement initial −700 000 F, revenus sur 4 ans (120 000 / 150 000 / 500 000 / 300 000).

| Cellule | Formule | Résultat |
|---|---|---|
| F2 (TRI) | `=TAUX.INTERNE.RENTABILITE(A2:E2)` | 16,06 % |
| G2 (VAN) | `=VAN(F2; B2:E2)+A2` | 0,00 |

*Point clé : la VAN calculée **au taux du TRI** vaut toujours 0 par définition (le TRI est
précisément le taux qui annule la VAN) — G2 vérifie ici la cohérence du calcul de F2.*

## Application 18 — Prime CHIC-BIZO (double entrée catégorie × zone)

**Feuille Taux** (table à double entrée) :

| Catégorie \ Zone | 1 | 2 | 3 |
|---|---|---|---|
| 1 | 2 % | 5 % | 8 % |
| 2 | 1 % | 3 % | 6 % |

Salaire de base fixe : 300 000 F.

| Cellule | Formule |
|---|---|
| Prime | `=INDEX(Taux!$B$4:$D$5; Catégorie; Zone)*300000` |
| Salaire | `=SalaireDeBase+Prime` |
| Nombre de représentants de la zone 2 | `=NB.SI(plage_Zone; 2)` |
| Masse salariale des représentants de catégorie 1 | `=SOMME.SI(plage_Catégorie; 1; plage_Salaire)` |
| Masse salariale déboursée | `=SOMME(plage_Salaire)` |

*Vérification : ADISSA Sali, catégorie 1, zone 1 → `INDEX` renvoie 2 %, prime = 2 % × 300 000 =
6 000 — correspond à la valeur donnée.*

## Application 19 — Prime de scolarité (caisses de sécurité sociale, NAMON)

Prime = montant de base de la zone du père × taux (classe × zone géographique).

**Feuille Base** : table à double entrée, Classe (3ème-6ème) en lignes, Situation géographique
(Centre/Nord/Sud) en colonnes, + une ligne « Montant de base » par zone.
**Feuille Agent** : Zone, Matricule, Prénom, Nom (des pères, identifiés par Matricule).
**Feuille Releve** : enfants avec leur Classe, le Matricule de leur père, la Prime à calculer.

| Cellule | Formule |
|---|---|
| Zone du père | `=INDEX(Agent!$A$3:$A$10; EQUIV(Matricule; Agent!$B$3:$B$10; 0))` *(recherche « vers la gauche », donc `INDEX`/`EQUIV` plutôt que `RECHERCHEV`)* |
| Montant de base | `=RECHERCHEH(Zone; Base!$B$3:$D$8; 6; FAUX)` *(6ᵉ ligne de la table, celle du montant de base)* |
| Taux | `=INDEX(Base!$B$4:$D$7; EQUIV(Classe; Base!$A$4:$A$7; 0); EQUIV(Zone; Base!$B$3:$D$3; 0))` |
| Prime | `=MontantDeBase*Taux` |
