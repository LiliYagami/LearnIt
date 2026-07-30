# Corrigé officiel — SIL Tronc Commun 2022

*Correction détaillée fournie avec le sujet (`Epreuve/G8/correction_epreuve_sil_2022.pdf`).*

## Dossier 1 : Architecture

| # | Réponse | Explication |
|---|---|---|
| 1 | d | La mémoire cache (SRAM, près du processeur) réduit les temps d'attente d'accès à la RAM. |
| 2 | a | Windows Server permet à plusieurs utilisateurs d'exécuter simultanément des sessions/applications. |
| 3 | d | Le RAID maintient la disponibilité des données malgré une défaillance disque. |
| 4 | d | 1 pouce = 2,54 cm ⟹ 2,5 × 2,54 = **6,35 cm**. |
| 5 | a et d (IDE/PATA et SATA) | Bus d'interface de stockage historiques (IDE) et actuels (SATA). |
| 6 | d | Le SSD repose sur la mémoire Flash NAND (non volatile). |
| 7 | b | Le swap est un espace disque servant d'extension à la RAM saturée (mémoire virtuelle). |
| 8 | d | Le Hot-Plug permet de brancher/débrancher un disque sans éteindre le système. |
| 9 | d — x'⊕y' | x'⊕y' = x⊕y (identité XOR), qui est le **XOR**, pas le XNOR : c'est donc l'expression qui ne représente pas le XNOR. Les options a, b, c représentent bien xnor(x,y). |
| 10 | c | Un bus est un ensemble de lignes physiques parallèles transportant l'information entre composants. |

## Dossier 2 : Réseaux

| # | Réponse | Explication |
|---|---|---|
| 1 | c | `127.0.0.1` est l'adresse de bouclage (loopback / localhost). |
| 2 | d (ipconfig) | `ipconfig` affiche la configuration IP sous Windows (`ping` teste seulement l'accessibilité). |
| 3 | d | Le DHCP attribue automatiquement les adresses IP. |
| 4 | c | Le DNS traduit (résout) les noms de domaine en adresses IP. |
| 5 | a | La couche Session gère l'ouverture et la fermeture des sessions de communication. |
| 6 | c | Le routeur (couche 3) interconnecte des réseaux IP distincts. |
| 7 | b | Classe B : 1ᵉʳ octet entre 128 et 191 (ici 180). |
| 8 | b — 64 | Masque par défaut classe B = `/16`. Masque final `255.255.252.0` = `/22` ⟹ 6 bits empruntés ⟹ 2⁶ = **64 sous-réseaux**. |
| 9 | c — 180.35.143.255 | Pas de sous-réseau = 256−240 = 16 ; plage depuis `.128` : 128 à 128+16−1 = 143 ⟹ broadcast `180.35.143.255`. |
| 10 | c — 150.56.176.0 | Pas = 16 ; multiples de 16 : …160, 176, 192… ; `188` est entre 176 et 191 ⟹ réseau `150.56.176.0`. |

## Dossier 3 : Excel

### Dictionnaire des formules

**Feuille PARENT**
- Intitulé du régime (col. E) : `=RECHERCHEV(D3; FRAIS!$C$2:$D$5; 2; FAUX)`
- Montant sans remise (col. H) : `=INDEX(FRAIS!$B$4:$D$5; EQUIV(F3; FRAIS!$A$4:$A$5; 0); EQUIV(E3; FRAIS!$B$3:$D$3; 0))` — tarif déterminé par cycle (F) et régime (E) croisés dans la grille FRAIS.

**Feuille PAIE**
- Total sans remise (col. C) : `=SOMME.SI(PARENT!$A$3:$A$20; A2; PARENT!$H$3:$H$20)`
- Nombre d'enfants (col. D) : `=SOMME.SI(PARENT!$A$3:$A$20; A2; PARENT!$G$3:$G$20)`
- Remise (col. E) : `=C2 * SI(D2<2; 0; SI(D2<=3; 4%; SI(D2<=6; 6%; 10%)))`
- Total net (col. F) : `=C2 - E2`
- Recette (total net entre 750 000 et 2 000 000) :
  `=SOMME.SI.ENS(F2:F9; F2:F9; ">=750000"; F2:F9; "<=2000000")`
- Nombre de parents concernés : `=NB.SI.ENS(F2:F9; ">=750000"; F2:F9; "<=2000000")`

*Point clé : `SOMME.SI` pour cumuler par matricule (clé de regroupement dans PARENT), `SI`
imbriqués pour un barème par paliers (non cumulatifs ici, contrairement aux heures
supplémentaires : chaque parent applique **un seul** taux selon sa tranche), et `SOMME.SI.ENS` /
`NB.SI.ENS` pour un critère à deux bornes (`>=` et `<=` sur la même plage).*

### QCM Excel

| # | Réponse | Explication |
|---|---|---|
| 2 | b — Character | Les types Excel sont Nombre, Texte/Étiquette, Date/Heure ; « Character » est un type de langage de programmation, pas Excel. |
| 3 | a — Apostrophe (') | Force l'interprétation d'une saisie numérique comme texte. |
| 4 | c — Barre de formule | Zone d'édition de la valeur/formule de la cellule active. |
| 5 | a | `$` fige la référence (colonne et/ou ligne) lors des copies. |
| 6 | b — Feuille de calcul | Grille de lignes numérotées et colonnes lettrées. |
| 7 | a — $ | Symbole de référence absolue. |
| 8 | c — Sheet3!A10 | Syntaxe `NomFeuille!Cellule` pour référencer une autre feuille. |
| 9 | a — Visual Basic (VBA) | Langage d'automatisation intégré à Excel. |
| 10 | d — Document | « Document » est un terme Word ; Excel utilise « Classeur »/« Feuille ». |
| 11 | d — Aucune de ces réponses | Limité par la RAM disponible dans les versions modernes, pas par un nombre fixe. |
