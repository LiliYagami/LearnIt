# Exercice — Formulaire d'inscription et recherche (CRUD)

*Sujet type EPP : inscription d'un candidat, puis recherche par filière.*

## Énoncé

1. Créez un formulaire HTML (nom, prénom, date de naissance, ville, sexe, filière — liste
   déroulante SIL/RIT/AGE/AGRO) qui s'auto-poste et enregistre le candidat dans la table
   `candidat(id, nom, prenom, datnais, ville, sexe, codfil)`.
2. Créez un second formulaire qui recherche et affiche, dans un tableau HTML, tous les candidats
   d'une filière choisie dans une liste déroulante.

## Corrigé

### a. Insertion (`inscription.php`)

```php
<?php include('connexion.inc.php');
if (isset($_POST['enregistrer'])) {
    if (!empty($_POST['nom']) && !empty($_POST['prenom']) && !empty($_POST['codfil'])) {
        $idcom = connex('examen');

        $nom     = mysqli_real_escape_string($idcom, $_POST['nom']);
        $prenom  = mysqli_real_escape_string($idcom, $_POST['prenom']);
        $datnais = mysqli_real_escape_string($idcom, $_POST['datnais']);
        $ville   = mysqli_real_escape_string($idcom, $_POST['ville']);
        $sexe    = mysqli_real_escape_string($idcom, $_POST['sexe']);
        $codfil  = mysqli_real_escape_string($idcom, $_POST['codfil']);

        $requete = "INSERT INTO candidat (nom, prenom, datnais, ville, sexe, codfil)
                    VALUES ('$nom','$prenom','$datnais','$ville','$sexe','$codfil')";
        $res = mysqli_query($idcom, $requete);

        echo $res ? "<p>Enregistrement effectué avec succès !</p>"
                  : "<p>Erreur d'insertion SQL.</p>";
        mysqli_close($idcom);
    } else {
        echo "<p>Nom, prénom et filière sont obligatoires !</p>";
    }
}
?>
<form action="<?php echo $_SERVER['PHP_SELF']; ?>" method="post">
  <fieldset>
    <legend>Vos coordonnées</legend>
    <table>
      <tr><td>Nom :</td><td><input type="text" name="nom" required></td></tr>
      <tr><td>Prénom :</td><td><input type="text" name="prenom" required></td></tr>
      <tr><td>Date de naissance :</td><td><input type="text" name="datnais"></td></tr>
      <tr><td>Ville :</td><td><input type="text" name="ville"></td></tr>
      <tr><td>Sexe :</td><td><input type="text" name="sexe"></td></tr>
      <tr><td>Filière :</td><td>
        <select name="codfil">
          <option value="SIL">SIL</option><option value="RIT">RIT</option>
          <option value="AGE">AGE</option><option value="AGRO">AGRO</option>
        </select>
      </td></tr>
      <tr><td><input type="reset" value="Effacer"></td>
          <td><input type="submit" name="enregistrer" value="Enregistrer"></td></tr>
    </table>
  </fieldset>
</form>
```

### b. Recherche (`recherche.php`)

```php
<?php include('connexion.inc.php'); ?>
<form action="<?php echo $_SERVER['PHP_SELF']; ?>" method="post">
  <fieldset>
    <legend>Rechercher les candidats d'une filière</legend>
    <select name="codfil">
      <option value="SIL">SIL</option><option value="RIT">RIT</option>
      <option value="AGE">AGE</option><option value="AGRO">AGRO</option>
    </select>
    <input type="submit" value="OK">
  </fieldset>
</form>
<?php
if (!empty($_POST['codfil'])) {
    $idcom  = connex('examen');
    $codfil = mysqli_real_escape_string($idcom, $_POST['codfil']);
    $result = mysqli_query($idcom, "SELECT nom, prenom, sexe FROM candidat WHERE codfil='$codfil'");

    echo "<table border='1'><tr><th>Nom</th><th>Prénom</th><th>Sexe</th></tr>";
    while ($ligne = mysqli_fetch_row($result)) {
        echo "<tr><td>" . implode("</td><td>", $ligne) . "</td></tr>";
    }
    echo "</table>";
    mysqli_close($idcom);
}
?>
```

**Points de vigilance (sécurité) :** chaque valeur `$_POST` est passée par
`mysqli_real_escape_string` avant d'entrer dans une requête — indispensable pour limiter les
injections SQL avec cette API. Une version plus robuste utiliserait des **requêtes préparées**
(`mysqli_prepare` avec des paramètres liés) plutôt que de la concaténation de chaînes, même
échappées.
