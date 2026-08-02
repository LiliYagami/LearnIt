# Architecture des ordinateurs (CE 2101)

> Matière officielle de tronc commun de la filière SIL (Systèmes Informatiques et Logiciels),
> épreuve de 3h. Source : programme MESRS/DGES/DEPES, sous-commission SIL.

## 1. Architecture de Von Neumann

La quasi-totalité des ordinateurs actuels suivent le modèle de **Von Neumann** : programmes et
données partagent la **même mémoire** (par opposition au modèle Harvard, qui les sépare). Trois
blocs communiquent via un jeu de bus :

- **Mémoire** : stocke à la fois les programmes et les données, via un registre d'adresse et un
  registre de données.
- **Unité centrale (CPU)** : contient l'**unité arithmétique et logique** (ALU, qui calcule sur
  deux opérandes) et des **registres** (mémoire temporaire ultra-rapide).
- **Unité de contrôle** : pilote la séquence via le **compteur ordinal** (adresse de la
  prochaine instruction) et le **registre d'instruction** (instruction en cours de traitement).
- **Bus** : bus de données/adresses (transport de l'information) et bus de contrôle (signaux de
  synchronisation) relient ces blocs entre eux et aux périphériques d'entrée/sortie.

Le fonctionnement de l'unité de contrôle suit la séquence **FETCH → DECODE → EXECUTE →
WRITEBACK** : aller chercher l'instruction en mémoire, l'interpréter, l'exécuter, puis écrire le
résultat.

> 📎 Schéma de référence : `CoursEcole/COMPUTERS ARCHITECTURE/COURS PDF/VAN NEURMAN.jpg`
> (mémoire / CPU / unité de contrôle / bus — à ouvrir directement depuis le disque, l'app ne
> rend pas les images).

**Couches d'abstraction** d'un système, du matériel au logiciel :

1. **Matériel** — circuits, transistors.
2. **Firmware** — logiciel embarqué en ROM/EPROM/EEPROM, non modifiable par un programme
   applicatif classique.
3. **Assembleur** — traduit le code assembleur (mnémoniques) en code machine (opcodes).
4. **Noyau (kernel)** — gère mémoire, processeur et périphériques, expose ces ressources aux
   applications.
5. **Système d'exploitation** — construit sur le noyau, gère fichiers, réseau, interface.
6. **Logiciels d'application** — utilisent les capacités du système pour une tâche utilisateur.

## 2. Jeu d'instructions

Une instruction machine est une suite de **0 et de 1** : chaque motif binaire encode une
opération précise, reconnue par le câblage du CPU (aucune "compréhension", juste des
interrupteurs électroniques mis dans un état donné).

Exemple de jeu d'instructions simplifié (registres `R0`-`R3`, mémoire `M[...]`) :

| Catégorie | Instruction | Exemple | Effet |
|---|---|---|---|
| Transfert | `LOAD` | `LOAD R2 13` | `R2 = M[13]` |
| Transfert | `STORE` | `STORE 8 R3` | `M[8] = R3` |
| Transfert | `MOVE` | `MOVE R2 R0` | `R2 = R0` |
| Arithmétique/logique | `ADD` | `ADD R3 R2 R1` | `R3 = R2 + R1` |
| Arithmétique/logique | `AND` / `OR` | `AND R0 R3 R1` | `R0 = R3 & R1` |
| Branchement | `BRANCH` | `BRANCH 10` | `PC = 10` |
| Branchement | `BZERO` / `BNEG` | `BZERO 2` | `PC = 2` si le résultat ALU est nul/négatif |
| Autre | `NOP` / `HALT` | — | ne rien faire / arrêter le processeur |

**Pipeline** : technique qui découpe l'exécution d'une instruction en plusieurs étapes (fetch,
decode, execute…) traitées par des étages distincts du processeur, de sorte que **plusieurs
instructions progressent simultanément**, chacune à une étape différente — augmente le débit
d'instructions sans augmenter la fréquence d'horloge.

**RISC vs CISC** :
- **RISC** (*Reduced Instruction Set Computer*) : jeu d'instructions restreint et régulier — les
  opérations ALU travaillent uniquement sur des registres, les accès mémoire sont isolés dans des
  instructions dédiées. Sélection d'instruction simple, correspondance directe avec les types de
  données d'un langage haut niveau.
