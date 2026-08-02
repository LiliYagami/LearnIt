# SQL (SSI 2134 — Bases de données 2)

> Épreuve Pratique Professionnelle / dossier Bases de données de la Spécialité. Langage
> d'interrogation et de manipulation des données, pratiqué sur le schéma relationnel vu en
> `03_Donnees/BDD_SSI`.

## 1. CRUD — opérations de base

```sql
-- CREATE (insertion)
INSERT INTO table (col1, col2, col3) VALUES (val1, val2, val3);
-- plusieurs lignes en une seule requête :
INSERT INTO table (col1, col2) VALUES (v1, v2), (v3, v4), (v5, v6);

-- READ (lecture)
SELECT col1, col2 FROM table WHERE id = 1 ORDER BY id ASC;
SELECT * FROM table;

-- UPDATE (modification)
UPDATE table SET col1 = 'valeur' WHERE id = 1 LIMIT 1;

-- DELETE (suppression)
DELETE FROM table WHERE id = 1 LIMIT 1;
```

> ⚠️ `UPDATE`/`DELETE` sans `WHERE` s'appliquent à **toutes les lignes** de la table — vérifier
> systématiquement la clause avant d'exécuter, surtout en dehors d'une transaction.

## 2. Filtrer avec `WHERE`

| Opérateur | Sens |
|---|---|
| `=` | égal |
| `<>` ou `!=` | différent |
| `>` / `<` | strictement supérieur / inférieur |
| `>=` / `<=` | supérieur ou égal / inférieur ou égal |
| `BETWEEN v1 AND v2` | dans l'intervalle inclusif [v1, v2] |
| `LIKE` | recherche par motif (voir wildcards ci-dessous) |

```sql
SELECT * FROM facture WHERE quantite BETWEEN 10 AND 50;
```

**Wildcards de `LIKE`** : `%` remplace zéro ou plusieurs caractères, `_` remplace exactement un
caractère.

```sql
SELECT * FROM abonne WHERE ville LIKE 'Cotonou%';  -- commence par "Cotonou"
SELECT * FROM abonne WHERE ville LIKE '%s';         -- se termine par "s"
```

## 3. Types de jointures

- **`INNER JOIN`** : ne retourne que les lignes qui ont une correspondance **dans les deux**
  tables.
- **`LEFT JOIN`** : retourne toutes les lignes de la table de gauche, avec `NULL` côté droite si
  aucune correspondance.
- **`RIGHT JOIN`** : symétrique du `LEFT JOIN` — toutes les lignes de la table de droite.
- **`CROSS JOIN`** : produit cartésien (chaque ligne de la première table combinée avec chaque
  ligne de la seconde, sans condition) — n × m lignes en résultat.

```sql
SELECT c.nom, f.numfacture
FROM client c
INNER JOIN facture f ON f.numclient = c.numclient;
```

## 4. Schéma de référence (cas SNE, repris de BDD_SSI)

```
COMPTEUR   (N°compteur, #codcat)
ABONNE     (N°Abonné, nom, prénom, adresse, téléphone)
CONTRAT    (N°police, datedébut, datedefin, quartier, ville, #N°abonné, #N°compteur)
FACTURE    (N°facture, quantité, dateenvoie, datelimite, datepaie, #N°police)
CATEGORIE  (Codecat, intitulé, prix)
COUPURE    (N°ordre, #N°police, date, datepaiement, dateretablissement)
```

## 5. Notions clés attendues à l'épreuve

- **Jointures multi-tables** (voir section 3) pour relier plusieurs tables selon leurs clés
  étrangères.
- **Agrégations** (`SUM`, `COUNT`) combinées à `GROUP BY` (regroupement) et `HAVING` (filtre
  appliqué *après* agrégation, contrairement à `WHERE`).
- **Fonctions de date** : `MONTH()`, `YEAR()`, `DATE()`, `CURRENT_DATE()`.
- **Sous-requêtes d'exclusion** : `NOT IN (SELECT ...)` pour exprimer « n'appartient pas à
  l'ensemble de… ».
- **Manipulation de données (DML)** : `INSERT INTO ... SELECT` (archivage), `DELETE FROM ...
  WHERE` (purge conditionnelle).

## 6. `WHERE` vs `HAVING` — le piège classique

- `WHERE` filtre les **lignes** avant tout regroupement (ne peut pas porter sur un agrégat).
- `HAVING` filtre les **groupes** après `GROUP BY` (peut porter sur `SUM(...)`, `COUNT(...)`…).

## 7. Requêtes corrigées de référence (cas SNE)

Voir le détail dans chaque sous-dossier d'exercice :
- `01_bases` — `SELECT` + jointures + agrégation simple.
- `02_joins` — jointures multi-tables + `GROUP BY`/`ORDER BY`.
- `03_group_by_having` — `GROUP BY` + `HAVING` sur un comptage.
- `04_sous_requetes` — sous-requête d'exclusion `NOT IN`.

## Ressources
- `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` — module 5 (corrigés SQL complets).
- `Epreuve/PDFs/retranscription_epreuves_SIL_p13_20.pdf` — énoncé officiel du cas SNE.
- `03_Donnees/BDD_SSI/` — modélisation et justification du schéma utilisé ici.
