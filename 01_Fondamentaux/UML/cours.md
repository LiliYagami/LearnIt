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

## 2. Étude de cas résolue — « Cas SNE » (Société Nationale des Eaux)

*Cas type d'épreuve de spécialité : gestion du réseau de production et de distribution d'eau
potable.*

### 2.1 Diagramme de classes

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

### 2.2 Diagramme des cas d'utilisation

Contexte : gestion de la consommation d'eau (relevé, facturation, recouvrement).

| Acteur | Cas d'utilisation | Description |
|---|---|---|
| Opérateur de saisie | **Saisir** | Enregistrement des relevés d'index des compteurs |
| Contrôleur | **Vérifier** | Contrôle de conformité des bordereaux de saisie |
| Contrôleur | **Valider** | Validation définitive des saisies — relié à *Vérifier* par une relation **«Extend»** |
| Comptable | **Éditer** | Génération et émission des factures mensuelles |
| Caissier, Client | **Recouvrer** | Encaissement des paiements et délivrance des quittances |

## 3. Vocabulaire attendu au correcteur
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