- **CISC** (*Complex Instruction Set Computer*, ex. x86) : instructions plus riches, souvent
  capables d'opérer directement sur une combinaison mémoire+registre. La sélection
  d'instructions est plus complexe (plusieurs façons d'encoder la même opération selon où sont
  les valeurs), mais chaque instruction fait davantage de travail.

## 3. Stockage, cache et fiabilité

- **Mémoire cache** : mémoire ultra-rapide (SRAM), placée près ou dans le processeur, qui réduit
  le temps d'attente d'accès à la RAM en gardant les données les plus demandées à portée de
  main. Hiérarchie **L1** (la plus proche du CPU, la plus rapide, la plus petite) puis **L2**
  (plus grande, un peu plus lente).
- **Hiérarchie de vitesse** (du plus rapide au plus lent) : **SRAM** (cache) > **DRAM** (RAM
  principale) > **SSD/Flash** > disque dur mécanique (HDD). La SRAM est la plus rapide mais la
  plus coûteuse par octet — d'où sa réservation aux petites quantités de cache.
- **RAID** (*Redundant Array of Independent Disks*) : technologie qui répartit/duplique les
  données sur plusieurs disques pour qu'un serveur reste **tolérant aux pannes** en cas de
  défaillance d'un disque.
- **SSD** : classé dans les mémoires **flash** (NAND), non volatile — à distinguer de la RAM,
  volatile.
- **Mémoire swap** : espace réservé sur le disque, utilisé comme extension de la RAM quand
  celle-ci est saturée (mémoire secondaire d'une instance du système d'exploitation).
- **Hot-Plug** : possibilité de brancher/débrancher un disque **pendant que la machine reste
  allumée**, sans l'éteindre.
- **Bus de stockage** : **IDE/PATA** (ancienne norme, parallèle) et **SATA** (norme actuelle,
  série) — c'est sur l'un de ces bus que se branchent lecteurs/graveurs CD-DVD et disques.
- **MMU** (*Memory Management Unit*) : circuit qui gère la **mémoire virtuelle**, traduit les
  adresses utilisées par les programmes en adresses physiques réelles.
