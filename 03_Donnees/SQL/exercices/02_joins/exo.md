# Exercice — Jointures multi-tables, GROUP BY et ORDER BY

## Énoncé

Affichez le **montant total des créances non recouvrées** (factures dont `datepaie` est encore
`NULL`), regroupé par ville et par quartier, classé par ordre **décroissant** de montant.

## Corrigé

```sql
SELECT C.ville, C.quartier, SUM(F.quantité * CA.prix) AS Total_Creances
FROM FACTURE F
JOIN CONTRAT C   ON F.N°police = C.N°police
JOIN COMPTEUR CT ON C.N°compteur = CT.N°compteur
JOIN CATEGORIE CA ON CT.codcat = CA.Codecat
WHERE F.datepaie IS NULL
GROUP BY C.ville, C.quartier
ORDER BY Total_Creances DESC;
```

**Explication :** on regroupe sur deux colonnes (`ville`, `quartier`) — chaque combinaison forme
un groupe distinct. `ORDER BY` s'applique ici sur l'**alias** de la colonne calculée
(`Total_Creances`), ce qui est autorisé dans la clause `ORDER BY` (contrairement à `WHERE`).
