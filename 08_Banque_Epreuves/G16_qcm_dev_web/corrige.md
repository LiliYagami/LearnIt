# Corrigé — QCM Développement Web

| # | Réponse | Justification |
|---|---|---|
| 6 | e — `<img>` | Seul élément **auto-fermant** (sans balise fermante) parmi la liste. |
| 7 | b — `href` | |
| 8 | c — `calc(100% - 50px)` | Seule syntaxe CSS valide pour un calcul mixte pourcentage/pixels. |
| 9 | d | Un `<div>` est un élément de bloc : il occupe 100 % de la largeur de son parent par défaut, sans qu'il soit nécessaire de le préciser. |
| 10 | c | `relative` décale l'élément par rapport à sa position normale, tout en conservant sa place dans le flux (contrairement à `absolute`). |
| 11 | e | Un élément `absolute` se positionne par rapport à son plus proche ancêtre **positionné** (`relative`/`absolute`/`fixed`), ou à défaut à l'élément racine. |
| 12 | d — `media="(orientation: landscape)"` | Media query CSS3 correcte ; `size`/`media="landscape"` seuls ne sont pas des syntaxes valides. |
| 13 | c | `:active` s'applique **pendant le clic**, quel que soit le lien. |
| 14 | a — `strlen` | |
| 15 | b — `$tableau[0]` | Les tableaux PHP sont indexés à partir de 0. |
| 16 | b — `$a == $b` | `=` est une affectation, `==` un test d'égalité. |
| 17 | c | `||` = OU logique : vrai si au moins une condition est vraie. |
| 18 | c — 4 fois | `$i` prend les valeurs 0, 1, 2, 3 (la boucle s'arrête quand `$i<=3` devient faux, soit à `$i=4`). |
| 19 | c | Les guillemets doubles interpolent les variables PHP (`"$a = quatre"` affiche `4 = quatre`) ; les guillemets simples ne le font pas. |
| 20 | c — `post` | Les données ne sont pas exposées dans l'URL (contrairement à `get`). |
| 21 | a — `time()` | |
| 22 | c — `fopen("fichier","a")` | Le mode `a` (*append*) ajoute à la fin sans écraser le contenu existant (contrairement à `w`). |
| 23 | b — `array_pop()` | Retire et retourne le **dernier** élément (`array_shift()` fait l'équivalent pour le premier). |
| 24 | c — `header()` | Doit être appelée avant tout affichage HTML. |
| 25 | c | `?` sépare l'URL de la query string, `&` sépare les paires clé=valeur entre elles. |
| 26 | c — `session_start()` | |
| 27 | b — `session_id()` | |
| 28 | c | `array_pop()` retourne **et supprime** le dernier élément (contrairement à un simple accès en lecture). |
| 29 | c | `continue` saute directement à l'itération suivante de la boucle. |
| 30 | b — `<form action="page.php">` | |
| 31 | d — `$_COOKIE` | Superglobale PHP dédiée. |
| 32 | a — `mysql_fetch_row()` | Récupère une ligne du résultat sous forme de tableau indexé *(API `mysql_*`, dépréciée depuis PHP 7 — voir `02_Programmation/PHP_MySQL` pour l'équivalent `mysqli_*`)*. |
| 33 | b — `unlink()` | |
| 34 | d — `rsort($tableau);` | `rsort()` trie **par référence** et renvoie un booléen (pas le tableau) : l'écrire `$tableau = rsort($tableau);` écraserait `$tableau` avec `true`/`false` — piège classique. `ksort()` trie par **clé**, pas en ordre inverse de valeur : hors sujet ici. |
| 35 | a — `if (a != 2) { }` | Les parenthèses sont obligatoires autour de la condition (élimine b et d) ; `!=` est l'opérateur de différence universel (valide en PHP et en JS, contrairement à `<>`, absent de JavaScript). |
| 36 | d | Un fichier `.js` externe ne contient **que** du JavaScript brut : pas de balises `<script>`, pas de `@charset` (règle CSS), pas d'échappement HTML. |
| 37 | c — `mouseclick` | L'événement standard s'appelle `click`, pas `mouseclick`. |
| 38 | c — `getElementsByAttribute` | N'existe pas nativement dans le DOM (contrairement aux trois autres). |
| 39 | d — 0 | `12 % 2 = 0` (12 est divisible par 2 sans reste). |
| 40 | d — `localeCompare()` | Compare deux chaînes selon l'ordre alphabétique local (`charAt`/`charCodeAt`/`indexOf` ne comparent pas deux chaînes entre elles). |
