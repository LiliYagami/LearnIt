# Corrigé — Révision Licence (MCD, BDD, UML/Merise)

## Exercice 1 : MCD Candidat/Filière

**1. Couverture minimale.** La cardinalité `Candidat (1,1)` dans l'association ternaire
`Inscrire` traduit une **CIF** (Contrainte d'Intégrité Fonctionnelle) : un candidat est inscrit
dans **une seule** combinaison (Établissement, Filière). On peut donc décomposer la relation
ternaire en deux associations binaires équivalentes et plus simples :
`Candidat (1,1) — (1,N) Etablissement` et `Candidat (1,1) — (1,N) Filière`, l'attribut `Numtabl`
migrant sur `Candidat` (il caractérise l'inscription d'**un** candidat).

**2. Diagramme de classes.** `Candidat` porte deux associations simples vers `Etablissement` et
`Filière` (au lieu d'une classe d'association ternaire) ; `Session` et `Filière` restent liées
par `AttribuerBase`, association N:N qui devient sa propre classe/table.

**3. SLR :**
```
CANDIDAT      (NumCand, Nom, Prenom, DateNais, Numtabl, #Code_Etabliss, #CodFil)
ETABLISSEMENT (Code_Etabliss, Libelle)
FILIERE       (CodFil, NomFil)
SESSION       (Annee)
ATTRIBUERBASE (#Annee, #CodFil)
```

**4. Requêtes SQL :**
```sql
-- 1. Table Inscrire (fidèle à l'énoncé, avant simplification de la CIF)
CREATE TABLE Inscrire (
    NumCand        INT NOT NULL,
    Code_Etabliss  VARCHAR(10) NOT NULL,
    CodFil         VARCHAR(10) NOT NULL,
    Numtabl        INT NOT NULL,
    PRIMARY KEY (NumCand),
    FOREIGN KEY (Code_Etabliss) REFERENCES ETABLISSEMENT(Code_Etabliss),
    FOREIGN KEY (CodFil) REFERENCES FILIERE(CodFil)
);

-- 2. Supprimer les inscriptions des candidats de moins de 15 ans (année en cours)
DELETE FROM Inscrire
WHERE NumCand IN (
    SELECT NumCand FROM CANDIDAT
    WHERE TIMESTAMPDIFF(YEAR, DateNais, CURDATE()) < 15
);

-- 3. Ajouter le champ sexe avec contrainte de valeurs
ALTER TABLE CANDIDAT ADD COLUMN sexe CHAR(1) CHECK (sexe IN ('M','F'));

-- 4. Ajouter et mettre à jour le champ Age
ALTER TABLE CANDIDAT ADD COLUMN Age INT;
UPDATE CANDIDAT SET Age = TIMESTAMPDIFF(YEAR, DateNais, CURDATE());

-- 5. Table Effectif par filière
CREATE TABLE Effectif (NomFil VARCHAR(50), Annee INT, NbCandidats INT);
INSERT INTO Effectif (NomFil, Annee, NbCandidats)
SELECT FI.NomFil, AB.Annee, COUNT(C.NumCand)
FROM FILIERE FI
JOIN ATTRIBUERBASE AB ON FI.CodFil = AB.CodFil
JOIN CANDIDAT C ON C.CodFil = FI.CodFil
GROUP BY FI.NomFil, AB.Annee;

-- 6. Filières ayant eu plus de 50 inscrits en 2024
SELECT FI.NomFil
FROM FILIERE FI JOIN CANDIDAT C ON C.CodFil = FI.CodFil
WHERE YEAR(C.DateNais) IS NOT NULL  -- filtrer sur l'année d'inscription réelle si disponible
GROUP BY FI.NomFil
HAVING COUNT(C.NumCand) > 50;
```
> ⚠️ Les requêtes 2 et 6 supposent qu'une notion d'« année en cours »/« année d'inscription »
> est rattachée aux candidats. Le MCD fourni ne détaille pas explicitement ce lien (l'année
> n'existe que via `Session`/`AttribuerBase`, côté Filière) — adapte la jointure vers `Session`
> selon la structure exacte de ton propre schéma si elle diffère.

## Exercice 2 : Salles de spectacle

```sql
-- 1. Salles disponibles en février 2013 (aucun spectacle programmé ce mois-là)
SELECT * FROM Salle
WHERE NumSalle NOT IN (
    SELECT NumSalle FROM Spectacle
    WHERE MONTH(Date_spectacle) = 2 AND YEAR(Date_spectacle) = 2013
);

-- 2. Table Travailler
CREATE TABLE Travailler (
    NumSpectacle INT NOT NULL,
    Num_Employe  INT NOT NULL,
    Nbre_heure   INT,
    PRIMARY KEY (NumSpectacle, Num_Employe),
    FOREIGN KEY (NumSpectacle) REFERENCES Spectacle(NumSpectacle),
    FOREIGN KEY (Num_Employe)  REFERENCES Employe(Num_Employe)
);

-- 3. Employés d'une salle n'ayant jamais travaillé pour un spectacle nommé :nom
SELECT E.*
FROM Employe E
WHERE E.NumSalle = :salle
  AND E.Num_Employe NOT IN (
      SELECT T.Num_Employe FROM Travailler T
      JOIN Spectacle S ON T.NumSpectacle = S.NumSpectacle
      WHERE S.NomSpectacle = :nom
  );

-- 4. Heures totales par employé d'une salle donnée
SELECT E.Num_Employe, E.Nom, SUM(T.Nbre_heure) AS TotalHeures
FROM Employe E JOIN Travailler T ON E.Num_Employe = T.Num_Employe
WHERE E.NumSalle = :salle
GROUP BY E.Num_Employe, E.Nom;

-- 5. Nom de salle + nom du responsable
SELECT S.Nom_salle, E.Nom AS Responsable
FROM Salle S JOIN Employe E ON S.Num_Employe = E.Num_Employe;

-- 6. Pour une salle donnée : responsable + tous les employés
SELECT (SELECT Nom FROM Employe WHERE Num_Employe = S.Num_Employe) AS Responsable,
       E.Nom AS Employe
FROM Salle S JOIN Employe E ON E.NumSalle = S.NumSalle
WHERE S.NumSalle = :salle;

-- 7. Par salle : responsable + moyenne d'heures travaillées
SELECT S.Nom_salle, ER.Nom AS Responsable, AVG(T.Nbre_heure) AS MoyenneHeures
FROM Salle S
JOIN Employe ER ON S.Num_Employe = ER.Num_Employe
JOIN Employe E  ON E.NumSalle = S.NumSalle
JOIN Travailler T ON T.Num_Employe = E.Num_Employe
GROUP BY S.NumSalle, S.Nom_salle, ER.Nom;

-- 8. Responsable de la salle ayant le plus d'heures cumulées
SELECT ER.Nom
FROM Salle S
JOIN Employe ER ON S.Num_Employe = ER.Num_Employe
JOIN Employe E  ON E.NumSalle = S.NumSalle
JOIN Travailler T ON T.Num_Employe = E.Num_Employe
GROUP BY S.NumSalle, ER.Nom
ORDER BY SUM(T.Nbre_heure) DESC
LIMIT 1;

-- 9. Pour chaque responsable : nom + total d'heures travaillées (en tant qu'employé)
SELECT ER.Nom, SUM(T.Nbre_heure) AS TotalHeures
FROM Employe ER
JOIN Travailler T ON T.Num_Employe = ER.Num_Employe
WHERE ER.Num_Employe IN (SELECT Num_Employe FROM Salle)
GROUP BY ER.Nom;

-- 10. Modifier le responsable d'une salle donnée
UPDATE Salle SET Num_Employe = :nouveau_responsable WHERE NumSalle = :salle;
```

## Exercice 3 : Analyse UML/Merise

**Diagramme de classes**
1. Couverture minimale : `Internationaux (0,N) — Résider — (0,N) Résidence` (seuls les
   internationaux sont concernés par cette association, pas les nationaux).
2. Modèle logique (méthode descendante) : les attributs communs (`id`, `Nom`) descendent dans
   chaque sous-classe ⟹ `NATIONAUX(id, Nom, Ville)` et `INTERNATIONAUX(id, Nom, NumPP)`, plus la
   table de liaison `RESIDER(#id_international, #Pays)`.
3. **Réponse : B** — Nationaux et Internationaux sont des spécialisations de la classe Artiste.
4. **Réponse : A** — un international réside dans plusieurs pays, et un pays héberge plusieurs
   internationaux (l'association ne concerne que la sous-classe Internationaux, pas Artiste en
   général : B et C sont donc incorrectes malgré leur formulation plausible).

**Diagramme de cas d'utilisation**
1. **Réponse : E — Aucune bonne réponse.** Il s'agit en réalité d'un **diagramme de cas
   d'utilisation**, qui ne figure dans aucune des options proposées (piège classique : ne pas
   se précipiter sur l'option la plus proche).
2. **Réponse : A** — la Secrétaire hérite de toutes les capacités de l'Étudiant (S'inscrire,
   Se connecter, Consulter note) et possède en propre « Enregistrer note ».
3. **Réponse : B** — les deux canaux (Internet, SMS) sont des options alternatives, pas
   cumulatives.
4. **Réponse : B** — la relation `<<include>>` signifie que le cas de base (Enregistrer note)
   **exécute obligatoirement** le cas inclus (Se connecter) : pas de connexion, pas
   d'enregistrement possible.

## Dossier 2 : Interrogation des données

```sql
-- 1. Nombre de factures par client en mai 2020
SELECT C.NumClient, C.Nom, COUNT(F.NumFacture) AS NbFactures
FROM Client C JOIN Facture F ON C.NumClient = F.NumClient
WHERE MONTH(F.DateFacture) = 5 AND YEAR(F.DateFacture) = 2020
GROUP BY C.NumClient, C.Nom;

-- 2. Factures avec échéances échues et non réglées
SELECT DISTINCT F.*
FROM Facture F JOIN Echeancier E ON F.NumFacture = E.NumFacture
WHERE E.DateEcheance < CURDATE() AND E.DateReglement IS NULL;

-- 3. Table Dettes
CREATE TABLE Dettes (NumClient INT, Nom VARCHAR(50), MontantDu DECIMAL(12,2));
INSERT INTO Dettes (NumClient, Nom, MontantDu)
SELECT C.NumClient, C.Nom, SUM(E.MontantEcheance)
FROM Client C
JOIN Facture F ON C.NumClient = F.NumClient
JOIN Echeancier E ON F.NumFacture = E.NumFacture
WHERE E.DateEcheance < CURDATE() AND E.DateReglement IS NULL
GROUP BY C.NumClient, C.Nom;

-- 4. Par facture : totaux réglés / non réglés
SELECT F.NumFacture, F.DateFacture, C.Nom,
       SUM(CASE WHEN E.DateReglement IS NOT NULL THEN E.MontantEcheance ELSE 0 END) AS TotalRegle,
       SUM(CASE WHEN E.DateReglement IS NULL THEN E.MontantEcheance ELSE 0 END) AS TotalNonRegle
FROM Facture F
JOIN Client C ON F.NumClient = C.NumClient
JOIN Echeancier E ON F.NumFacture = E.NumFacture
GROUP BY F.NumFacture, F.DateFacture, C.Nom;
```

**Point clé** : la requête 4 illustre l'usage de `SUM(CASE WHEN ... THEN ... ELSE 0 END)` pour
calculer **deux agrégats conditionnels différents dans la même ligne de résultat** — une
alternative à deux requêtes séparées avec `UNION`.
