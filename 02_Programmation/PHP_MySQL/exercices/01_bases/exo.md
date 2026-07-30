# Exercice — Script de connexion réutilisable

*Sujet type EPP : fichier `connexion.inc.php` inclus par tous les autres scripts.*

## Énoncé

Écrivez une fonction `connex($base)` qui :
1. Se connecte au serveur MySQL local (utilisateur `root`, sans mot de passe).
2. Sélectionne la base `$base`.
3. En cas d'échec, affiche une alerte JavaScript avec le nom de la base et arrête le script.
4. En cas de succès, renvoie l'identifiant de connexion.

## Corrigé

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

**Points de vigilance :**
- Le `@` devant `mysqli_connect` supprime l'affichage de l'erreur PHP native — c'est volontaire
  ici puisqu'on gère l'erreur nous-mêmes juste après, mais ça ne doit jamais être un réflexe
  systématique (ça peut masquer un vrai bug ailleurs).
- `exit()` est indispensable après l'alerte : sans lui, le script continuerait à s'exécuter avec
  une connexion invalide.
