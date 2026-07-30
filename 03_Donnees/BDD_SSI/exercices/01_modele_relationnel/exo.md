# Exercice — Du MCD au schéma relationnel

## Énoncé

Un abonné (numéro, nom, prénom, adresse, téléphone) souscrit un ou plusieurs contrats (numéro de
police, date de début, date de fin, quartier, ville). Chaque contrat porte sur un compteur
(numéro, catégorie tarifaire). Une catégorie a un code, un intitulé et un prix au m³.

**Travail à faire** : traduisez cette description en schéma relationnel (notation
`TABLE(clé, attributs, #clé_étrangère)`), en indiquant clairement clés primaires et étrangères.

## Corrigé

```
ABONNE     (N°Abonné, nom, prénom, adresse, téléphone)
CATEGORIE  (Codecat, intitulé, prix)
COMPTEUR   (N°compteur, #Codecat)
CONTRAT    (N°police, datedébut, datedefin, quartier, ville, #N°abonné, #N°compteur)
```

**Justification :**
- `COMPTEUR` référence `CATEGORIE` (un compteur a *une* catégorie tarifaire) → clé étrangère
  `#Codecat`.
- `CONTRAT` référence à la fois `ABONNE` et `COMPTEUR` (un contrat lie un abonné à un compteur
  précis) → deux clés étrangères.
- Aucune association n'est porteuse de données supplémentaires ici : pas de table
  d'association à créer en plus des quatre tables ci-dessus.
