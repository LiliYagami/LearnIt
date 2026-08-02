# PHP / MySQL — Épreuve Pratique Professionnelle (PRF 2142 / IRX 2134)

> EPP : développement web dynamique complet — base MySQL, script de connexion réutilisable,
> formulaires HTML/PHP en POST, restitution en tableau, navigation par cadres.

## 1. Syntaxe de base

Un script PHP s'ouvre avec `<?php` et se ferme avec `?>` (la fermeture est facultative en fin de
fichier pur PHP). Il peut s'insérer n'importe où dans du HTML.

```php
<?php
echo "Hello Word";       // affiche du texte
// commentaire sur une ligne
# autre syntaxe de commentaire sur une ligne
/* commentaire
   sur plusieurs lignes */
?>
```

Raccourci d'affichage : `<?= $valeur ?>` équivaut à `<?php echo $valeur; ?>` — pratique pour
insérer une valeur PHP au milieu de HTML sans rouvrir un bloc `echo`.

## 2. Variables, types et opérateurs

- Une variable commence par `$`, n'a pas de type déclaré (`$my_variable = "Some text";`) et son
  type se déduit de la valeur assignée (chaîne, entier, flottant, booléen, tableau…).
- Concaténation de chaînes : l'opérateur `.` (et `.=` pour concaténer-et-réassigner).
- Opérateurs logiques : `&&`/`AND` et `||`/`OR` sont équivalents en résultat, mais **`AND`/`OR`
  ont une priorité plus faible** que `&&`/`||` — préférer les symboles dans les conditions pour
  éviter les surprises de précédence.

## 3. Chaînes et nombres — fonctions courantes

```php
$firstName = "Tech ";
$firstName .= "reagan";

strtolower($firstName);   // "tech reagan"
strtoupper($firstName);   // "TECH REAGAN"
ucfirst($firstName);      // "Tech reagan"
ucwords($firstName);      // "Tech Reagan"
strlen($firstName);       // longueur de la chaîne
trim("  reagan  ");       // supprime les espaces en début/fin
str_replace("Tech", "Ekhameye", $firstName);
```

```php
abs(-8); pow(2, 4); sqrt(25); fmod(10, 7);   // valeur absolue, puissance, racine, modulo flottant
rand(); rand(1, 5);                          // aléatoire (sans borne / borné)
round(4.15); ceil(4.15); floor(4.15);        // arrondi, arrondi sup., arrondi inf.
```

## 4. Tableaux

```php
$colors = ["red", "blue", "green"];   // syntaxe courte
$fruits = array("Apple", "Banane");   // syntaxe historique, équivalente

echo "<pre>";
var_dump($colors);   // inspection détaillée (type + valeur de chaque élément)
// print_r($colors); // affichage plus lisible, sans le détail des types
echo "</pre>";
```

## 5. Superglobales

| Superglobale | Contenu |
|---|---|
| `$_GET` | paramètres transmis dans l'URL (formulaire `method="get"` ou `?cle=valeur`) |
| `$_POST` | données transmises dans le corps de la requête (formulaire `method="post"`) |
| `$_REQUEST` | fusion de `$_GET` + `$_POST` (+ `$_COOKIE`) — à éviter en pratique, préférer `$_GET`/`$_POST` explicitement |
| `$_COOKIE` | cookies envoyés par le navigateur ; `setcookie($nom, $valeur, $expiration)` en écrit un nouveau |
| `$_SESSION` | données persistées côté serveur entre les requêtes d'un même visiteur ; nécessite `session_start()` **avant tout envoi de sortie HTML** |
| `$GLOBALS` | tableau associatif de toutes les variables globales, accessible même à l'intérieur d'une fonction |
| `$_FILES` | fichiers envoyés via un formulaire `enctype="multipart/form-data"` |

```php
// Upload de fichier
if (isset($_POST["submit"]) && $_FILES["fileInput"]) {
    $tmp_name  = $_FILES["fileInput"]["tmp_name"];
    $file_name = $_FILES["fileInput"]["name"];
    move_uploaded_file($tmp_name, "uploads/" . basename($file_name));
}
```

> ⚠️ Un cookie s'expire en donnant une date **passée** à `setcookie()` (ex.
> `time() - 60*60*24`) — c'est le seul moyen de le supprimer, PHP n'a pas de fonction
> `unsetcookie()`.

## 6. Script de connexion réutilisable

Le fichier à inclure `connexion.inc.php` centralise la connexion à la base (fonction
réutilisable dans tout le reste de l'application) :

```php
<?php
function connex($base) {
    $serveur = "localhost";
    $user = "root";
    $pass = "";

    $idcom = @mysqli_connect($serveur, $user, $pass, $base);
    if (!$idcom) {
        echo "<script type='text/javascript'>";
        echo "alert('Connexion impossible à la base $base');";
        echo "</script>";
        exit();
    }
    return $idcom;
}
?>
```

> ⚠️ **Note importante** : le sujet original de l'épreuve (`document_31.pdf`) utilise l'API
> historique `mysql_*` (sans le « i »), **supprimée de PHP depuis PHP 7**. Le code ci-dessus et
> les exercices qui suivent utilisent volontairement **`mysqli_*`** à la place — même structure
> qu'à l'épreuve, mais avec une API encore disponible. Pour aller plus loin, préférer les
> **requêtes préparées** (`mysqli_prepare` / `PDO::prepare`) à la concaténation de chaînes dans
> les requêtes, afin d'éviter les injections SQL.

## 7. Formulaire HTML → traitement PHP (méthode POST)

Schéma classique attendu à l'épreuve :
1. Un formulaire HTML en `method="post"`, avec des champs `<input>`/`<select>`.
2. Le fichier s'auto-poste (`action="<?php echo $_SERVER['PHP_SELF']; ?>"`).
3. Le PHP vérifie `isset($_POST['nom_du_bouton'])`, valide les champs obligatoires, puis exécute
   la requête d'insertion ou de recherche.
4. Le résultat est restitué dans un tableau HTML généré dynamiquement (boucle sur
   `mysqli_fetch_row`).

## 8. Navigation par cadres (`<frameset>`)

```html
<frameset cols="220, *">
  <frame name="menu" src="menu.html" scrolling="no" noresize />
  <frameset rows="90, *">
    <frame name="entete" src="info.html" scrolling="no" noresize />
    <frame name="contenu" src="inscription.php" />
  </frameset>
</frameset>
```

Point clé : l'attribut `target="contenu"` sur les liens de `menu.html` garantit que les pages de
traitement se chargent **dans le cadre principal**, sans recharger le menu. Cette technique de
cadres est ancienne (dépréciée en HTML5 au profit de CSS/JS), mais reste demandée telle quelle à
l'EPP — voir `02_Programmation/HTML_CSS_Bootstrap` pour l'équivalent moderne.

## Ressources
- `Epreuve/PDFs/Rapports/document_31.pdf` — corrigé type complet de l'EPP (inscription, recherche, menu).
- `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` — module 7 (Développement Web).
