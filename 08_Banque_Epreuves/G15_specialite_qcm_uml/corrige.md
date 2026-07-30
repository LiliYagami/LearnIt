# Corrigé — QCM Modélisation UML & Bases de Données

## Dossier I : UML

| # | Réponse | Justification |
|---|---|---|
| 1 | c — Unified Modeling Language | Nom officiel du langage. |
| 2 | b | Un acteur est un **rôle**, pas une personne physique — la même personne peut jouer plusieurs acteurs, et un acteur peut être joué par un système externe. |
| 3 | b | Un cas d'utilisation décrit une fonctionnalité **offerte par le système** à un acteur. |
| 4 | d — A a besoin de B *(voir note)* | Le cas de base (A) ne peut s'exécuter complètement sans exécuter obligatoirement le cas inclus (B). *Note : la formulation exacte de l'option d sur le document source semble comporter une coquille de retranscription (« B a besoin de B ») ; la sémantique UML standard de l'inclusion (dépendance obligatoire et unidirectionnelle) reste celle décrite ici quel que soit le libellé exact de ton sujet.* |
| 5 | d | L'extension est **optionnelle et conditionnelle** (contrairement à l'inclusion qui est obligatoire) : le cas de base peut éventuellement déclencher le cas d'extension selon un point d'extension et une condition. |
| 6 | b | La phase d'analyse des besoins vise à identifier acteurs et fonctionnalités (base du diagramme de cas d'utilisation), pas encore à détailler l'implémentation. |
| 7 | c | La généralisation est asymétrique : la sur-classe généralise, la sous-classe spécialise — ce n'est ni symétrique, ni réflexif. |
| 8 | d — Association | Entre deux cas d'utilisation, seules généralisation, inclusion et extension sont valides ; l'association relie acteur et cas d'utilisation, pas deux cas entre eux. |
| 9 | d — Association | C'est la seule relation valide entre un acteur et un cas d'utilisation. |
| 10 | b — Private | Accessible uniquement depuis la classe elle-même : le modificateur le plus restrictif. |
| 11 | c — Généralisation | Un Peintre **est un** Artiste (spécialisation). |
| 12 | b — Association | Relation simple sans dépendance d'existence forte entre les deux classes. |
| 13 | a — Inclusion | Vérifier la disponibilité est une étape **obligatoire** de l'achat. |
| 14 | a — Inclusion | S'authentifier est un préalable **obligatoire** à la lecture d'un e-mail (pas optionnel, donc pas une extension). |
| 15 | a — Composition | Une feuille n'a pas de sens sans le document qui la contient (existence dépendante, relation forte). |
| 16 | b — Agrégation | Un cours peut exister/être proposé indépendamment d'une formation donnée (relation faible, contrairement à la composition). |
| 17 | a/c — Composition | Le système d'exploitation est fortement lié à l'ordinateur dans ce contexte simplifié. *(Le sujet source liste « Composition » deux fois, en a et c — probable erreur de saisie dans le document original.)* |
| 18 | c — Généralisation | Un Marteau **est un** Outil (spécialisation). |
| 19 | a — Plusieurs | `0..*` autorise zéro ou un nombre illimité d'occurrences ; « Plus d'un » serait faux (exclurait 0 et 1). |
| 20 | b — 0..* | Un client peut passer zéro, une ou plusieurs commandes au fil du temps. |

## Dossier II : Bases de données

| # | Réponse |
|---|---|
| 1 | d — Système de Gestion de Bases de Données |
| 2 | c — Relationnel |
| 3 | b — SQL |

**Point de méthode général (relations entre classes)** : pour choisir entre composition,
agrégation, association et généralisation, pose-toi la question « la partie peut-elle exister
sans le tout ? » — Oui → agrégation/association ; Non → composition. Et « l'un est-il une
sorte de l'autre ? » — Oui → généralisation/héritage.
