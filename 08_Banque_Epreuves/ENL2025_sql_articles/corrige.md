# Corrigé — Requêtes SQL Articles/Fournisseurs

```sql
-- 1. Articles avec stock < 10
SELECT NOART, LIBELLE FROM ARTICLES WHERE STOCK < 10;

-- 2. Prix d'inventaire entre 100 et 300
SELECT * FROM ARTICLES WHERE PRIXINVENT BETWEEN 100 AND 300;

-- 3. Fournisseurs sans adresse connue
SELECT * FROM FOURNISSEURS WHERE ADRFOUR IS NULL;

-- 4. Fournisseurs dont le nom commence par "STE"
SELECT * FROM FOURNISSEURS WHERE NOMFOUR LIKE 'STE%';

-- 5. Fournisseurs avec délai d'approvisionnement > 20 jours
SELECT DISTINCT F.NOMFOUR, F.ADRFOUR
FROM FOURNISSEURS F JOIN ACHETER A ON F.NOFOUR = A.NOFOUR
WHERE A.DELAI > 20;

-- 6. Nombre d'articles référencés
SELECT COUNT(*) AS NbArticles FROM ARTICLES;

-- 7. Valeur du stock
SELECT SUM(STOCK * PRIXINVENT) AS ValeurStock FROM ARTICLES;

-- 8. Articles triés par stock décroissant
SELECT NOART, LIBELLE FROM ARTICLES ORDER BY STOCK DESC;

-- 9. Prix d'achat max/min/moyen par article
SELECT AR.NOART, AR.LIBELLE,
       MAX(A.PRIXACHAT) AS PrixMax, MIN(A.PRIXACHAT) AS PrixMin, AVG(A.PRIXACHAT) AS PrixMoyen
FROM ARTICLES AR JOIN ACHETER A ON AR.NOART = A.NOART
GROUP BY AR.NOART, AR.LIBELLE;

-- 10. Délai moyen par fournisseur proposant au moins 2 articles
SELECT NOFOUR, AVG(DELAI) AS DelaiMoyen
FROM ACHETER
GROUP BY NOFOUR
HAVING COUNT(DISTINCT NOART) >= 2;

-- 11. Prix minimum de chaque article, avec le fournisseur correspondant
SELECT A.NOART, A.NOFOUR, A.PRIXACHAT
FROM ACHETER A
WHERE A.PRIXACHAT = (
    SELECT MIN(A2.PRIXACHAT) FROM ACHETER A2 WHERE A2.NOART = A.NOART
);

-- 12. Articles achetables chez plusieurs fournisseurs
SELECT NOART, NOFOUR, PRIXACHAT, DELAI
FROM ACHETER
WHERE NOART IN (
    SELECT NOART FROM ACHETER GROUP BY NOART HAVING COUNT(DISTINCT NOFOUR) > 1
);

-- 13. Fournisseur(s) fournissant le plus de produits
SELECT NOFOUR, COUNT(DISTINCT NOART) AS NbProduits
FROM ACHETER
GROUP BY NOFOUR
HAVING COUNT(DISTINCT NOART) = (
    SELECT MAX(cnt) FROM (
        SELECT COUNT(DISTINCT NOART) AS cnt FROM ACHETER GROUP BY NOFOUR
    ) AS t
);
```

**Point clé (requêtes 11 et 13)** : dès qu'on cherche un **extremum par groupe** (le minimum
*pour chaque* article, le maximum *parmi* les fournisseurs), le réflexe est une **sous-requête
corrélée** (11) ou une **sous-requête sur un agrégat déjà groupé** (13) — une simple clause
`ORDER BY ... LIMIT 1` ne fonctionnerait pas ici car on veut un résultat **par groupe**, pas un
seul résultat global.
