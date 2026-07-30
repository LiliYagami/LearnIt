# Corrigé — Épreuve Laravel QCM

| # | Réponse | Note |
|---|---|---|
| 1 | b | Eloquent (ORM) hydrate des objets modèles ; Query Builder retourne des tableaux/collections bruts. |
| 2 | b | Lève une `ModelNotFoundException` (→ 404) si rien n'est trouvé, contrairement à `first()` qui renvoie `null`. |
| 3 | c — `make:seeder ProductSeeder` | |
| 4 | c — `db:seed` | |
| 5 | b — `@extends('layouts.app')` | |
| 6 | b | Extrait les valeurs d'une seule colonne sous forme de collection simple. |
| 7 | c — `@include` | `@extends`/`@yield`/`@section` gèrent l'héritage de layout, pas l'inclusion de sous-vue. |
| 8 | b | `with()` = *eager loading*, charge une relation en une requête au lieu d'une par ligne (problème N+1). |
| 9 | b — `make:middleware CheckUser` | |
| 10 | b | Rend accessibles publiquement les fichiers stockés dans `storage/app/public`. |
| 11 | b | Génère l'URL correspondant à une route déclarée avec un nom (`->name()`). |
| 12 | b | REST s'appuie sur les verbes HTTP standards pour manipuler des ressources. |
| 13 | c — `migrate:refresh` | Correspond littéralement à « rafraîchir » (rollback puis re-migration) ; `migrate:fresh` va plus loin en supprimant directement toutes les tables sans exécuter les `down()`. |
| 14 | b — `Product::create($data)` | Insère et renvoie l'instance du modèle créé (contrairement à `insert()`, qui ne renvoie pas de modèle). |
| 15 | b | Relation un-à-plusieurs (ex. un auteur a plusieurs livres). |
| 16 | a — `migrate:rollback` | |
| 17 | c | Autorise `NULL` sur la colonne (sinon `NOT NULL` par défaut). |
| 18 | c | Une *Form Request* Laravel encapsule les règles de validation d'une requête. |
| 19 | c — Requête préparée | Eloquent utilise PDO avec liaison de paramètres (requêtes préparées) en interne, ce qui protège nativement des injections SQL. |
| 20 | b | Repeuple un champ de formulaire avec la valeur précédemment saisie après un échec de validation. |
| 21 | c — `@csrf` | Génère un champ caché contenant un jeton vérifié à la soumission. |
| 22 | c — `Rule::unique('table')` | Règle de validation Laravel pour l'unicité en base. |
| 23 | b — `Storage::delete('fichier.txt')` | API de fichiers Laravel (abstraction du système de fichiers). |
| 24 | b — `route()` | |
| 25 | a — `latest()` | Trie par défaut sur `created_at` décroissant (paramétrable, ex. `latest('updated_at')`). |

**Point clé transversal** : ce QCM teste surtout la connaissance des **commandes Artisan** et de
la syntaxe **Eloquent/Blade** — la logique sous-jacente (ORM, MVC, validation, CSRF) reste la
même que dans n'importe quel framework PHP moderne.
