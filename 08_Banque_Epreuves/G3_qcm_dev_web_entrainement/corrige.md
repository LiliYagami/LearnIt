# Corrigé — Entraînement Développement Web

## Activité 1

| # | Réponse | Note |
|---|---|---|
| 1 | c — action | Attribut définissant l'URL de traitement du formulaire. |
| 2 | d | POST transmet les données dans le **corps** de la requête HTTP (invisibles dans l'URL). |
| 3 | b — `$_POST` | Superglobale PHP dédiée aux données postées. |
| 4 | b | API historique `mysql_*` — **supprimée de PHP depuis PHP 7**, voir `02_Programmation/PHP_MySQL` pour l'équivalent moderne `mysqli_*`. |
| 5 | a — GET | Verbe REST standard pour une lecture de ressource (idempotent, sans effet de bord). |
| 6 | a, b — XML, JSON | Les deux formats d'échange standards d'une API REST. |
| 7 | c — PhpMyAdmin | Interface web d'administration MySQL écrite en PHP. |
| 8 | a — Un navigateur | Logiciel client HTTP pour accéder aux ressources web. |
| 9 | d — HTML | Langage de structuration de base de toute page web. |
| 10 | `<ol>`→c (liste ordonnée) · `<li>`→a (élément de liste) · `<select>`→b (liste à choix) | |

## Activité 2

| # | Réponse | Note |
|---|---|---|
| 1 | b — `&` | Sépare les paires clé=valeur dans une query string (`?a=1&b=2`). |
| 2 | a — `$_GET['nom_de_variable']` | Syntaxe correcte d'accès à une superglobale PHP (clé entre guillemets). |
| 3 | c | GET expose les données dans l'URL (visibles, taille limitée) ; POST les transmet dans le corps de la requête. |
| 4 | a — Boutons radio | Sélection exclusive parmi plusieurs options. |
| 5 | b — `name=` | L'attribut `name` détermine la clé sous laquelle la valeur du champ est transmise et récupérée côté serveur. |
| 6 | b — crochets `[]` | Un `<select multiple>` ou un groupe de cases à cocher partageant un nom doit utiliser `nom[]` pour recevoir un tableau de valeurs côté PHP. |
| 7 | a — Boutons radio | (Confirme la question 4.) |
| 8 | c — `SELECT` | Balise HTML de liste déroulante. |
| 9 | b — `$_SERVER[PHP_SELF]` | Syntaxe correcte avec l'underscore de la superglobale `$_SERVER` (l'option a, sans underscore, n'existe pas en PHP). |
| 10 | b | `nl2br()` doit s'appliquer **au moment de l'affichage** (page réceptrice), pour convertir les retours à la ligne du texte stocké en balises `<br>` visibles en HTML. |
