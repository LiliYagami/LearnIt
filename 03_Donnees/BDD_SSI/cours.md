# Bases de données & Systèmes d'Information (SSI 2102)

> Épreuve de Spécialité SIL — Dossier II d'une étude de cas globale, après la modélisation UML
> (voir `01_Fondamentaux/UML`). Ce cours couvre le passage du modèle conceptuel au schéma
> relationnel ; la partie langage de requêtes est traitée dans `03_Donnees/SQL`.

## 1. Terminologie de base

- **Base de données** : ensemble de tables — en général, une base = une application.
- **Table** : ensemble organisé en colonnes et en lignes.
- **Colonne** : un type de donnée unique répété sur toutes les lignes (ex. `nom`).
- **Ligne** (ou enregistrement) : une donnée complète, ex. `("Reagan", "reagan@mail.com", 44)`.
- **Champ** : l'intersection d'une colonne et d'une ligne — une valeur précise.
- **Clé primaire** (`PRIMARY KEY`) : colonne qui identifie chaque ligne de façon unique.
- **Clé étrangère** (`FOREIGN KEY`) : colonne dont les valeurs référencent les lignes d'une autre
  table — c'est elle qui matérialise une relation entre deux tables.
- **Index** : structure qui accélère la recherche sur une colonne (comme l'index d'un livre) ;
  les clés primaires et étrangères sont indexées par défaut.

## 2. Cardinalités

Une association entre deux entités porte une cardinalité qui détermine sa traduction en tables :

- **Un-à-un (1,1)** : chaque ligne de A correspond à au plus une ligne de B — rare, souvent fusionné
  en une seule table.
- **Un-à-plusieurs (1,N)** : une ligne de A peut être liée à plusieurs lignes de B, mais chaque
  ligne de B ne référence qu'une seule ligne de A. La clé étrangère se place côté "plusieurs"
  (ex. `CONTRAT.#N°abonné` : un abonné a plusieurs contrats).
- **Plusieurs-à-plusieurs (N,N)** : nécessite une table de liaison intermédiaire, dont la clé
  primaire est la concaténation des deux clés étrangères (cf point suivant).

## 3. Du modèle conceptuel au schéma relationnel

Chaque entité du MCD (ou classe du diagramme UML) devient une **table**, chaque attribut une
**colonne**. Une association porteuse de données ou de cardinalité N:N devient elle aussi une
table à part entière, dont la clé primaire est la concaténation des clés des entités reliées
(clé étrangère composite).

## 4. Notation du schéma relationnel

Convention utilisée dans les épreuves : `TABLE (attribut_clé, attribut2, #clé_étrangère)`
- soulignement / gras : **clé primaire**,
- préfixe `#` : **clé étrangère** (référence vers une autre table).

### Étude de cas résolue — « Cas SNE »

```
COMPTEUR   (N°compteur, #codcat)
ABONNE     (N°Abonné, nom, prénom, adresse, téléphone)
CONTRAT    (N°police, datedébut, datedefin, quartier, ville, #N°abonné, #N°compteur)
FACTURE    (N°facture, quantité, dateenvoie, datelimite, datepaie, #N°police)
CATEGORIE  (Codecat, intitulé, prix)
COUPURE    (N°ordre, #N°police, date, datepaiement, dateretablissement)
```

Règle de gestion associée : *la coupure du compteur intervient lorsque l'abonné a trois factures
impayées à la date limite de la dernière facture.*

## 5. Clés et contraintes d'intégrité

- **Clé primaire** : identifie une ligne de façon unique (`N°compteur`, `N°Abonné`, `N°police`…).
- **Clé étrangère** : référence la clé primaire d'une autre table, garantit l'**intégrité
  référentielle** (ex. `CONTRAT.#N°compteur` doit exister dans `COMPTEUR`).
- **Contrainte de gestion** : une règle métier non portée par la structure seule (ex. la règle des
  3 factures impayées ci-dessus) — elle sera implémentée au niveau applicatif ou par trigger, pas
  par une simple clé.

## 6. Transactions

Une transaction regroupe plusieurs opérations SQL qui doivent réussir **ou échouer ensemble**
(propriété d'atomicité). Exemple typique d'épreuve : archiver les factures payées depuis plus de
5 ans (`INSERT INTO FACTUREPAYE SELECT ...`) puis les supprimer de la table principale
(`DELETE FROM FACTURE ...`) — les deux opérations doivent être exécutées comme un tout, sinon on
risque de perdre des factures (supprimées sans avoir été archivées).

## Ressources
- `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` — module 5 (Bases de données).
- `Epreuve/PDFs/retranscription_epreuves_SIL_p13_20.pdf` — énoncé complet du cas SNE (Dossier II).
- `03_Donnees/SQL/` — écriture des requêtes sur ce même schéma.
