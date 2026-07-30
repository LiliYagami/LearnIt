# Corrigé — Examen National de Licence SIL, Tronc Commun

## Dossier 1 : Architecture

| # | Réponse | Justification |
|---|---|---|
| 1 | a — 512 octets | Capacité = 2⁸ adresses × (16/8 octets) = 256 × 2 = 512 octets. |
| 2 | d | Un processus est un programme **en cours d'exécution** (par opposition au programme statique sur disque). |
| 3 | c | La mémoire cache accélère l'accès du processeur aux données fréquemment utilisées. |
| 4 | d | Hot-Plug = brancher/débrancher un composant sans éteindre le système. |
| 5 | d — Flash | Le SSD repose sur la mémoire Flash NAND. |
| 6 | d — x'⊕y' | `x'⊕y' = x⊕y` (identité), qui est le XOR, pas le XNOR. *(Note : à la lecture stricte, l'option **a** telle que transcrite — `x'y + xy'` — est en réalité aussi la formule du XOR et non du XNOR ; il s'agit très probablement d'une inversion de termes lors de la retranscription du document scanné, la formule correcte du XNOR étant `xy + x'y'`. Vérifie l'énoncé exact de ton sujet ; la logique de résolution ci-dessous reste valable quel que soit le libellé exact.)* |
| 7 | d | Le RAID assure la tolérance aux pannes disque. |
| 8 | c | Un bus est un ensemble de lignes parallèles. |
| 9 | d — 11 | `1011₂` = 8+0+2+1 = 11. |
| 10 | a — 10 | En base 5, après le chiffre 4 (le plus grand chiffre valide), on repasse à 0 avec retenue : « 10 » (équivalent de 5 en décimal). |
| 11 | b — 1024 | Convention binaire standard en informatique (2¹⁰). |
| 12 | c — 1 073 741 824 | 1 Go = 2³⁰ octets = 1 073 741 824 (convention binaire). |

## Dossier 2 : Réseaux

| # | Réponse | Justification |
|---|---|---|
| 1 | d | Les postes doivent être sur le **même réseau** que le routeur (`192.168.0.1`, donc réseau `192.168.0.0/24`), avec des adresses distinctes entre elles et différentes de `.1` : seule l'option d (`.200`, `.202`, `.203`) le respecte. c) contient `.0` (adresse réseau, invalide) et réutilise `.1` (déjà pris par le routeur). |
| 2 | d | Un routeur sert à interconnecter des réseaux **différents** ; ici il n'y a qu'un seul réseau local, donc le remplacer par un routeur n'a pas de justification fonctionnelle — un commutateur suffit. |
| 3 | e | Un serveur doit garder une adresse fixe dans le temps pour rester joignable de façon fiable (DNS, redirections, etc.), sans pour autant être figée « à vie » (une IP statique peut être reconfigurée manuellement si besoin). |
| 4 | b | Le routage se fait au niveau de la couche 3 (IP) du modèle TCP/IP. |
| 5 | e | Le DHCP ne s'applique qu'aux postes configurés pour l'obtention automatique ; les autres peuvent fonctionner en IP statique. |
| 6 | c — `ipconfig` | Affiche la configuration IP sous Windows. |
| 7 | c — Serveur DHCP | Attribution automatique des adresses IP. |
| 8 | a — 254 | Classe C : 8 bits d'hôtes ⟹ 2⁸−2 = 254 adresses utilisables. |
| 9 | b — 4 | 32 bits = 4 octets. |
| 10 | c — Bus | Topologie physique réelle ; CSMA/CD est une méthode d'accès, MAN une étendue géographique. |

## Dossier 2 (suite) : Tableur Excel

### 1. Zones de saisie / calcul sur la feuille POINT

| Zone | Type |
|---|---|
| Mois, Code (matricule), Salaire de base | **Saisie** |
| Prénoms & nom, Grade, Nom du service, Prime, Retenue, Salaire net | **Calcul** (formules) |
| Les 4 statistiques de synthèse (lignes 16 à 19) | **Calcul** (formules d'agrégation) |

### 2. Dictionnaire des formules (méthode — à adapter aux références exactes de ton classeur)

| Élément | Formule type | Explication |
|---|---|---|
| Prénoms & nom | `=CONCATENER(RECHERCHEV(Code;AGENT;Prénom;FAUX);" ";RECHERCHEV(Code;AGENT;Nom;FAUX))` | Recherche croisée par matricule |
| Grade / Service | `=RECHERCHEV(Code;AGENT;colonne_correspondante;FAUX)` | Idem, une `RECHERCHEV` par information à récupérer |
| Prime | `=INDEX(PRIME_grille;EQUIV(Service;…;0);EQUIV(Grade;…;0))` | Table croisée service × grade (comme la grille de taux horaires vue dans `05_Outils_Methodes/Excel`) |
| Retenue | `=SI(Sexe="M";10000;SI(NbEnfants<=3;SalaireBase*2.5%;SalaireBase*4%))` | RG2/RG3 : deux règles distinctes selon le sexe, puis par tranche d'enfants pour les femmes |
| Salaire net | `=SalaireBase + Prime - Retenue` | |
| Nb agents primés > 40 000 | `=NB.SI(Plage_Prime;">40000")` | Comptage conditionnel simple |
| Total salaires nets, service Informatique | `=SOMME.SI(Plage_Service;"SI";Plage_SalaireNet)` | Cumul conditionnel sur un critère |
| Nb agents grade 3, service Comptabilité | `=NB.SI.ENS(Plage_Service;"<code comptabilité>";Plage_Grade;3)` | Comptage à deux critères croisés |
| Total salaires service SC et prime > 40 000 | `=SOMME.SI.ENS(Plage_SalaireNet;Plage_Service;"SC";Plage_Prime;">40000")` | Somme à deux critères croisés |

**Point clé pédagogique** : cette feuille combine trois familles de formules déjà vues dans
`05_Outils_Methodes/Excel` — recherche croisée (`RECHERCHEV`/`INDEX`+`EQUIV`), condition par
règle de gestion (`SI` imbriqués), et agrégation conditionnelle à un ou plusieurs critères
(`SOMME.SI[.ENS]`, `NB.SI[.ENS]`).
