# Exercice — Repérer le besoin d'une sous-requête

*Volet conceptuel : identifier quand une sous-requête est nécessaire. L'écriture SQL complète est
traitée dans `03_Donnees/SQL/exercices/04_sous_requetes/exo.md`.*

## Énoncé

On veut lister les abonnés qui **n'ont jamais** été concernés par une coupure de compteur, sachant
que la coupure est enregistrée dans `COUPURE(N°ordre, #N°police, date, datepaiement,
dateretablissement)`, elle-même reliée à `CONTRAT`, lui-même relié à `ABONNE`.

1. Pourquoi une simple jointure `ABONNE — CONTRAT — COUPURE` ne suffit-elle pas à répondre à
   cette question (« jamais concerné ») ?
2. Quelle structure de requête permet d'exprimer une **exclusion** de ce type ?

## Corrigé

1. Une jointure classique ne retourne que les lignes qui **ont** une correspondance : elle
   listerait les abonnés déjà concernés par une coupure, pas ceux qui n'en ont **aucune**. Pour
   une exclusion, il faut raisonner « en dehors de l'ensemble des abonnés concernés », ce qu'une
   jointure simple ne peut pas exprimer directement.
2. Une **sous-requête d'exclusion** (`NOT IN`, ou une jointure externe avec filtre `IS NULL`) :
   on calcule d'abord l'ensemble des abonnés déjà coupés, puis on sélectionne tous les abonnés
   qui n'y figurent pas. Voir `03_Donnees/SQL/exercices/04_sous_requetes/exo.md` pour la requête
   SQL complète.
