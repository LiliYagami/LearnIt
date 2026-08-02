# Laravel

> Module hors périmètre officiel de l'épreuve SIL (`Cours_Complet_SIL_Officiel.pdf` ne couvre
> que PHP/MySQL en `mysqli` brut, voir `02_Programmation/PHP_MySQL`). Laravel est un framework
> PHP orienté MVC, ajouté ici depuis des sujets de formation complémentaire (`Epreuve/G11`,
> `Epreuve/G18`) — utile en développement professionnel, mais à traiter comme un module
> **séparé** de la révision d'examen, pas comme une extension de `PHP_MySQL`.

## 1. Structure et outils de base

- **Artisan** : l'interface en ligne de commande de Laravel — génère du code, exécute des
  migrations, lance le serveur de développement (`php artisan serve`).
- **MVC** : les contrôleurs (Controllers) reçoivent les requêtes, les modèles (Models,
  Eloquent) représentent les données, les vues (Blade) génèrent le HTML.
- **Routing** : les routes (`routes/web.php`) associent une URL et une méthode HTTP à une
  action d'un contrôleur.

## 2. Eloquent ORM vs Query Builder

| | Eloquent | Query Builder |
|---|---|---|
| Retour | Objets **modèles** (instances de classe, avec relations/accessors) | Objets génériques (proches de tableaux) |
| Usage | `Product::where('prix', '>', 100)->get()` | `DB::table('products')->where('prix', '>', 100)->get()` |
| Style | Orienté objet, une classe par table | Fluent, plus proche du SQL |

**Méthodes Eloquent courantes** :
- `Model::create($data)` — crée un enregistrement et le renvoie.
- `Model::find($id)` / `firstOrFail()` — récupère un enregistrement, ou déclenche une erreur
  404 si `firstOrFail()` ne trouve rien.
- `pluck('colonne')` — renvoie la liste des valeurs d'une seule colonne (pas les modèles
  complets).
- `with('relation')` — **eager loading** : charge une relation en une requête groupée, pour
  éviter le problème dit **N+1** (une requête par enregistrement de la boucle).
- `latest()` — trie par date décroissante (`created_at` par défaut ; passer `latest('updated_at')`
  pour trier sur une autre colonne).

## 3. Migrations et seeders

- **Migration** : fichier PHP versionné qui décrit la structure d'une table (création,
  modification). `nullable()` sur une colonne autorise les valeurs `NULL`.
- Commandes : `php artisan migrate` (exécuter), `php artisan migrate:rollback` (annuler la
  dernière volée), `php artisan migrate:refresh` (annule puis rejoue toutes les migrations),
  `php artisan migrate:fresh` (supprime toutes les tables puis rejoue les migrations, sans
  passer par les `down()`).
- **Seeder** : peuple la base de données avec des données de test.
  `php artisan make:seeder ProductSeeder` (créer), `php artisan db:seed` (exécuter).

## 4. Relations Eloquent

- `hasMany()` : relation **un-à-plusieurs** (ex. un auteur a plusieurs livres).
- `belongsTo()` : le sens inverse (un livre appartient à un auteur).
- `belongsToMany()` : relation **plusieurs-à-plusieurs**, via une table pivot.

## 5. Blade (moteur de templates)

| Directive | Rôle |
|---|---|
| `@extends('layouts.app')` | étendre un layout parent |
| `@section` / `@yield` | définir / afficher une section de contenu |
| `@include('partial')` | inclure une vue partielle |
| `@csrf` | insère un jeton anti-CSRF dans un formulaire — protection intégrée contre la
  falsification de requête inter-site |
| `route('nom.route')` | génère l'URL d'une route **nommée** (plutôt que de coder l'URL en dur) |
| `old('champ')` | récupère la valeur saisie précédemment par l'utilisateur, après un échec de
  validation — évite de faire tout retaper un formulaire |

## 6. Validation et sécurité

- `php artisan make:request StoreBookRequest` : crée une classe de **validation personnalisée**
  (*Form Request*), qui centralise les règles de validation hors du contrôleur.
- `Rule::unique('table')` : règle de validation qui vérifie l'unicité d'une valeur en base.
- Contre les injections SQL : Eloquent et le Query Builder utilisent des **requêtes préparées**
  (paramètres liés) en interne dès qu'on utilise leurs méthodes normalement — le risque
  réapparaît seulement si l'on écrit du SQL brut avec des valeurs concaténées.

## 7. Fichiers (Storage)

- `Storage::delete('fichier.txt')` : supprime un fichier du stockage Laravel.
- `php artisan storage:link` : crée un lien symbolique entre `storage/app/public` (stockage réel)
  et `public/storage` (accessible depuis le navigateur) — indispensable pour servir les fichiers
  uploadés (images, documents).

## 8. API et architecture REST

**RESTful** : style d'architecture où chaque ressource est manipulée via les verbes HTTP
standards — `GET` (lire), `POST` (créer), `PUT`/`PATCH` (modifier), `DELETE` (supprimer).

## Ressources
- `Epreuve/G11/Epreuve_Laravel_SIL_TD2_QCM.pdf` — QCM de 25 questions (Eloquent, artisan, Blade,
  validation, storage), sans corrigé officiel : source principale de ce cours, réponses
  construites et vérifiées — voir `exercices/01_qcm`.
- `Epreuve/G18/Epreuve_Laravel_TD2_Projet_CRUD.pdf` — 3 sujets de projet CRUD complets
  (bibliothèque numérique, GED, location de véhicules) : source de `exercices/02_crud_projet`.
- `02_Programmation/PHP_MySQL/` — bases du langage PHP (variables, superglobales…), prérequises
  avant d'aborder Laravel.
