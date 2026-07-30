# Exercice — Sous-requête d'exclusion (NOT IN)

## Énoncé

Listez les abonnés (numéro, nom, prénom) qui n'ont **jamais** été concernés par une coupure de
compteur.

## Corrigé

```sql
SELECT A.N°Abonné, A.nom, A.prenom
FROM ABONNE A
WHERE A.N°Abonné NOT IN (
    SELECT C.N°abonné
    FROM CONTRAT C
    JOIN COUPURE CP ON C.N°police = CP.N°police
);
```

**Explication :** la sous-requête calcule d'abord l'ensemble des `N°abonné` ayant au moins un
contrat concerné par une coupure (jointure `CONTRAT`–`COUPURE`). La requête externe sélectionne
ensuite tous les abonnés **absents** de cet ensemble — c'est exactement la structure attendue
pour traduire un « jamais » ou un « aucun » en SQL (voir le volet conceptuel dans
`03_Donnees/BDD_SSI/exercices/04_sous_requetes/exo.md`).

⚠️ **Piège** : si la sous-requête peut renvoyer des valeurs `NULL` dans `C.N°abonné`, `NOT IN`
peut se comporter de façon inattendue (aucune ligne renvoyée). Dans ce cas, préférer
`NOT EXISTS (SELECT 1 FROM CONTRAT C JOIN COUPURE CP ON ... WHERE C.N°abonné = A.N°Abonné)`.
