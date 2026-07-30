# Corrigé — Modèle Conceptuel des Données (MCD)

## 1. Entités et identifiants
- `CAPTAGE` (id : *code_captage*) : nom, débit maximal.
- `RESERVOIR` (id : *code_reservoir*) : capacité maximale.
- `TECHNICIEN` (id : *matricule*) : nom, prénom, téléphone.

## 2. Association `SECOURIR`
`RESERVOIR (0,N) —— SECOURIR —— (0,N) CAPTAGE`

- Un réservoir peut être secouru par plusieurs captages (0,N).
- Un captage peut secourir plusieurs réservoirs (0,N).
- Association plusieurs-à-plusieurs (N:N), donc elle donnera lieu à sa propre table lors du
  passage au Modèle Logique des Données (MLD).

## 3. Placement du technicien et de la remarque
L'attribut `Remarque` est propre à **chaque couple** (réservoir, captage) — il ne décrit ni le
réservoir seul, ni le captage seul : il **doit** donc être porté par l'association `SECOURIR`
elle-même, pas par une entité séparée.

Le `TECHNICIEN`, en revanche, est une entité à part entière (il a sa propre existence, ses
propres attributs indépendants de la relation de secours) : il est relié à l'association
`SECOURIR` par une **association ternaire** (ou par une association simple
`RESPONSABLE (1,N)` entre `TECHNICIEN` et `SECOURIR` selon la modélisation retenue), et ne doit
pas être confondu avec un simple attribut.

*Remarque méthodologique : c'est exactement ce que traduit, côté UML, la « classe
d'association » `Secourir(Reservoir, Captage)` portée par `Technicien` — voir le corrigé du cas
SNE dans `01_Fondamentaux/UML/exercices/corrections/exo1_correction.md`.*
