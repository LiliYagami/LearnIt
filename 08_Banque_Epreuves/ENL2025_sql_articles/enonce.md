# Examen National Session 2025 SIL — Requêtes SQL (Articles/Fournisseurs)

*Source : `Epreuve/PDFs/EXAMEN NATIONAL SESSION 2025 SIL.pdf` — Contrôle continu, 20-25 min.*

Schéma relationnel :
```
ARTICLES     (NOART, LIBELLE, STOCK, PRIXINVENT)
FOURNISSEURS (NOFOUR, NOMFOUR, ADRFOUR, VILLEFOUR)
ACHETER      (#NOFOUR, #NOART, PRIXACHAT, DELAI)
```

Rédigez les requêtes SQL correspondant aux questions suivantes :
1. Numéros et libellés des articles dont le stock est inférieur à 10.
2. Liste des articles dont le prix d'inventaire est compris entre 100 et 300.
3. Liste des fournisseurs dont on ne connaît pas l'adresse.
4. Liste des fournisseurs dont le nom commence par « STE ».
5. Noms et adresses des fournisseurs proposant des articles dont le délai d'approvisionnement
   est supérieur à 20 jours.
6. Nombre d'articles référencés.
7. Valeur du stock (stock × prix d'inventaire, cumulé).
8. Numéros et libellés des articles triés par ordre décroissant des stocks.
9. Pour chaque article (numéro et libellé), prix d'achat maximum, minimum et moyen.
10. Délai moyen pour chaque fournisseur proposant au moins 2 articles.
11. Prix minimum de chaque article avec le fournisseur correspondant.
12. Liste des articles pouvant être achetés chez plusieurs fournisseurs, avec le prix d'achat et
    le délai correspondants.
13. Quel(s) est/sont le(s) fournisseur(s) qui fournissent le plus de produits ?
