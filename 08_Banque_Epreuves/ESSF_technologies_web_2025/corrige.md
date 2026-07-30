# Corrigé — Révision Technologies Web (Session 2025)

## Partie 1 — CSS & Frameworks JavaScript
| # | Réponse | Justification |
|---|---|---|
| 1 | b — Cascading Style Sheets | « Feuilles de style en cascade » : les règles CSS s'appliquent selon une logique de priorité/héritage. |
| 2 | a — `display: flex` | Active le modèle Flexbox sur le conteneur. |
| 3 | b — Bootstrap | Son système de grille en 12 colonnes est sa fonctionnalité la plus emblématique. |
| 4 | b — React | Bibliothèque JS pour interfaces utilisateur ; Laravel/Symfony/Django sont des frameworks **serveur** (PHP/Python). |
| 5 | b | Sass/SCSS est un préprocesseur : il ajoute variables, imbrication de sélecteurs et fonctions, puis se **compile** en CSS standard compréhensible par le navigateur. |

## Partie 2 — Serveur Web Local
| # | Réponse | Justification |
|---|---|---|
| 1 | a — WAMP | Regroupe Windows/Apache/MySQL/PHP en un seul environnement local. |
| 2 | b — 80 | Port HTTP standard (443 est réservé au HTTPS, 3306 à MySQL, 21 au FTP). |
| 3 | a — phpMyAdmin | Interface web de gestion MySQL fournie avec WAMP/XAMPP. |
| 4 | a — Linux Apache MySQL PHP | Pile logicielle historique désignant ces quatre composants (LAMP = version Linux de WAMP). |

## Partie 3 — JavaScript
| # | Réponse | Justification |
|---|---|---|
| 1 | a — `push()` | Ajoute un ou plusieurs éléments en fin de tableau ; `pop()`/`shift()`/`unshift()` retirent ou ajoutent en tête. |
| 2 | a — `string` | `typeof` sur une chaîne de caractères renvoie toujours `"string"`. |
| 3 | b — `document.getElementById()` | Méthode DOM standard de sélection par attribut `id`. |
| 4 | b | Enregistre un gestionnaire (callback) déclenché lorsqu'un événement (clic, chargement...) survient sur l'élément. |
| 5 | b | `==` effectue une conversion de type avant comparaison (égalité faible) ; `===` exige type **et** valeur identiques (égalité stricte). |

## Partie 4 — PHP orienté objet & sécurité
| # | Réponse | Justification |
|---|---|---|
| 1 | b — `class` | Mot-clé de déclaration de classe en PHP. |
| 2 | b — `__construct()` | Méthode magique appelée automatiquement à l'instanciation (`new`). |
| 3 | b — `extends` | `implements` sert à l'implémentation d'une interface, pas à l'héritage de classe. |
| 4 | a — `mysqli_real_escape_string()` | Échappe les caractères spéciaux dans une chaîne avant insertion dans une requête SQL (mysqli) ; `strip_tags()`/`htmlentities()` protègent contre le XSS, pas l'injection SQL. |
| 5 | b — Cross-Site Scripting | Faille permettant d'injecter du code (souvent JavaScript) exécuté dans le navigateur des autres utilisateurs. |
