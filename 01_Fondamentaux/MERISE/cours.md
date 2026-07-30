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

## 6. Dictionnaire des données

Étape de recueil (interviews, questionnaires, observation, étude documentaire) puis
formalisation en un dictionnaire à colonnes : **Code | Désignation | Type (A/N/AN/D/B) | Longueur
| Nature (élémentaire/calculée/concaténée/paramètre) | Règle**, ensuite **épuré** :
suppression des synonymes, des polysèmes, des données calculées ou concaténées.

Les règles identifiées se classent en trois niveaux : règles de **Gestion (RG)** (conceptuel),
d'**Organisation (RO)** (organisationnel), **Techniques (RT)** (physique).

## Ressources
- `ARBRES.txt` — notes détaillées et exhaustives sur la méthode Merise (démarche complète,
  concepts du MCD, règles de construction).
- `01_Fondamentaux/UML/cours.md` — modélisation UML pratiquée dans les épreuves de spécialité.
- `Epreuve/PDFs/Rapports/document_31.pdf` — programme officiel SIL.
