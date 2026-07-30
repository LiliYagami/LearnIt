# Corrigé — Architecture, Excel, Réseaux (Tronc Commun)

## Dossier 1 : Architecture et Technologie des Ordinateurs
| # | Réponse | Justification |
|---|---|---|
| 1 | e — de 2 unités de traitement | Le tableau précise « 2 cœurs » : un processeur multicœur regroupe plusieurs **unités de traitement** physiques dans une seule puce (ce n'est pas 2 processeurs séparés). |
| 2 | c | La mémoire cache est une mémoire très rapide, proche du processeur, qui **accélère le traitement** en stockant les données/instructions les plus fréquemment utilisées. |
| 3 | c — Serial Advanced Technology Attachment | Acronyme officiel de l'interface de stockage SATA. |
| 4 | b | FreeDOS est un système d'exploitation **libre** (open-source) conçu pour être **compatible** avec les logiciels/commandes du MS-DOS. |
| 5 | a et d — chipset North(bridge) et chipset South(bridge) | Le chipset d'une carte mère se compose historiquement de deux ponts : le **Northbridge** (communication CPU ↔ RAM/carte graphique, composants rapides) et le **Southbridge** (communication avec les périphériques plus lents : disques, USB, etc.). *(Les options c, e, f étaient trop dégradées dans le scan source pour être retranscrites avec certitude.)* |

## Dossier 2 : Tableur Excel
| # | Réponse | Justification |
|---|---|---|
| 1 | d — `C4:C16 ; G4:G16` | Seules la **Désignation** (déduite du CODE par recherche) et la **Qté restante** (calculée) sont des formules ; `Dates`, `CODE`, `Qté initiale`, `Entrées` et `Sorties` sont des données saisies manuellement. |
| 2 | d — `=RECHERCHEV(stock!B4;materiel!B$5:C$9;2)` | `RECHERCHEV` (recherche **verticale**) est adapté car les codes matériel sont rangés en colonne dans la feuille `materiel` ; la valeur cherchée est le code en `B4` (feuille `stock`), et la table de recherche se trouve dans **l'autre feuille**, `materiel` (pas `stock`, ce qui élimine l'option a) — d'où les références absolues `B$5:C$9` pour que la table reste fixe lors d'une recopie vers le bas. |
| 3 | ⚠️ voir remarque | La formule logiquement correcte est **`=D4+E4-F4`** (Qté restante = Qté initiale + Entrées − Sorties). Les options proposées dans le document source font toutes référence à `B4` (la colonne CODE) au lieu de `D4` (Qté initiale) — il s'agit très probablement d'une confusion de lecture optique entre les lettres **D** et **B** dans le scan d'origine, `B` et `D` étant visuellement proches en écriture manuscrite/dégradée. Retenez le principe : Qté restante = Qté initiale + Entrées − Sorties, avec des références **relatives** (pas de `$`) puisque chaque ligne calcule sa propre valeur. |
| 4 | b | `C4:C16` est une recopie **verticale** (même colonne, lignes différentes) : Excel adapte automatiquement les références relatives ligne par ligne en recopiant la formule de `C4` vers le bas. |

## Dossier 3 : Réseaux informatiques
| # | Réponse | Justification |
|---|---|---|
| 1 | a — un FAI | Sans **abonnement auprès d'un Fournisseur d'Accès Internet**, aucun équipement (routeur, modem...) ne permet à lui seul de rejoindre Internet ; le FAI est le prérequis fondamental (le modem/routeur restent nécessaires physiquement, mais dépendent de cet accès fourni par le FAI). |
| 2 | c — l'adresse de bouclage | `127.0.0.1` est l'adresse de **loopback** standard : elle désigne la machine elle-même, quel que soit son adresse IP réelle sur le réseau. |
| 3 | d — `ipconfig` | Sous Windows, `ipconfig` (sans option) affiche déjà l'adresse IP courante de la machine ; `ipconfig /all` (option f) donne des informations supplémentaires (MAC, DNS, bail DHCP...) mais n'est pas indispensable pour la simple vérification de l'IP. |
| 4 | d — au serveur DHCP | *Dynamic Host Configuration Protocol* : attribue automatiquement une adresse IP (et les paramètres réseau associés) aux machines du réseau. |
| 5 | c | Le **DNS** (*Domain Name System*) traduit les noms de domaine/URL, faciles à retenir pour l'humain, en adresses IP utilisées par les machines pour communiquer. |
