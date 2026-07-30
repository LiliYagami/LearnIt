# Exercice — Clés et contraintes d'intégrité

## Énoncé

Soit le schéma :
```
FACTURE  (N°facture, quantité, dateenvoie, datelimite, datepaie, #N°police)
CONTRAT  (N°police, datedébut, datedefin, quartier, ville, #N°abonné, #N°compteur)
```

1. Quelle contrainte doit porter la colonne `#N°police` de la table `FACTURE` pour garantir
   qu'on ne peut pas facturer un contrat inexistant ?
2. Que se passe-t-il si on tente de supprimer un `CONTRAT` qui a encore des `FACTURE` associées,
   sans règle explicite ? Quelles sont les deux stratégies courantes pour gérer ce cas ?

## Corrigé

1. Une **contrainte de clé étrangère** (`FOREIGN KEY (N°police) REFERENCES CONTRAT(N°police)`) :
   elle interdit d'insérer dans `FACTURE` une valeur de `N°police` qui n'existe pas dans
   `CONTRAT`, garantissant l'intégrité référentielle.
2. Par défaut, la suppression est **refusée** par le SGBD (violation de contrainte de clé
   étrangère) tant que des factures y font référence. Deux stratégies possibles :
   - `ON DELETE RESTRICT` (comportement par défaut) : on doit d'abord supprimer/archiver les
     factures liées avant de pouvoir supprimer le contrat.
   - `ON DELETE CASCADE` : la suppression du contrat entraîne automatiquement celle de ses
     factures — à utiliser avec prudence, car destructeur si mal maîtrisé.