- **Overclocking** : augmenter la fréquence d'horloge au-delà de sa valeur nominale pour gagner
  en performance (au prix d'une chauffe accrue).
- **Multi-cœur** : plusieurs unités de traitement sur un même processeur, pour exécuter des
  tâches en parallèle plutôt que strictement en séquence.

> ⚠️ **Piège classique d'énoncé** : la mémoire cache n'est **pas** "une partie de la RAM" ni
> "une mémoire cachée contenant des données confidentielles" — c'est une mémoire **distincte**,
> plus rapide, qui accélère l'accès du processeur aux données.

## 4. Numération et capacité mémoire

**Systèmes de numération** : l'ordinateur travaille en base 2 (binaire), mais l'épreuve teste
parfois le principe général de numération en base `b` : après le chiffre `b − 1`, on repart à
`0` en incrémentant la position suivante. Ex. en **base 5** (chiffres `0` à `4`), le nombre qui
suit `4` est `10` (et non `5`, qui n'existe pas en base 5) — exactement comme `9` est suivi de
`10` en base 10, ou `1` de `10` en base 2.

**Conversion binaire → décimal** : somme des puissances de 2 des bits à `1`. Ex. `1011₂` =
`8 + 0 + 2 + 1 = 11₁₀`.

**Capacité d'une mémoire** : déterminée par ses lignes d'adresse et de données.
- Nombre de cases mémoire adressables = `2^(nombre de fils d'adresse)`.
- Taille d'une case = nombre de fils de données (en bits).
- Capacité totale (en octets) = `2^(fils d'adresse) × fils de données / 8`.
- Exemple : 8 fils d'adresse, 16 fils de données → `2⁸ = 256` cases de 16 bits (2 octets) =
  `256 × 2 = 512 octets`.

**Unités de capacité (base 2, à ne pas confondre avec les unités décimales du marketing)** :
- `1 Ko = 2¹⁰ = 1 024 octets`
- `1 Mo = 2²⁰ = 1 048 576 octets`
- `1 Go = 2³⁰ = 1 073 741 824 octets`

## 5. Composants internes vs périphériques

L'architecture d'un micro-ordinateur repose sur une séparation fonctionnelle claire entre deux
familles d'éléments matériels.

- **Composants internes (C)** : organes situés sur la carte mère, assurant le traitement de
  l'information et le stockage à très haute vitesse.
  - Exemples : microprocesseur (CPU), mémoire vive (RAM).
- **Périphériques (P)** : dispositifs raccordés à l'unité centrale, permettant les échanges de
  données avec l'extérieur (entrée, sortie, communication).
  - Exemples : moniteur (affichage), disque dur (stockage de masse), modem (transmission réseau).

## 6. Métrologie : caractéristiques et unités de mesure

Chaque élément matériel se caractérise par une grandeur physique précise, mesurée dans une unité
standardisée. C'est ce lien **élément → caractéristique → unité** qui est systématiquement
demandé à l'épreuve.

| Élément | Type | Caractéristique mesurée | Unité | Rôle |
|---|---|---|---|---|
| Microprocesseur (CPU) | Composant | Fréquence d'horloge | GHz (gigahertz) | Nombre de cycles d'instructions exécutés par seconde |
| Mémoire vive (RAM) | Composant | Capacité de stockage temporaire | Go (gigaoctets) | Taille des données et programmes actifs, chargés pour un accès rapide par le CPU |
| Disque dur (HDD/SSD) | Périphérique | Capacité de stockage permanent | Go ou To (téraoctets) | Volume de données conservées hors tension |
| Modem | Périphérique | Débit de transmission | Mbits/s (mégabits par seconde) | Vitesse de modulation/démodulation des signaux sur la ligne |
| Moniteur / écran | Périphérique | Résolution d'affichage | Pixel (px) | Nombre de points lumineux élémentaires composant l'image (ex. 1920×1080) |

## 7. Ce que l'épreuve attend

Deux formats reviennent systématiquement au Dossier 1 (Architecture) du tronc commun :
- un **tableau à remplir**, à partir d'une liste de termes en vrac, avec 4 colonnes : **Élément**,
  **Composant (C) / Périphérique (P)**, **Caractéristique**, **Unité de mesure** — voir
  `exercices/exo1.md`.
- un **QCM de définitions/associations** (concept ↔ définition, sigle ↔ signification) portant
  sur le vocabulaire matériel (CPU, RAM, ROM, DMA, bus, registre, antémémoire…) — voir
  `exercices/exo2.md`.

## Ressources
- Rapport officiel de la sous-commission SIL : `Epreuve/PDFs/Rapports/document_31.pdf`
- Synthèse complète du programme : `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` (module 1)
- `Epreuve/G8/Epreuve_SIL_Tronc_Commun_2022.pdf` + `correction_epreuve_sil_2022.pdf` — QCM
  Dossier 1 avec corrigé officiel détaillé et expliqué : source principale de la section 3.
- `Epreuve/G23/REVISIONS_ATO_SIL3_2023.pdf` — Partie 1 (association concepts/définitions,
  QCM matériel/démarrage) : source de `exercices/exo2.md`.
- `Epreuve/G24/Epreuve_G24_Systeme_Informatique_Retranscription.pdf` — QCM cache L1/L2, MMU,
  overclocking, multi-cœur : complète la section 3. ⚠️ Retranscription à la qualité inégale
  (titre corrompu par l'OCR, numérotation de questions par endroits incohérente) — contenu
  technique vérifié avant reprise, mais rester prudent en cas de citation directe future.
- `Epreuve/G10/Epreuve_Informatique_QCM.pdf` (pipeline, SRAM/DRAM) et
  `Epreuve/G22/Epreuve_Examen_National_Licence_SIL.pdf` (capacité mémoire, numération base 5,
  Ko/Go exacts) — QCM généralistes sans corrigé officiel : source de la section 4 et des ajouts
  pipeline/hiérarchie de vitesse en sections 2-3, réponses construites et vérifiées.
