# Corrigé — EPP 2018, ONG FORCEG

*Comme pour le corrigé officiel du cas « candidat/filière » (`02_Programmation/PHP_MySQL`),
l'API est modernisée en `mysqli_*` (le `mysql_*` d'origine est supprimé depuis PHP 7).*

## I. `connexion.php`

```php
<?php
function connex($base) {
    $serveur = "localhost";
    $user = "root";
    $pass = "";
    $idcom = @mysqli_connect($serveur, $user, $pass, $base);
    if (!$idcom) {
        echo "<script>alert('Connexion impossible à la base $base');</script>";
        exit();
    }
    return $idcom;
}
?>
```

## II.1 `inscriptionONG.php`

```php
<?php include('connexion.php');
if (isset($_POST['enregistrer'])) {
    if (empty($_POST['dateinscription'])) {
        echo "<p>Date d'inscription obligatoire</p>";
    } else {
        $idcom = connex('Forceg');
        $dateinscription = mysqli_real_escape_string($idcom, $_POST['dateinscription']);
        $annee    = mysqli_real_escape_string($idcom, $_POST['annee']);
        $nom      = mysqli_real_escape_string($idcom, $_POST['nom']);
        $domaine  = mysqli_real_escape_string($idcom, $_POST['domaine']);

        // Retrouver l'Idadh de l'adhérent sélectionné (renouvellement d'adhésion)
        $res = mysqli_query($idcom, "SELECT Idadh FROM ADHERENT WHERE Nom = '$nom'");
        $ligne = mysqli_fetch_assoc($res);
        $idadh = $ligne['Idadh'];

        $requete = "INSERT INTO INSCRIPTION (Idadh, annee, dateinscription, domaine)
                    VALUES ('$idadh', '$annee', '$dateinscription', '$domaine')";
        $result = mysqli_query($idcom, $requete);

        echo $result ? "<p>Enregistrement effectué avec succès</p>"
                     : "<p>Erreur d'insertion SQL.</p>";
        mysqli_close($idcom);
    }
}
?>
<form method="post" action="<?php echo $_SERVER['PHP_SELF']; ?>">
  <fieldset>
    <legend>Adhésion annuelle</legend>
    <p>Date inscription : <input type="date" name="dateinscription">
       Année en cours : <select name="annee"><option value="2017">2017</option></select></p>
    <p>Nom : <select name="nom"><option value="ADIMI">ADIMI</option></select>
       Prénom : <input type="text" name="prenom"></p>
    <p>Date de naissance : <input type="text" name="datnais">
       Ville : <input type="text" name="ville"></p>
    <p>Sexe :
       <input type="radio" name="sexe" value="M"> M
       <input type="radio" name="sexe" value="F"> F
       Domaine : <select name="domaine"><option value="Assainissement">Assainissement</option></select></p>
    <p><input type="reset" value="Effacer">
       <input type="submit" name="enregistrer" value="Enregistrer"></p>
  </fieldset>
</form>
```

**Point de vigilance** : le formulaire propose le **nom** de l'adhérent (liste déroulante), pas
son identifiant technique — c'est le rôle du script PHP de retrouver `Idadh` par une requête,
avant d'insérer la nouvelle ligne d'`INSCRIPTION` (renouvellement d'adhésion, pas création d'un
nouvel adhérent).

## II.2 `rechercheONG.php`

```php
<?php include('connexion.php'); ?>
<form method="post" action="<?php echo $_SERVER['PHP_SELF']; ?>">
  <fieldset>
    <legend>Rechercher les adhérents d'un domaine</legend>
    Domaine : <select name="domaine"><option value="Assainissement">Assainissement</option></select>
    Année : <select name="annee"><option value="2017">2017</option></select>
    <input type="submit" value="RECHERCHER">
  </fieldset>
</form>
<?php
if (!empty($_POST['domaine']) && !empty($_POST['annee'])) {
    $idcom   = connex('Forceg');
    $domaine = mysqli_real_escape_string($idcom, $_POST['domaine']);
    $annee   = mysqli_real_escape_string($idcom, $_POST['annee']);

    $requete = "SELECT A.Nom, A.Prenom, A.sexe
                FROM ADHERENT A
                JOIN INSCRIPTION I ON A.Idadh = I.Idadh
                WHERE I.domaine = '$domaine' AND I.annee = '$annee'";
    $result = mysqli_query($idcom, $requete);

    echo "<table border='1'><tr><th>NOM</th><th>PRENOMS</th><th>SEXE</th></tr>";
    while ($ligne = mysqli_fetch_row($result)) {
        echo "<tr><td>{$ligne[0]}</td><td>{$ligne[1]}</td><td>{$ligne[2]}</td></tr>";
    }
    echo "</table>";
    mysqli_close($idcom);
} elseif (isset($_POST['domaine']) || isset($_POST['annee'])) {
    echo "<p>Choisissez le domaine et l'année</p>";
}
?>
```

**Point clé** : contrairement à `inscriptionONG.php`, cette recherche a besoin d'une **jointure**
entre `ADHERENT` et `INSCRIPTION` (le nom/prénom/sexe viennent d'`ADHERENT`, le domaine/année de
`INSCRIPTION`) — un simple `SELECT` sur une seule table ne suffit pas ici.

## II.3-4 `menuONG.html`

```html
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><title>Menu Général</title></head>
<body>
  <p><strong>MENU GÉNÉRAL</strong></p>
  <ol>
    <li><a href="inscriptionONG.php" target="contenu">Adhésion</a></li>
    <li><a href="rechercheONG.php" target="contenu">Liste des adhérents</a></li>
  </ol>
</body>
</html>
```

## II.6 `indexONG.html`

```html
<!DOCTYPE html>
<html lang="fr">
<head><title>ONG FORCEG - Gestion des adhérents</title></head>
<frameset cols="220,*">
  <frame name="menu" src="menuONG.html" scrolling="no" noresize>
  <frameset rows="90,*">
    <frame name="info" src="infoONG.html" scrolling="no" noresize>
    <frame name="contenu" src="inscriptionONG.php">
  </frameset>
</frameset>
</html>
```

*(`infoONG.html` : simple page statique d'en-tête, voir `02_Programmation/HTML_CSS_Bootstrap`
pour un exemple équivalent.)*
