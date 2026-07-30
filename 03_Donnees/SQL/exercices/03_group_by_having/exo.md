# Exercice — GROUP BY et HAVING

## Énoncé

Listez les contrats ayant **plus de 2 factures impayées** dont la date limite de paiement est
déjà **dépassée**, en indiquant les numéros de police et de compteur.

## Corrigé

```sql
SELECT CT.N°police, CT.N°compteur, COUNT(*) AS Nb_Factures_Impayees
FROM CONTRAT CT
JOIN FACTURE F ON CT.N°police = F.N°police
WHERE F.datelimite < CURRENT_DATE()
  AND F.datepaie IS NULL
GROUP BY CT.N°police, CT.N°compteur
HAVING COUNT(*) > 2;
```

**Explication — le piège classique `WHERE` vs `HAVING` :**
- `F.datelimite < CURRENT_DATE() AND F.datepaie IS NULL` filtre des **lignes individuelles**
  (une facture est en retard ou non) → `WHERE`.
- `COUNT(*) > 2` filtre un **résultat d'agrégation** (le nombre de factures par contrat, calculé
  après le `GROUP BY`) → `HAVING`. Écrire `COUNT(*) > 2` dans le `WHERE` provoquerait une erreur
  SQL, l'agrégat n'existant pas encore à ce stade de l'exécution de la requête.
