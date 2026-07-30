# QCM Développement Web (HTML / CSS / PHP / JavaScript)

*Source : `Epreuve/G16/epreuve_qcm_developpement_web.pdf` — extraits d'un document de 8 pages
(pages 2, 3, 5, 6, 7, 8), numérotation d'origine conservée (questions 6 à 40).*

6. Trouver l'intrus : a) `<ul>` b) `<li>` c) `<a>` d) `<div>` e) `<img>` f) `<span>`
7. Attribut indiquant la destination d'un lien : a) `class` b) `href` c) `src` d) `link`
8. Propriété appliquant une largeur de 100% moins 50px : a) `width: auto - 50px;`
   b) `width: 100%- 50px;` c) `width: calc(100% - 50px);` d) `width: #captain.flam;`
9. Comment faire qu'une `div` prenne toute la largeur disponible ? a) `width:100%;padding:10%;`
   b) `min-width:100%;` c) `width:80%;padding:10%;` d) c'est automatique, rien à spécifier
10. `position: relative` : a) positionne par rapport à un autre élément repère b) positionne par
    rapport aux limites du parent c) décale l'élément par rapport à sa position normale, en
    flux d) applique la relativité générale à la mise en page
11. Élément en `position: absolute` avec `left: 100px` se place à : a) 100px du bord de la
    fenêtre b) 100px du bord de `<html>` c) 100px du bord de `<body>` d) 100px du bord de son
    parent e) 100px du bord de son plus proche ancêtre positionné
12. Charger une feuille de style uniquement en format paysage : a) `size="landscape"`
    b) `media="screen" size="landscape"` c) `media="landscape"` d) `media="(orientation:
    landscape)"`
13. `a:active {color: red;}` s'applique à : a) liens vers des pages mises à jour régulièrement
    b) lien vers la page en cours c) n'importe quel lien, au moment où on clique dessus d)
    n'importe quel lien, au survol
14. Fonction retournant la longueur d'une chaîne : a) `strlen` b) `strlength` c) `length`
    d) `substr`
15. `$tableau = Array('chaton','ornithorynque','dauphin');` — accès au premier élément :
    a) `$tableau[1]` b) `$tableau[0]` c) `$tableau{0}` d) `$tableau.get(1)`
16. Vérifier l'égalité de `$a` et `$b` : a) `$a = $b` b) `$a == $b` c) `$a != $b`
    d) `if($a,$b)`
17. Utilité de l'opérateur `||` : a) toutes les conditions réalisées b) une seule condition
    réalisée c) au moins une condition réalisée
18. `for ($i=0 ; $i<=3 ; $i++) { echo $i; }` : exécutée a) 2 fois b) 3 fois c) 4 fois
19. `$a = 4;` — quelle instruction affiche `4 = quatre` ? a) `echo '$a = quatre';`
    b) `echo '$a = 2+2';` c) `echo "$a = quatre";`
20. Méthode à privilégier pour l'envoi d'informations sensibles par formulaire : a) `get`
    b) `mailto` c) `post` d) `secret`
21. Fonction retournant le nombre de secondes depuis le 1ᵉʳ janvier 1970 : a) `time`
    b) `timestamp` c) `mktime` d) `microtime`
22. Ouvrir un fichier en écriture pour **ajouter** des données à la fin : a) `fopen("f","r+")`
    b) `fopen("f","w")` c) `fopen("f","a")`
23. Fonction retirant un élément de la **fin** d'un tableau : a) `array_splice()`
    b) `array_pop()` c) `array_pad()` d) `array_shift()`
24. Fonction envoyant des en-têtes HTTP avant le contenu : a) `parse_url()` b) `http_post()`
    c) `header()`
25. Séparateurs de la méthode GET pour ajouter des données à l'URL : a) `?` puis `%`
    b) `%` puis `&` c) `?` puis `&` d) `%` puis `;`
26. Créer une session utilisable via des variables de session : a) `init_session()`
    b) `var_session()` c) `session_start()` d) `session()`
27. Obtenir l'identifiant unique d'une session : a) `get_session()` b) `session_id()`
    c) `$_SESSION["ID"]` d) `$_SESSION["ID_PHP"]`
28. `array_pop()` : a) retourne le premier élément sans le supprimer b) retourne le dernier sans
    le supprimer c) retourne le dernier et le supprime d) retourne le premier et le supprime
29. `continue` dans une boucle `for`/`foreach` : a) sort de la boucle b) poursuit malgré une
    erreur c) passe à l'itération suivante d) n'existe pas en PHP
30. Préciser le script lancé par le bouton submit : a) `<form type="page.php">`
    b) `<form action="page.php">` c) `<form script="page.php">` d) `<form submit="page.php">`
31. Tableau contenant les cookies du visiteur : a) `$SETCOOKIE` b) `$COOKIES`
    c) `$HTTP_COOKIES` d) `$_COOKIE` e) `$HTTP_COOKIES_VARS`
32. Fonction lisant le résultat d'une ressource MySQL de `mysql_query()` : a) `mysql_fetch_row()`
    b) `mysql_data_seek()` c) `mysql_affected_rows()`
33. Fonction effaçant un fichier : a) `delete()` b) `unlink()` c) `remove()` d) `clearfile()`
34. Trier un tableau en ordre inverse : a) `$tableau = ksort($tableau);` b) `ksort($tableau)`
    c) `$tableau = rsort($tableau);` d) `rsort($tableau);`
35. Syntaxe correcte : a) `if (a != 2) { }` b) `if a != 2 { }` c) `if (a <> 2) { }`
    d) `if a <> 2 { }`
36. Dans un fichier JavaScript externe (`.js`), il faut : a) entourer le code de `<script>`
    b) préciser l'encodage via `@charset` c) échapper les caractères spéciaux (X)HTML
    d) aucune des réponses précédentes
37. Lequel de ces événements n'existe pas ? a) `blur` b) `load` c) `mouseclick` d) `mouseout`
38. Quelle méthode n'existe pas dans le DOM ? a) `getElementsByClassName`
    b) `getElementsByTagName` c) `getElementsByAttribute` d) `getElementById`
39. `var iNum = 12; iNum %= 2;` — valeur finale de `iNum` ? a) 6 b) 14 c) 0.12 d) 0 e) 10
40. Méthode pour comparer deux chaînes en JavaScript : a) `charAt()` b) `charCodeAt()`
    c) `indexOf()` d) `localeCompare()`
