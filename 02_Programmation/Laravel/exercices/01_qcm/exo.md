# Exercice — QCM Laravel

*Sujet type (révisions Laravel, TD2).*

## Énoncé

1. Quelle est la différence entre Eloquent et Query Builder ?
2. Que fait la méthode `firstOrFail()` ?
3. Quelle commande crée un seeder ?
4. Quelle commande exécute un seeder ?
5. Quelle directive Blade permet d'étendre un layout ?
6. Que retourne la méthode `pluck()` sur un modèle ?
7. Quelle directive Blade inclut une autre vue ?
8. Que fait la méthode `with()` dans une requête Eloquent ?
9. Quelle commande crée un middleware ?
10. Que fait `php artisan storage:link` ?
11. Que fait la méthode `route()` dans Blade ?
12. Que signifie RESTful ?
13. Quelle commande rafraîchit toutes les migrations en les recréant ?
14. Quelle méthode crée un enregistrement et le renvoie ?
15. Que fait `hasMany()` ?
16. Quelle commande annule (rollback) les migrations ?
17. Que permet `nullable()` dans une migration ?
18. Que permet `php artisan make:request StoreBookRequest` ?
19. Quelle méthode/mécanisme permet d'éviter les injections SQL en Eloquent ?
20. Que permet `old('champ')` dans Blade ?
21. Comment Laravel protège-t-il les formulaires contre le CSRF ?
22. Quelle méthode vérifie si un champ est unique dans la base ?
23. Quelle méthode supprime un fichier dans le storage Laravel ?
24. Quel helper génère une URL à partir d'une route nommée ?
25. Quelle méthode permet de récupérer les enregistrements triés par date la plus récente ?

## Corrigé

1. **Eloquent retourne des objets modèles** (instances de classe, avec relations et accesseurs),
   **Query Builder retourne des objets génériques**, plus proches de simples lignes de résultat.
2. **Retourne le premier résultat, ou génère une erreur 404** s'il n'existe pas.
3. **`php artisan make:seeder ProductSeeder`**.
4. **`php artisan db:seed`**.
5. **`@extends('layouts.app')`**.
6. **Une liste de valeurs d'une seule colonne** (pas les modèles complets).
7. **`@include`**.
8. **Charge une relation en une requête groupée** (*eager loading*), pour éviter le problème
   N+1 (une requête SQL par enregistrement dans une boucle).
9. **`php artisan make:middleware CheckUser`**.
10. **Crée un lien symbolique** entre `storage/app/public` et `public/storage`, pour rendre les
    fichiers uploadés accessibles depuis le navigateur.
11. **Génère l'URL d'une route nommée** (plutôt que de coder l'URL en dur dans la vue).
12. **Un style d'architecture basé sur les verbes HTTP** (GET, POST, PUT, DELETE) pour manipuler
    des ressources.
13. **`php artisan migrate:refresh`** — annule toutes les migrations puis les rejoue. *(Nuance :
    `migrate:fresh` supprime directement les tables sans passer par les méthodes `down()` des
    migrations — un résultat proche, mais un mécanisme différent ; à l'oral, préciser lequel des
    deux est demandé si l'énoncé insiste sur "recréer via les migrations" vs "repartir de zéro".)*
14. **`Product::create($data)`** — `save()` s'utilise sur une instance déjà construite, `insert()`
    est une méthode de Query Builder qui ne renvoie pas le modèle créé.
15. **Définit une relation un-à-plusieurs.**
16. **`php artisan migrate:rollback`**.
17. **Permet à la colonne d'accepter des valeurs `NULL`** (sinon, par défaut, une colonne est
    obligatoire).
18. **Crée une classe de validation personnalisée** (*Form Request*), qui centralise les règles
    de validation en dehors du contrôleur.
19. **Les requêtes préparées** — Eloquent et Query Builder lient automatiquement les paramètres
    dès qu'on utilise leurs méthodes normalement (`where()`, `create()`…) ; le risque
    d'injection ne réapparaît que si l'on écrit du SQL brut avec des valeurs concaténées
    manuellement.
20. **Récupère la valeur saisie précédemment par l'utilisateur** — utile pour repréremplir un
    formulaire après un échec de validation, sans tout faire retaper.
21. **Grâce à la directive `@csrf`**, qui insère un jeton vérifié à la soumission du formulaire.
22. **`Rule::unique('table')`**.
23. **`Storage::delete('fichier.txt')`**.
24. **`route()`**.
25. **`latest()`** — trie par `created_at` décroissant par défaut ; pour trier précisément sur
    la date de mise à jour, préciser la colonne : `latest('updated_at')`.

**Point de vigilance** : questions 13 et 16 (`migrate:refresh` vs `migrate:rollback`) sont
souvent confondues — `rollback` annule une volée de migrations sans les rejouer, `refresh`
annule **puis rejoue** toutes les migrations (la base repart propre mais avec la structure
reconstruite, pas juste vidée).
