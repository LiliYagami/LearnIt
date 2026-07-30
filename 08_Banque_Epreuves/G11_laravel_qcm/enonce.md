# Épreuve Laravel — QCM

*Source : `Epreuve/G11/Epreuve_Laravel_SIL_TD2_QCM.pdf`. Hors périmètre actuel des modules
LearnIt (`PHP_MySQL` enseigne du PHP natif, pas Laravel) — conservé tel quel dans la banque
d'épreuves, à titre de sujet réel rencontré.*

1. Différence entre Eloquent et Query Builder ? a) aucune différence b) Eloquent retourne des
   objets modèles, Query Builder retourne des tableaux c) Query Builder est plus lent
   qu'Eloquent d) Eloquent n'utilise pas PDO
2. Que fait `firstOrFail()` ? a) retourne tous les résultats b) retourne le premier résultat ou
   génère une erreur 404 c) retourne `null` si aucun résultat d) supprime le premier résultat
3. Commande pour créer un seeder : a) `php artisan make:seed` b) `php artisan create:seeder
   ProductSeeder` c) `php artisan make:seeder ProductSeeder` d) `php artisan db:seed
   ProductSeeder`
4. Commande pour exécuter un seeder : a) `php artisan run:seeder` b) `php artisan seeder:run`
   c) `php artisan db:seed` d) `php artisan migrate:seed`
5. Directive Blade pour étendre un layout : a) `@use('layouts.app')` b) `@extends('layouts.app')`
   c) `@layout('layouts.app')` d) `@template('layouts.app')`
6. Que retourne `pluck()` sur un modèle ? a) tous les enregistrements en collection de modèles
   b) une liste de valeurs d'une colonne spécifique c) la première ligne de la table d) un
   tableau associatif clé-valeur automatique
7. Directive Blade qui inclut une autre vue : a) `@extends` b) `@section` c) `@include`
   d) `@yield`
8. Que fait `with()` dans une requête Eloquent ? a) ajoute des colonnes au SELECT b) charge une
   relation pour éviter le N+1 c) exécute une requête AJAX d) fait un `groupBy` automatique
9. Commande pour créer un middleware : a) `php artisan make:provider CheckUser` b) `php artisan
   make:middleware CheckUser` c) `php artisan middleware:make CheckUser` d) `php artisan
   create:middleware CheckUser`
10. Que fait `php artisan storage:link` ? a) supprime le dossier storage b) crée un lien
    symbolique entre `storage/app/public` et `public/storage` c) télécharge un fichier depuis le
    storage d) synchronise les assets vers un CDN
11. Que fait la méthode `route()` dans Blade ? a) génère un lien absolu sans nom de route
    b) génère l'URL d'une route nommée c) déclare une route dans Blade d) exécute une route
    directement
12. Que signifie RESTful ? a) une méthode de cryptage d'API b) un style d'architecture basé sur
    les verbes HTTP (GET/POST/PUT/DELETE) c) une commande artisan spéciale d) un type de modèle
    Laravel
13. Commande qui rafraîchit toutes les migrations en les recréant : a) `migrate:reset`
    b) `migrate:rollback` c) `migrate:refresh` d) `migrate:fresh`
14. Méthode qui crée un enregistrement et le renvoie : a) `Product::insert($data)`
    b) `Product::create($data)` c) `Product::update($data)` d) `Product::save($data)`
15. Que fait `hasMany()` ? a) relation plusieurs-à-plusieurs b) relation un-à-plusieurs
    c) relation un-à-un d) relation polymorphe uniquement
16. Commande de rollback des migrations : a) `migrate:rollback` b) `migrate:reverse`
    c) `rollback:migration` d) `down:migration`
17. Que permet `nullable()` dans une migration ? a) ajouter une clé étrangère b) rendre un champ
    obligatoire c) permettre les valeurs nulles sur la colonne d) supprimer les champs
    automatiquement
18. Que permet `php artisan make:request StoreBookRequest` ? a) créer une migration b) créer une
    vue de formulaire c) créer une classe de validation personnalisée d) créer une route
    RESTful automatique
19. Méthode évitant les injections SQL en Eloquent : a) `selectRaw()` b) `bindValues()`
    c) requête préparée d) l'utilisation d'Eloquent directement
20. Que permet `old('champ')` dans Blade ? a) afficher une ancienne version d'un fichier
    b) récupérer la valeur saisie précédemment par l'utilisateur c) recharger une ancienne page
    d) réinitialiser un formulaire
21. Comment Laravel protège-t-il les formulaires contre le CSRF ? a) hash dans l'URL b) session
    utilisateur c) directive `@csrf` d) cryptage des champs input
22. Méthode pour vérifier qu'un champ est unique en base : a) `unique('table')`
    b) `validateUnique('column')` c) `Rule::unique('table')` d) `Eloquent::check('unique')`
23. Méthode qui supprime un fichier dans le storage Laravel : a) `File::remove()`
    b) `Storage::delete('fichier.txt')` c) `unlink('fichier.txt')` d) `Storage::erase()`
24. Helper Laravel générant une URL à partir d'une route nommée : a) `generate_url()`
    b) `route()` c) `url()` d) `link_to()`
25. Méthode pour récupérer les enregistrements mis à jour récemment : a) `latest()`
    b) `updated_at()->get()` c) `whereUpdatedAt()` d) `recent()`
