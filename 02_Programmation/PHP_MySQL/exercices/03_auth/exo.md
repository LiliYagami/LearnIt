# Exercice — Authentification sécurisée

*Extension du module (le corpus d'épreuves collecté ne couvre pas l'authentification
spécifiquement) : pratique standard d'un formulaire de connexion PHP/MySQL avec bonnes pratiques
de sécurité, dans la continuité de `02_CRUD`.*

## Énoncé

Créez un formulaire de connexion (login/mot de passe) qui vérifie les identifiants d'un
utilisateur dans une table `utilisateur(id, login, mot_de_passe_hash)`, et démarre une session en
cas de succès.

## Corrigé

```php
<?php
session_start();
include('connexion.inc.php');

if (isset($_POST['connecter'])) {
    $idcom = connex('examen');

    // Requête préparée : évite toute injection SQL, même sans échapper manuellement
    $stmt = mysqli_prepare($idcom, "SELECT id, mot_de_passe_hash FROM utilisateur WHERE login = ?");
    mysqli_stmt_bind_param($stmt, "s", $_POST['login']);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $utilisateur = mysqli_fetch_assoc($result);

    if ($utilisateur && password_verify($_POST['mot_de_passe'], $utilisateur['mot_de_passe_hash'])) {
        $_SESSION['id_utilisateur'] = $utilisateur['id'];
        echo "<p>Connexion réussie.</p>";
    } else {
        echo "<p>Identifiants incorrects.</p>";
    }
    mysqli_close($idcom);
}
?>
<form action="<?php echo $_SERVER['PHP_SELF']; ?>" method="post">
  <input type="text" name="login" placeholder="Identifiant" required>
  <input type="password" name="mot_de_passe" placeholder="Mot de passe" required>
  <input type="submit" name="connecter" value="Se connecter">
</form>
```

## Points clés (à mettre en avant par rapport au corrigé EPP historique)

- **`password_hash()` / `password_verify()`** au lieu de stocker le mot de passe en clair ou
  en simple `MD5` : le hash intègre un sel et un algorithme adaptatif (bcrypt par défaut).
- **Requête préparée** (`mysqli_prepare` + `bind_param`) au lieu de concaténer `$_POST` dans la
  requête SQL : élimine structurellement le risque d'injection SQL, contrairement à
  `mysqli_real_escape_string` seul (voir `02_CRUD`).
- **`session_start()`** en tout début de script, avant tout envoi de sortie HTML.
