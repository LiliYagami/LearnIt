# SIL — Tronc Commun 2018

*Source : `Epreuve/G1/SIL - Tronc commun 2018.pdf` — Durée : 3 heures.*

## Dossier 1 : Architecture des ordinateurs

1. Étant donné un microprocesseur à 16 broches d'adresses et 32 broches de données, déterminer
   la capacité maximale de la mémoire centrale adressable par ce microprocesseur, en Mo.

2. Le fichier ÉTUDIANT a une taille théorique de 70 Ko. Chaque enregistrement d'étudiant fait
   70 octets. Le fichier est stocké sur un disque dur à huit plateaux ayant 256 pistes par face.
   *(NB : la capacité d'une piste, donnée dans l'énoncé original, est illisible sur le document
   source — voir la remarque dans le corrigé.)*
   a. Calculer le nombre d'enregistrements (Ne) contenus dans le fichier.
   b. Calculer la capacité (Cd) d'un disque (plateau) en Ko.
   c. Calculer la capacité totale du disque dur (Ct) en Mo.
   d. Déterminer le nombre de secteurs utilisés pour stocker tout le fichier sur le disque,
      sachant qu'une piste contient 64 secteurs et qu'un article ne peut se partager entre deux
      secteurs.
   e. Calculer la capacité réelle occupée par le fichier sur le disque dur.
   f. Calculer le taux de perte provoqué par l'occupation du fichier sur le disque dur.

## Dossier 2 : Environnement logiciel (Excel)

La société ATC BÉNIN (Cotonou), spécialisée dans la fabrication de meubles, gère la
rémunération de ses ouvriers sous Excel. La rémunération mensuelle dépend des quantités de
produits montés, du tarif unitaire de montage, et d'une commission par type de produit (Bois,
Aluminium, Fer). Une **prime d'ancienneté (PA)** est en outre versée à tout ouvrier ayant au
moins 2 ans d'ancienneté, calculée par tranches sur le total de production :
- 1,5 % sur la tranche < 100 000 F
- 2 % sur la tranche entre 100 000 F et 200 000 F
- 3 % sur la tranche au-delà de 200 000 F

**Travail à faire :** présentez le dictionnaire des formules de la feuille *Rémunération*.

### Annexe — Feuille Produit

| Code | Libellé | Tarif Unitaire | Type Produit |
|---|---|---|---|
| P1 | sommier | 500 | Bois |
| P2 | guéridon | 2 000 | Aluminium |
| P3 | table | 5 000 | Bois |
| P4 | chaise | 1 000 | Aluminium |
| P6 | balançoire | 20 000 | Fer |

Taux de commission par type : **Bois 1 %**, **Aluminium 2 %**, **Fer 1,5 %**. Taux de
majoration : 5 %.

### Annexe — Feuille Rémunération (extrait, ouvrier n°25, mars)

| Date | Code | Libellé | Qté | Type | Montant |
|---|---|---|---|---|---|
| 12/03 | P3 | table | 6 | Bois | 30 000 |
| 14/03 | P1 | sommier | 5 | Bois | 2 500 |
| 15/03 | P4 | chaise | 5 | Aluminium | 5 000 |
| 16/03 | P6 | balançoire | 3 | Fer | 30 000 |

Récapitulatif : Bois 32 500 (3 lignes), Fer 30 000, Aluminium 5 000 — Total 67 500. Brut 67 500 ;
Commission 875 ; Prime 1 012,5 ; **Net 69 387,50**.

## Dossier 3 : Réseaux informatiques

La société ATC BÉNIN veut séparer son réseau administratif des serveurs accessibles au public.
Adresse IP du poste standard : `198.160.150.50/24`.

**Travail à faire :**
1. Quelle est l'adresse du réseau de l'entreprise ?
2. Quel masque utiliser si chaque sous-réseau doit contenir au maximum 32 machines ?
3. Quelle est l'adresse du sous-réseau de la machine du standard ?
4. Quel est le numéro de la machine du standard dans son sous-réseau ?
