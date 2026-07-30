# Épreuve Pratique Professionnelle — PHP/MySQL : Gestion des inscriptions sportives

*Source : `Epreuve/PDFs/ÉPREUVES DE PRATIQUE PROFESSIONNELLE - PHP_MySQL.pdf`
(proposé par Dr ZOTCHI Giovani) — Durée : 2h00 — À composer sur papier.*

## Titre : Gestion des inscriptions aux compétitions sportives inter-lycées

### Contexte professionnel

Dans le cadre de l'organisation des **compétitions sportives inter-lycées** au Bénin, le comité
d'organisation souhaite mettre en place un petit système web pour enregistrer les participants.

L'application doit permettre :
- L'inscription d'un élève (nom, prénom, date de naissance, établissement, discipline
  sportive, photo).
- L'affichage de la liste des participants.
- La modification et la suppression d'un participant.

Vous êtes chargé(e) de concevoir la partie technique de l'application, de la création de la
base de données à l'écriture des scripts PHP, en passant par la conception du formulaire HTML.

**Formulaire à compléter (donné aux candidats)** — champs : Nom, Prénom, Date de naissance
(jj/mm/aaaa), Établissement, Discipline, Photo (sélection de fichier).

## Questions

### 1. Base de données
1.1. Écrire la requête SQL pour créer la base de données `sport_lycee`.
1.2. Écrire la requête SQL pour créer la table `participants` avec les champs suivants :
   - `id` (clé primaire, auto-incrément)
   - `nom` (texte 100 caractères)
   - `prenom` (texte 100 caractères)
   - `date_naissance` (date)
   - `etablissement` (texte 150 caractères)
   - `discipline` (texte 100 caractères)
   - `photo` (texte 255 caractères, pour stocker le nom du fichier)

### 2. Requêtes SQL
2.1. Écrire la requête pour insérer un participant nommé « Kouassi » « Jean », né le
   `2005-06-12`, établissement « Lycée Technique de Cotonou », discipline « Football », photo
   « jean.jpg ».
2.2. Écrire la requête pour afficher tous les participants.
2.3. Écrire la requête pour afficher uniquement les participants de la discipline
   « Basketball ».
2.4. Écrire la requête pour modifier la discipline de « Kouassi Jean » en « Handball ».
2.5. Écrire la requête pour supprimer le participant « Kouassi Jean ».

### 3. PHP – Connexion à la base
3.1. Écrire le fichier `connexion.php` pour se connecter à la base `sport_lycee` avec
   l'utilisateur `root` et mot de passe vide (`""`) en utilisant **PDO**.

### 4. PHP – Traitement du formulaire
4.1. Écrire le fichier `traitement.php` qui récupère les données envoyées par le formulaire et
   les insère dans la table `participants`.
4.2. Ajouter dans le script la gestion de l'upload de la photo, en la stockant dans un dossier
   `uploads/` et en enregistrant son nom dans la base.

### 5. PHP – Affichage
5.1. Écrire le code HTML pour afficher ce formulaire.
5.2. Écrire le code PHP pour afficher dans un tableau HTML la liste des participants avec
   leurs photos.
5.3. Ajouter un bouton **Modifier** et un bouton **Supprimer** sur chaque ligne.

### 6. Statistiques
6.1. Proposer une requête SQL pour afficher le nombre total de participants par discipline.
6.2. Écrire une requête SQL pour afficher la liste des établissements distincts enregistrés
   dans la base.

## Critères d'évaluation (sur 20 points)

| Critère | Points |
|---|---|
| Création correcte de la base et des tables | 3 |
| Requêtes SQL (insertion, sélection, mise à jour, suppression) | 4 |
| Fichier `connexion.php` fonctionnel | 2 |
| Code HTML + Script `traitement.php` (insertion + upload photo) | 4 |
| Script affichage des participants | 3 |
| Autres (requêtes avancées) | 2 |
| Clarté, structure et commentaires du code | 2 |
| **Total** | **20** |
