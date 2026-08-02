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

## Exercice 2 — Pair ou impair

### Énoncé

Créez un formulaire à un champ numérique et un bouton "Vérifier". Le script s'auto-poste et
affiche si le nombre saisi est pair ou impair, sans effacer le formulaire.

### Corrigé

```php
<?php
if (isset($_POST["my_number"])) {
    $my_number = $_POST["my_number"];
    $isEven = $my_number % 2 == 0 ? "pair" : "impair";
}
?>
<p><?= isset($isEven) ? "$my_number est $isEven" : "" ?></p>
<form action="" method="post">
  <input type="number" name="my_number">
  <button type="submit">Vérifier</button>
</form>
```

**Point de vigilance** : `isset($_POST["my_number"])` protège l'accès à `$isEven` au premier
chargement de la page (avant tout envoi de formulaire) — sans ce test, `$isEven` n'existerait
pas encore et `<?= $isEven ?>` déclencherait un avertissement PHP (« undefined variable »).
