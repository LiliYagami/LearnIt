# Exercice — SELECT, jointure et agrégation simple

## Énoncé

À partir du schéma du cas SNE (voir `cours.md`), écrivez la requête SQL qui affiche, pour chaque
numéro de police, le **montant facturé** (quantité × prix de la catégorie) pour les factures
envoyées **le mois en cours**.

## Corrigé

```sql
SELECT F.N°police, SUM(F.quantité * CA.prix) AS Montant_Facture
FROM FACTURE F
JOIN CONTRAT C  ON F.N°police = C.N°police
JOIN COMPTEUR CT ON C.N°compteur = CT.N°compteur
JOIN CATEGORIE CA ON CT.codcat = CA.Codecat
WHERE MONTH(F.dateenvoie) = MONTH(CURRENT_DATE())
  AND YEAR(F.dateenvoie)  = YEAR(CURRENT_DATE())
GROUP BY F.N°police;
```

**Explication :** le montant n'est pas stocké directement — il se calcule en reliant `FACTURE` à
`CATEGORIE` via `CONTRAT` puis `COMPTEUR` (chaîne de clés étrangères), d'où les 3 jointures.
Le filtre sur le mois en cours porte sur des colonnes non agrégées : il va donc dans `WHERE`, pas
`HAVING`.
