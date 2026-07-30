# PHP / MySQL — Épreuve Pratique Professionnelle (PRF 2142 / IRX 2134)

> EPP : développement web dynamique complet — base MySQL, script de connexion réutilisable,
> formulaires HTML/PHP en POST, restitution en tableau, navigation par cadres.

## 1. Script de connexion réutilisable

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

## 2. Formulaire HTML → traitement PHP (méthode POST)

Schéma classique attendu à l'épreuve :
1. Un formulaire HTML en `method="post"`, avec des champs `<input>`/`<select>`.
2. Le fichier s'auto-poste (`action="<?php echo $_SERVER['PHP_SELF']; ?>"`).
3. Le PHP vérifie `isset($_POST['nom_du_bouton'])`, valide les champs obligatoires, puis exécute
   la requête d'insertion ou de recherche.
4. Le résultat est restitué dans un tableau HTML généré dynamiquement (boucle sur
   `mysqli_fetch_row`).

## 3. Navigation par cadres (`<frameset>`)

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
