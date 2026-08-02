# Exercice — Couverture minimale et passage au MLD

*Sujet type (révisions de spécialité) : gestion des inscriptions de candidats à un examen.*

## Contexte

Dictionnaire des données brut :
- `ETABLISSEMENT` : `Code_Etabliss`, `Libelle`
- `CANDIDAT` : `NumCand`, `Nom`, `Prenom`, `DateNais`
- `FILIERE` : `CodFil`, `NomFil`
- `SESSION` : `Annee`

Règles de gestion :
- Une session concerne plusieurs filières, et une filière est proposée sur plusieurs sessions
  (association `AttribuerBase`).
- Un candidat s'inscrit dans **un seul** établissement et **une seule** filière ; un
  établissement et une filière accueillent chacun plusieurs candidats (association `Inscrire`,
  qui porte un attribut `Numtabl` — le numéro de table attribué au candidat).

## Travail à faire

1. Présentez la **couverture minimale** des dépendances fonctionnelles de ce domaine.
2. Présentez le **MCD** correspondant (entités, associations, cardinalités).
3. Présentez le **MLD** (schéma logique relationnel).
4. Écrivez en SQL : le nombre de candidats inscrits par filière, et la liste des candidats d'un
   établissement donné (paramètre `:code`).

*(Voir `exercices/corrections/exo2_correction.md` pour le corrigé, et `cours.md` sections 6-8
pour la méthode.)*
