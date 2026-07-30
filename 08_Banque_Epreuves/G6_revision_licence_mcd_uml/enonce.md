# Révision Licence — MCD, Base de données, UML/Merise

*Source : `Epreuve/G6/revision_licence_epreuve.pdf` (≈ variante de `Epreuve/G12`, même exercice
de base, TAF légèrement différent).*

## Exercice 1 : Modélisation Conceptuelle des Données (MCD)

MCD donné :
```
Etablissement (Code_Etabliss, Libellé)
Candidat (NumCand, Nom, Prenom, DateNais)
Filière (CodFil, NomFil)
Session (Année)
```
Associations : **AttribuerBase** entre Session (1,N) et Filière (1,N) ; **Inscrire**, relation
entre Candidat (1,1), Etablissement (1,N), Filière (1,N) via une CIF, portant l'attribut
`Numtabl`.

**Travail à faire :**
1. Présenter la couverture minimale.
2. Présenter le diagramme de classes correspondant.
3. Présenter le SLR (Schéma Logique Relationnel).
4. Écrire en SQL :
   1. Créer la table `Inscrire`, sachant qu'aucun attribut ne doit être vide.
   2. Supprimer l'inscription de l'année en cours de tous les candidats âgés de moins de 15 ans.
   3. Ajouter le champ `sexe` des candidats (valeurs `'M'` ou `'F'` uniquement).
   4. Ajouter le champ `Age` à la table candidat et le mettre à jour.
   5. Créer la table `Effectif` (par filière : nom, année d'inscription, nombre de candidats
      inscrits).
   6. Afficher les noms des filières ayant eu plus de 50 inscrits au cours de l'année 2024.

## Exercice 2 : Base de données — Salles de spectacle

```
Spectacle (NumSpectacle, NomSpectacle, #NumSalle, Date_spectacle)
Salle (NumSalle, Nom_salle, #Num_Employé)
Employé (Num_Employé, Nom, sexe, #NumSalle)
Travailler (#NumSpectacle, #Num_Employé, Nbre_heure)
```
*(Un employé travaille dans une salle ; une salle a un responsable choisi parmi les employés qui
y travaillent.)*

**Requêtes à écrire :**
1. Liste des salles disponibles au cours du mois de février 2013.
2. Créer la table `Travailler` en précisant sa clé primaire et ses clés étrangères.
3. Liste des employés d'une salle donnée qui n'ont jamais travaillé pour un spectacle dont le
   nom est donné.
4. Nombre d'heures totales de travail de chaque employé d'une salle donnée.
5. Pour chaque salle, son nom et le nom de son responsable.
6. Pour une salle donnée, le nom du responsable et les noms des employés.
7. Pour chaque salle, le nom du responsable et le nombre moyen d'heures de travail.
8. Le nom du responsable dont la salle a le nombre d'heures total de travail le plus élevé.
9. Pour chaque responsable, son nom et son nombre total d'heures de travail.
10. Modifier le nom du responsable d'une salle donnée.

## Exercice 3 : Analyse UML / Merise

### Diagramme de classes
Classe `Artiste (id, Nom)`, avec sous-classes `Nationaux (Ville)` et `Internationaux (NumPP)`.
Classe `Résidence (Pays)`. Association : `Internationaux` réside dans `Résidence` (`* .. *`).

1. Présenter la couverture minimale correspondante.
2. Présenter le modèle logique en utilisant la méthode descendante pour les sous-classes.
3. Nationaux et Internationaux sont : A) des superclasses B) des spécialisations de la classe
   Artiste C) des généralisations de la classe Artiste D) toutes les réponses sont justes
4. Les multiplicités de l'association « résider » signifient que : A) un international réside
   dans plusieurs pays et un pays est résidé par plusieurs internationaux B) un artiste réside
   dans plusieurs pays et un pays est résidé par plusieurs artistes C) un artiste national
   réside dans plusieurs pays d) les trois réponses sont justes E) aucune bonne réponse

### Diagramme de cas d'utilisation
Acteurs : `Étudiant`, `Secrétaire` (spécialisation d'Étudiant). Cas d'utilisation : `S'inscrire`,
`Se connecter`, `Consulter note` (options Internet/SMS), `Enregistrer note`. Relations :
`Consulter note <<include>> Se connecter`, `Enregistrer note <<include>> Se connecter`.

1. Ce diagramme s'appelle : A) un diagramme d'objet B) un diagramme d'acteurs C) un diagramme
   d'activité D) un diagramme de séquence E) aucune bonne réponse
2. La secrétaire peut : A) s'inscrire, consulter des notes et enregistrer des notes B) seulement
   enregistrer des notes C) enregistrer des notes et se connecter D) enregistrer des notes
   E) aucune bonne réponse
3. La consultation des notes : A) se fait obligatoirement par SMS et par Internet B) ne peut se
   faire que par Internet ou par SMS C) ne peut se faire que par SMS D) ne peut se faire que par
   Internet E) aucune réponse juste
4. Le lien entre « Enregistrer note » et « Se connecter » signifie que : A) la secrétaire n'a
   pas besoin de se connecter pour enregistrer une note B) la secrétaire ne peut enregistrer de
   notes sans se connecter C) la secrétaire peut se connecter sans enregistrer une note D) la
   secrétaire ne peut se connecter sans enregistrer une note E) aucune réponse juste

## Dossier 2 : Interrogation des données

```
Client     (NumClient, Nom, Sexe, Ville)
Facture    (NumFacture, DateFacture, Montant, #NumClient)
Échéancier (#NumFacture, NumEcheance, MontantEcheance, DateEcheance, DateReglement)
```

1. Pour chaque client, afficher son nom, son numéro et le nombre de factures émises en mai 2020.
2. Afficher la liste des factures ayant des échéances échues et non réglées.
3. Créer la table `Dettes (NumClient, Nom, MontantDu)` et y enregistrer, pour chaque client non
   en règle, son numéro, son nom et le montant total de ses échéances échues et non réglées.
4. Pour chaque facture, afficher son numéro, sa date, le nom du client, le montant total de ses
   échéances réglées et le montant total de ses échéances non réglées.
