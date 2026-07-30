# Corrigé — ESSF EPP QCM (Session 2025)

## HTML 5
| # | Réponse | Justification |
|---|---|---|
| 1 | a — `<h1>` | Titre de plus haut niveau sémantique d'une page. |
| 2 | a — `<input>` | `<textarea>` sert au texte multi-lignes, `<select>` aux listes déroulantes. |
| 3 | b — `<img src="mon-image.jpg" alt="Une image">` | `<img>` est une balise auto-fermante (pas de balise fermante `</img>`), l'attribut source est `src`, pas `href`. |
| 4 | a — `<video>` | Balise HTML5 native pour la vidéo. |
| 5 | a — `<a href="documents/travaux/cible.html">` | Chemin relatif depuis `c:\site\` (dossier de `source.html`) vers le sous-dossier `documents\travaux\`. |
| 6 | c — `c:\cible.html` | `../` remonte d'un niveau depuis `c:\site\`, soit `c:\` (parent de `site`). |

## PHP
| # | Réponse | Justification |
|---|---|---|
| 7 | c — `3.7` | Addition de deux flottants ; PHP affiche `.` comme séparateur décimal (jamais `,`). |
| 8 | d — `42` | L'opérateur `.` concatène des chaînes : `"4"."2"` = `"42"` (pas d'addition numérique). |

## CSS
| # | Réponse | Justification |
|---|---|---|
| 9 | a — `width` | `height` gère la hauteur, `margin` l'espace externe. |
| 10 | a — `font-family` | `font-size` gère la taille, pas la police elle-même. |
| 11 | a — `background-color` | `color` affecte le texte, pas l'arrière-plan. |
| 12 | d | `include` émet un simple **avertissement** (le script continue) si le fichier est introuvable ; `require` provoque une **erreur fatale** (arrêt du script). |
| 13 | c — `.` | `+` est l'addition arithmétique en PHP, pas la concaténation. |
| 14 | b — `strlen()` | Fonction native PHP de longueur de chaîne. |

## MySQL
| # | Réponse | Justification |
|---|---|---|
| 1 | c — `mysql_connect()` | Fonction historique de connexion (dépréciée/supprimée depuis PHP 7 au profit de `mysqli_connect()`, mais c'est la réponse attendue par l'énoncé). |
| 2 | b — phpMyAdmin | Interface web d'administration MySQL la plus répandue. |
| 3 | a, b, c, d | Les quatre questions sont pertinentes en amont de la conception d'une base : résultats attendus, données nécessaires, non-redondance/liens, exploitation. |
| 4 | b — Mysqldump | Utilitaire standard d'export/sauvegarde ; `Mysqlimport` sert à l'import, `Myisamcheck` à la vérification de tables MyISAM. |

## JavaScript
| # | Réponse | Justification |
|---|---|---|
| 1 | d — `localeCompare()` | Compare deux chaînes selon l'ordre alphabétique local ; les autres méthodes portent sur des caractères isolés ou une recherche de sous-chaîne. |
| 2 | c — `mouseclick` | L'événement standard est `click` (ou `dblclick`), `mouseclick` n'existe pas. |
| 3 | e — apostrophes ou guillemets, peu d'importance | En JavaScript, `'texte'` et `"texte"` sont strictement équivalents. |
| 4 | c — `for(j=0;j<=10;j++)` | Syntaxe complète et valide : initialisation, condition, incrément. |
| 5 | d — `if (x != 7)` | `!=` est l'opérateur d'inégalité en JavaScript (`<>` n'existe pas dans ce langage). |
