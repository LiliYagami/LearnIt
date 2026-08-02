# MERISE — Analyse informatique (ANA 2134)

> Épreuve de Spécialité SIL. Dans le programme officiel, cette matière est intitulée « Analyse
> informatique (MERISE 2) ». Dans la pratique des sujets d'examen collectés, le dossier de
> modélisation d'une étude de cas est le plus souvent rédigé **en UML** (voir
> `01_Fondamentaux/UML/cours.md`) — MERISE reste la méthode de référence pour la partie
> **données** (MCD/MLD) et la démarche globale d'analyse. Le détail exhaustif de la méthode
> Merise est disponible dans `ARBRES.txt` à la racine du dépôt ; ce cours en reprend l'essentiel.

## 1. Définition et origine

- **Sigle** : Méthode d'Étude et de Réalisation Informatique pour les Systèmes d'Entreprise.
- **Historique** : méthode française née en 1978-1979 sous l'égide du Ministère de l'Industrie
  (H. Tardieu, A. Rochfeld, R. Colletti, CETE d'Aix-en-Provence).
- **Nature** : méthode systémique d'analyse et de conception de systèmes d'information.
- **MERISE/2** : évolution de la méthode vers une orientation objet (rapprochement avec UML).

## 2. Approche systémique de l'entreprise

Toute entreprise est modélisée en trois sous-systèmes en interaction :
- **Système Opérant (SO)** : l'exécution des activités métier.
- **Système d'Information (SI)** : mémorisation, traitement et circulation de l'information.
- **Système de Pilotage (SP)** : la prise de décision.

## 3. Les trois cycles

- **Cycle d'abstraction** : Conceptuel → Organisationnel/Logique → Physique (du « quoi » au
  « comment »).
- **Cycle de vie** : naissance → conception → réalisation → maintenance → fin de vie du système.
- **Cycle de décision** : les choix opérés à chaque étape (humains, techniques, organisationnels).

## 4. Séparation Données / Traitements

Merise analyse séparément :
- l'axe **Données** (statique — ce que le système mémorise),
- l'axe **Traitements** (dynamique — ce que le système fait),
- avec une **validation croisée** obligatoire entre les deux axes à chaque niveau d'abstraction.

## 5. Matrice des modèles (à connaître par cœur)

| Niveau | Données | Traitements |
|---|---|---|
| Conceptuel | MCD (Modèle Conceptuel des Données) | MCT (Modèle Conceptuel des Traitements) |
| Organisationnel | MOD | MOT |
| Logique | MLD (Modèle Logique des Données) | MLT |
| Physique | MPD (Modèle Physique des Données) | MOpT / MPT |

## 6. Concepts de base du MCD

- **Entité** : objet ou individu-type du domaine (ex. `CANDIDAT`), dont chaque occurrence
  (instance concrète) possède un **identifiant** (souligné) qui la distingue de façon unique.
- **Propriété** : un attribut porté par une entité (ou par une association, si elle est
  porteuse de données).
- **Association** : lien entre deux ou plusieurs entités, nommée par un verbe (ex.
  `Inscrire`, `AttribuerBase`).
- **Cardinalités** : notées `(min, max)` du **côté de l'entité qui porte la lecture** —
  `(0,1)`, `(1,1)`, `(0,n)`, `(1,n)`. Une association où une entité participe en `(x,1)` d'un
  côté et `(x,n)` de l'autre est dite **CIF** (Contrainte d'Intégrité Fonctionnelle,
  association « hiérarchique ») ; une association `(x,n)`–`(x,n)` des deux côtés est dite
  **CIM** (association « maillée »).

## 7. Dépendances fonctionnelles et couverture minimale

Une **dépendance fonctionnelle (DF)**, notée `A → B`, signifie qu'à chaque valeur de `A`
correspond **une seule** valeur de `B` (ex. `NumCand → Nom` : un numéro de candidat détermine un
nom unique).

La **couverture minimale** d'un ensemble de DF est sa forme la plus simple et non redondante :
1. **DF élémentaire** : chaque DF a un seul attribut à droite (scinder `A → B,C` en `A → B` et
   `A → C`).
2. **Pas d'attribut inutile à gauche** : si `A,B → C` mais que `A → C` suffit déjà (`B` est
   superflu), ne garder que `A → C`.
3. **Pas de DF transitive redondante** : si `A → B` et `B → C` entraînent déjà `A → C` par
   transitivité, ne pas lister `A → C` séparément — elle est **déduite**, pas indépendante.

C'est cette couverture minimale (et son **graphe des dépendances fonctionnelles**, une flèche
par DF restante) qui sert de base rigoureuse à la construction du MCD : chaque DF élémentaire
`Identifiant → Propriété` place la propriété sur l'entité portée par cet identifiant.

## 8. Règles de passage MCD → MLD ⚠️ (cœur de l'épreuve)

| Règle | Cas | Traduction |
|---|---|---|
| R1 | Entité | → Table, l'identifiant devient la clé primaire |
| R2 | Association CIF `(x,n)` – `(x,1)` | → **Migration de clé** : la clé primaire du côté `(x,1)` devient clé étrangère dans la table du côté `(x,n)` |
| R3 | Association CIM `(x,n)` – `(x,n)` | → **Nouvelle table**, clé primaire = concaténation des deux clés étrangères ; les attributs portés par l'association y migrent aussi |
| R4 | Association n-aire (≥ 3 entités) | → Nouvelle table, clé = concaténation des clés des entités participantes |
| R5 | Association `(1,1)` – `(1,1)` | → Fusion des deux tables, ou clé étrangère portée par l'une des deux (au choix) |
| R9 | Héritage (généralisation/spécialisation) | → 3 solutions possibles : une seule table à plat (*push-up*), une table par sous-entité (*push-down*), ou une table par entité reliée par clé étrangère |

**Exemple direct (cas SNE, voir `01_Fondamentaux/UML/exercices/exo1.md`)** : l'association
`SECOURIR` entre `RESERVOIR (0,n)` et `CAPTAGE (0,n)` est une **CIM** → règle **R3** → elle
devient sa propre table `SECOURIR(#code_reservoir, #code_captage, Remarque)`, clé primaire =
concaténation des deux clés étrangères.

## 9. Dictionnaire des données

Étape de recueil (interviews, questionnaires, observation, étude documentaire) puis
formalisation en un dictionnaire à colonnes : **Code | Désignation | Type (A/N/AN/D/B) | Longueur
| Nature (élémentaire/calculée/concaténée/paramètre) | Règle**, ensuite **épuré** :
suppression des synonymes, des polysèmes, des données calculées ou concaténées.

Les règles identifiées se classent en trois niveaux : règles de **Gestion (RG)** (conceptuel),
d'**Organisation (RO)** (organisationnel), **Techniques (RT)** (physique).

## Ressources
- `ARBRES.txt` — notes détaillées et exhaustives sur la méthode Merise (démarche complète,
  concepts du MCD, règles de construction) : source des sections 6-8, notamment la section
  06.3 marquée par l'auteur « ⚠️ CŒUR DE L'EXAMEN ».
- `01_Fondamentaux/UML/cours.md` — modélisation UML pratiquée dans les épreuves de spécialité.
- `Epreuve/PDFs/Rapports/document_31.pdf` — programme officiel SIL.
- `Epreuve/G6/revision_licence_epreuve.pdf` — Exercice 1 (MCD Établissement/Candidat/Filière),
  demande explicitement couverture minimale + SLR : source de `exercices/exo2.md`.
