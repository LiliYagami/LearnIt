# Corrigé — Spécimen Tronc Commun (Architecture, Bureautique, Réseaux)

## Dossier 1 : Architecture des ordinateurs

| Éléments | Composant (C) / Périphérique (P) | Caractéristique | Unité de mesure |
|---|---|---|---|
| Microprocesseur | C | Fréquence | GHz |
| RAM | C | Capacité | Go |
| Disque Dur | C | Capacité | To |
| MODEM | P | Débit | Mbits/s |
| Moniteur | P | Résolution | pixel |

**Point clé** : les 14 termes fournis ne sont pas tous des « éléments » à lister en ligne — cinq
d'entre eux sont des **matériels** (Microprocesseur, RAM, Disque Dur, MODEM, Moniteur), les
neuf autres sont les **caractéristiques et unités de mesure** qui leur sont associées. Le
Microprocesseur et la RAM sont des **composants** internes de l'unité centrale ; le MODEM et le
Moniteur sont des **périphériques** (respectivement de communication et de sortie) ; le Disque
Dur peut être interne (composant) ou externe (périphérique) selon le contexte — il est classé
ici comme composant de stockage interne.

## Dossier 2 : Bureautique

### 1. Dictionnaire des variables (feuille `RECAPITULATIF`)

**Données (saisies manuellement) :**

| Variable | Désignation | Type / Format |
|---|---|---|
| Année | Année du relevé | Numérique (ex. 2017) |
| Mois | Mois du relevé | Texte (ex. Mars) |
| Jour | Jour du mois où le temps a été passé | Numérique (1–31) |
| Matricule | Code du salarié (clé de référence vers la feuille `Salaries`) | Alphanumérique (ex. S01) |
| Chantier | Code du chantier concerné | Alphanumérique (ex. C465) |
| Temps passé (heures) | Nombre d'heures effectuées par le salarié sur le chantier, ce jour-là | Numérique |

**Résultats (calculés) :**

| Variable | Désignation | Principe de calcul |
|---|---|---|
| Prénom & Nom | Identité complète du salarié | Recherche du Matricule dans la feuille `Salaries` |
| Montant (ligne journalière) | Rémunération correspondant au temps passé ce jour | `Temps passé × Taux horaire`, le taux dépendant de la Qualification **et** du Niveau du salarié (double recherche croisée `Salaries` → `Grille`) |
| Total des heures (par salarié) | Somme du temps passé par le salarié sur tout le mois, tous chantiers confondus | Somme conditionnelle sur le Matricule |
| Heures sup. 25 % | Heures supplémentaires payées à +25 % (les 20 premières heures au-delà de 140h) | `SI(Total > 140; MIN(Total − 140; 20); 0)` |
| Heures sup. 50 % | Heures supplémentaires payées à +50 % (au-delà de 160h) | `SI(Total > 160; Total − 160; 0)` |
| Coût (récapitulatif) | Coût total du salarié sur un chantier donné | Somme conditionnelle sur Matricule **et** Chantier |
| Totaux | Somme de chaque colonne numérique | Somme de la plage de données |

### 2. Dictionnaire des formules

*Bloc « Relevé des heures » (lignes 6 à 129) :*
```
C6  (Prénom & Nom) =
    =RECHERCHEV(B6;Salaries!$A$3:$C$24;2;0) & " " & RECHERCHEV(B6;Salaries!$A$3:$C$24;3;0)

F6  (Montant) =
    =E6 * RECHERCHEV(
             RECHERCHEV(B6;Salaries!$A$3:$E$24;4;0) ;
             Grille!$A$4:$D$9 ;
             RECHERCHEV(B6;Salaries!$A$3:$E$24;5;0) + 2 ;
             0)

E130 (Total heures)  = SOMME(E6:E129)
F130 (Total montant) = SOMME(F6:F129)
```
**Point clé (formule de F6)** : le taux horaire dépend de **deux clés croisées** (Qualification
et Niveau du salarié), qui ne sont pas connues directement dans la feuille `RECAPITULATIF`. Il
faut donc deux `RECHERCHEV` imbriqués sur la feuille `Salaries` (pour retrouver la Qualification
en colonne 4 et le Niveau en colonne 5 du salarié), puis un troisième `RECHERCHEV` sur la
feuille `Grille`, où le numéro de colonne à extraire (`Niveau + 2`) sélectionne dynamiquement la
colonne « Niveau 1 » (3ᵉ colonne de la table) ou « Niveau 2 » (4ᵉ colonne).

*Bloc « Récapitulatif » par salarié (lignes 134 à 136) :*
```
B134 (Total des heures) =
    =SOMME.SI('Relevé'!$B$6:$B$129 ; A134 ; 'Relevé'!$E$6:$E$129)

C134 (Heures sup. 25%) =
    =SI(B134>140 ; MIN(B134-140;20) ; 0)

D134 (Heures sup. 50%) =
    =SI(B134>160 ; B134-160 ; 0)

F134 (Coût) =
    =SOMME.SI.ENS('Relevé'!$F$6:$F$129 ;
                  'Relevé'!$B$6:$B$129 ; A134 ;
                  'Relevé'!$D$6:$D$129 ; E134)

B150/C150/D150/F150 (Totaux) = SOMME(colonne correspondante des lignes 134:136)
```
*(La colonne `Chantier` du bloc Récapitulatif — ex. `E134` — reste une donnée saisie : elle
précise **quel** chantier est concerné par la ligne de coût affichée, un même salarié pouvant
avoir travaillé sur plusieurs chantiers dans le mois.)*

## Dossier 3 : Réseaux informatiques

1. Adresse du réseau de l'entreprise (masque `/24` d'origine) : le 4ᵉ octet est mis à 0 ⟹
   **`212.122.148.0`**.
2. Pour 20 machines par sous-réseau, il faut `2ⁿ − 2 ≥ 20` ⟹ `n = 5` bits d'hôtes
   (`2⁵−2 = 30 ≥ 20`, alors que `2⁴−2 = 14 < 20` est insuffisant). On emprunte donc
   `8 − 5 = 3` bits au réseau ⟹ masque `/27` = **`255.255.255.224`**.
3. Blocs `/27` de 32 adresses : `.0–31`, `.32–63`, `.64–95`... L'adresse `.50` appartient au
   bloc `.32–63` ⟹ sous-réseau **`212.122.148.32 / 27`**.
4. Numéro de la machine dans ce sous-réseau = adresse − adresse réseau = `50 − 32` =
   **18** (18ᵉ hôte du sous-réseau, la plage utilisable étant `.33` à `.62`).
