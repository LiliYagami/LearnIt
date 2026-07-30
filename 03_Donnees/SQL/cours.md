# SQL (SSI 2134 — Bases de données 2)

> Épreuve Pratique Professionnelle / dossier Bases de données de la Spécialité. Langage
> d'interrogation et de manipulation des données, pratiqué sur le schéma relationnel vu en
> `03_Donnees/BDD_SSI`.

## 1. Schéma de référence (cas SNE, repris de BDD_SSI)

```
COMPTEUR   (N°compteur, #codcat)
ABONNE     (N°Abonné, nom, prénom, adresse, téléphone)
CONTRAT    (N°police, datedébut, datedefin, quartier, ville, #N°abonné, #N°compteur)
FACTURE    (N°facture, quantité, dateenvoie, datelimite, datepaie, #N°police)
CATEGORIE  (Codecat, intitulé, prix)
COUPURE    (N°ordre, #N°police, date, datepaiement, dateretablissement)
```

## 2. Notions clés attendues à l'épreuve

- **Jointures multi-tables** (`JOIN ... ON`) pour relier plusieurs tables selon leurs clés
  étrangères.
- **Agrégations** (`SUM`, `COUNT`) combinées à `GROUP BY` (regroupement) et `HAVING` (filtre
  appliqué *après* agrégation, contrairement à `WHERE`).
- **Fonctions de date** : `MONTH()`, `YEAR()`, `DATE()`, `CURRENT_DATE()`.
- **Sous-requêtes d'exclusion** : `NOT IN (SELECT ...)` pour exprimer « n'appartient pas à
  l'ensemble de… ».
- **Manipulation de données (DML)** : `INSERT INTO ... SELECT` (archivage), `DELETE FROM ...
  WHERE` (purge conditionnelle).

## 3. `WHERE` vs `HAVING` — le piège classique

- `WHERE` filtre les **lignes** avant tout regroupement (ne peut pas porter sur un agrégat).
- `HAVING` filtre les **groupes** après `GROUP BY` (peut porter sur `SUM(...)`, `COUNT(...)`…).

## 4. Requêtes corrigées de référence (cas SNE)

Voir le détail dans chaque sous-dossier d'exercice :
- `01_bases` — `SELECT` + jointures + agrégation simple.
- `02_joins` — jointures multi-tables + `GROUP BY`/`ORDER BY`.
- `03_group_by_having` — `GROUP BY` + `HAVING` sur un comptage.
- `04_sous_requetes` — sous-requête d'exclusion `NOT IN`.

## Ressources
- `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` — module 5 (corrigés SQL complets).
- `Epreuve/PDFs/retranscription_epreuves_SIL_p13_20.pdf` — énoncé officiel du cas SNE.
- `03_Donnees/BDD_SSI/` — modélisation et justification du schéma utilisé ici.
