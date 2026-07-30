# Exercice — Transactions

*Sujet type (Dossier II, cas SNE) : archivage et purge des factures anciennes.*

## Énoncé

On souhaite archiver dans la table `FACTUREPAYE` (même schéma que `FACTURE`) toutes les factures
payées depuis plus de 5 ans, puis les supprimer de la table `FACTURE`.

1. Pourquoi ces deux opérations (archivage puis suppression) doivent-elles être exécutées comme
   une **transaction unique**, plutôt que comme deux requêtes indépendantes ?
2. Écrivez le squelette de cette transaction (pseudo-SQL : `BEGIN TRANSACTION` /
   `COMMIT` / `ROLLBACK`).

## Corrigé

1. Si l'archivage réussit mais que la suppression échoue (ou l'inverse), on se retrouve soit avec
   des factures dupliquées (dans les deux tables), soit avec des factures **perdues**
   (supprimées de `FACTURE` sans avoir été copiées dans `FACTUREPAYE`). Regrouper les deux
   opérations dans une transaction garantit l'**atomicité** : tout réussit, ou rien n'est
   appliqué.

2.
```sql
BEGIN TRANSACTION;

INSERT INTO FACTUREPAYE
SELECT * FROM FACTURE
WHERE datepaie IS NOT NULL
  AND (YEAR(CURRENT_DATE()) - YEAR(datepaie)) > 5;

DELETE FROM FACTURE
WHERE datepaie IS NOT NULL
  AND (YEAR(CURRENT_DATE()) - YEAR(datepaie)) > 5;

COMMIT;
-- en cas d'erreur détectée avant COMMIT : ROLLBACK;
```

*(Le détail de chaque requête est repris dans `03_Donnees/SQL/exercices/03_group_by_having` et
`04_sous_requetes` pour la partie purement langage SQL.)*
