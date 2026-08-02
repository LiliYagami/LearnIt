# UML — Génie logiciel (GLO 2135)

> Épreuve de Spécialité SIL (4h) : la modélisation UML constitue le premier dossier d'une étude
> de cas métier globale (Dossier I), suivie de bases de données, POO et réseaux sur le même cas.

## 1. Diagramme de classes (modélisation statique)

Le diagramme de classes représente la structure statique du système : les classes, leurs
attributs, et les relations entre elles.

### Héritage et spécialisation avec contraintes
Une classe mère peut se spécialiser en sous-classes, avec une contrainte explicite :
- **{complète, disjointe}** : tout objet de la classe mère appartient à *exactement une* des
  sous-classes (aucun objet « orphelin », aucun objet dans deux sous-classes à la fois).

### Classes d'association
Une association entre deux classes peut elle-même porter des attributs ou être responsabilisée
par une troisième classe : on parle alors de **classe d'association**.

### Cardinalités
Les cardinalités bornent le nombre d'instances impliquées dans une association :
`0..1` (zéro ou un), `1..*` (un ou plusieurs), `*` (zéro, un ou plusieurs).

## 2. Les 4 relations entre classes

| Relation | Définition | Exemple |
|---|---|---|
| **Généralisation** (héritage) | Relation non symétrique où une classe (spécialisée) hérite de la structure d'une autre (générale) — une extrémité a un rôle prédominant | `Marteau` généralise vers `Outil` (un marteau **est un** outil) |
| **Association** | Lien simple entre deux classes indépendantes, sans notion de possession | `Véhicule` — `Propriétaire` (un véhicule **a un** propriétaire, mais aucun des deux ne "contient" l'autre) |
| **Agrégation** | Relation tout/partie où la partie peut **exister indépendamment** du tout (et être partagée par plusieurs touts) | `Formation` — `Cours` (un cours peut exister, et être réutilisé dans une autre formation) |
| **Composition** | Relation tout/partie où la partie **n'existe pas sans** le tout (cycle de vie lié : la partie est détruite avec le tout) | `Document` — `Feuille` (une feuille de ce document n'a pas de sens hors de lui) |

**Piège classique** : Agrégation et Composition sont souvent confondues — le test décisif est
**l'indépendance de cycle de vie** de la partie, pas seulement l'idée de "contenir".

**Multiplicités** : `0..*` signifie "zéro, un ou plusieurs" (généralement lu "plusieurs" à
l'oral) ; une multiplicité exacte s'écrit `1..1` (souvent simplifiée en `1`).

## 3. Les relations entre cas d'utilisation (diagramme de cas d'utilisation)

- **Association** : c'est la **seule** relation possible entre un **acteur** et un **cas
  d'utilisation** — elle ne représente ni inclusion ni extension, juste une participation.
- **Inclusion («Include»)** : le cas A inclut B signifie que **A a systématiquement besoin de
  B** pour s'exécuter (B est une sous-partie obligatoire de A, exécutée à chaque fois). Ex. :
  `Acheter Produit` inclut `Vérifier Disponibilité` ; `Lire e-mail` inclut `S'authentifier`
  (l'authentification est un passage obligé, pas une option).
- **Extension («Extend»)** : le cas A étend B signifie que A **peut éventuellement** s'exécuter
  en plus de B, sous certaines conditions seulement (comportement optionnel).
- **Généralisation** : entre deux cas d'utilisation similaires (un cas spécialise un autre), ou
  entre deux **acteurs** (ex. `Peintre` généralise vers `Artiste`).
- ⚠️ **L'association ne peut PAS relier deux cas d'utilisation entre eux** — seules
  généralisation, inclusion et extension le peuvent.

## 4. Étude de cas résolue — « Cas SNE » (Société Nationale des Eaux)

*Cas type d'épreuve de spécialité : gestion du réseau de production et de distribution d'eau
potable.*

### 4.1 Diagramme de classes

| Classe | Rôle | Attributs clés |
|---|---|---|
| `Captage` | Classe mère, spécialisée en `Pompage` / `Forage` — contrainte **{complète, disjointe}** | code, nom, débit maximal |
| `Pompage` | Sous-classe de `Captage` | nature de la réserve (rivière / lac / fleuve) |
| `Forage` | Sous-classe de `Captage` | profondeur, diamètre |
| `Reservoir` | Classe mère, spécialisée en `Enterre` / `Chateau` — contrainte **{complète, disjointe}** | code, capacité maximale |
| `Enterre` | Sous-classe de `Reservoir` | équipé de 0..1 `Groupe` de surpression |
| `Chateau` | Sous-classe de `Reservoir` | alimenté par plusieurs `Pompe` (*) |
| `Groupe` | Groupe de surpression | code, marque, débit maximal (m³/s) |
| `Pompe` | Pompe d'alimentation d'un château d'eau | hauteur min/max, temps de remplissage |
| `Technicien` | Responsable des connexions de secours | matricule, nom, prénom, téléphone mobile |

**Classes d'association** (associations porteuses de données) :
- `Secourir` : relie `Reservoir` (*) à `Captage` (*), avec l'attribut `Remarque`, sous la
  responsabilité d'un `Technicien` (1).
- `Observer` : relie `Captage` (1..\*) à `Mois` (1..\*), avec l'attribut `DebitMoyen`.

### 4.2 Diagramme des cas d'utilisation

Contexte : gestion de la consommation d'eau (relevé, facturation, recouvrement).

| Acteur | Cas d'utilisation | Description |
|---|---|---|
| Opérateur de saisie | **Saisir** | Enregistrement des relevés d'index des compteurs |
| Contrôleur | **Vérifier** | Contrôle de conformité des bordereaux de saisie |
| Contrôleur | **Valider** | Validation définitive des saisies — relié à *Vérifier* par une relation **«Extend»** |
| Comptable | **Éditer** | Génération et émission des factures mensuelles |
| Caissier, Client | **Recouvrer** | Encaissement des paiements et délivrance des quittances |

## 5. Vocabulaire attendu au correcteur
- Acteurs principaux / secondaires, relations **«Include»** (cas toujours exécuté) et
  **«Extend»** (cas exécuté sous condition) entre cas d'utilisation.
- Rigueur de notation exigée : les correcteurs sanctionnent les erreurs de cardinalité et de
  contrainte de spécialisation.

*Note : dans le programme SIL, l'épreuve « Analyse informatique (ANA 2134 / MERISE 2) » s'appuie
en pratique sur cette même modélisation UML — voir `01_Fondamentaux/MERISE/cours.md` pour le
positionnement méthodologique (MERISE historique → analyse orientée objet).*

## Ressources
- `Epreuve/PDFs/Rapports/document_31.pdf` — spécimen officiel et table des matières ECUE.
- `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` — module 4 (Modélisation).
- `Epreuve/PDFs/retranscription_epreuves_SIL_p13_20.pdf` — énoncé complet du cas SNE.
- `Epreuve/G15/epreuve_specialite_sil.pdf` — QCM Dossier I (20 questions : relations entre
  classes et entre cas d'utilisation, multiplicités) sans corrigé officiel — source des
  sections 2-3 et de `exercices/exo2.md`, réponses construites et vérifiées.
