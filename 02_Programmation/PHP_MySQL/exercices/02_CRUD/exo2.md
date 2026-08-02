# Exercice — Renouvellement et recherche multi-critères (relation 1:N)

*Énoncé officiel (Épreuve Pratique Professionnelle 2018, `Epreuve/G17`) — gestion des adhérents
d'une ONG. Contrairement à `exo.md` (une seule table `candidat`), ce sujet porte sur **deux
tables liées** : un adhérent a plusieurs inscriptions annuelles.*

## Énoncé

**I. Base de données** — base `Forceg`, schéma logique relationnel :
```
ADHERENT    (Idadh, Nom, Prenom, datnais, ville, sexe)
INSCRIPTION (#Idadh, annee, dateinscription, domaine)
```
(`Idadh` s'auto-incrémente dans `ADHERENT` ; `INSCRIPTION` n'a pas de clé primaire propre —
un couple `(Idadh, annee)` identifie une inscription.)

**II. Pages à écrire** (dans le prolongement de `connexion.inc.php`, voir `exercices/01_bases`) :

1. `inscriptionONG.php` — formulaire de **renouvellement** (nouvelle inscription annuelle pour un
   adhérent, nouveau ou existant) : date d'inscription, année, nom, prénom, date de naissance,
   ville, sexe, domaine. Au clic sur *Enregistrer* :
   - si la date d'inscription est vide → « date d'inscription obligatoire » ;
   - sinon → insertion, puis « enregistrement effectué avec succès ».
2. `rechercheONG.php` — formulaire à **deux critères** (domaine + année) : affiche la liste des
   adhérents inscrits dans le domaine choisi, pour l'année choisie, ou le message « choisissez
   le domaine et l'année » si l'un des deux champs est vide.

## Corrigé

### a. Renouvellement (`inscriptionONG.php`)

```php
<?php include('connexion.inc.php');
if (isset($_POST['enregistrer'])) {
    if (!empty($_POST['dateinscription'])) {
        $idcom = connex('Forceg');

        $nom      = mysqli_real_escape_string($idcom, $_POST['nom']);
        $prenom   = mysqli_real_escape_string($idcom, $_POST['prenom']);
        $datnais  = mysqli_real_escape_string($idcom, $_POST['datnais']);
        $ville    = mysqli_real_escape_string($idcom, $_POST['ville']);
        $sexe     = mysqli_real_escape_string($idcom, $_POST['sexe']);
        $annee    = mysqli_real_escape_string($idcom, $_POST['annee']);
        $dateinsc = mysqli_real_escape_string($idcom, $_POST['dateinscription']);
        $domaine  = mysqli_real_escape_string($idcom, $_POST['domaine']);

        // 1. Adhérent : nouveau, ou déjà connu (Idadh transmis en POST) ?
        if (!empty($_POST['idadh'])) {
            $idadh = mysqli_real_escape_string($idcom, $_POST['idadh']);
        } else {
            mysqli_query($idcom, "INSERT INTO ADHERENT (Nom, Prenom, datnais, ville, sexe)
                                   VALUES ('$nom','$prenom','$datnais','$ville','$sexe')");
            $idadh = mysqli_insert_id($idcom); // identifiant auto-incrémenté généré
        }

        // 2. Inscription de l'année, liée à cet adhérent
        $res = mysqli_query($idcom, "INSERT INTO INSCRIPTION (Idadh, annee, dateinscription, domaine)
                                      VALUES ('$idadh','$annee','$dateinsc','$domaine')");

        echo $res ? "<p>Enregistrement effectué avec succès !</p>"
                  : "<p>Erreur d'insertion SQL.</p>";
        mysqli_close($idcom);
    } else {
        echo "<p>Date d'inscription obligatoire</p>";
    }
}
?>
<form action="<?php echo $_SERVER['PHP_SELF']; ?>" method="post">
  <fieldset>
    <legend>Adhésion annuelle</legend>
    Date inscription : <input type="text" name="dateinscription">
    Année en cours : <input type="text" name="annee" value="2017"><br>
    Nom : <input type="text" name="nom">
    Prénom : <input type="text" name="prenom"><br>
    Date de naissance : <input type="text" name="datnais">
    Ville : <input type="text" name="ville"><br>
    Sexe : M <input type="radio" name="sexe" value="M">
           F <input type="radio" name="sexe" value="F"><br>
    Domaine :
    <select name="domaine">
      <option value="santé">Santé</option><option value="éducation">Éducation</option>
      <option value="formation">Formation</option><option value="assainissement">Assainissement</option>
    </select><br>
    <input type="reset" value="Effacer">
    <input type="submit" name="enregistrer" value="Enregistrer">
  </fieldset>
</form>
```

### b. Recherche multi-critères (`rechercheONG.php`)

```php
<?php include('connexion.inc.php'); ?>
<form action="<?php echo $_SERVER['PHP_SELF']; ?>" method="post">
  Domaine :
  <select name="domaine">
    <option value="santé">Santé</option><option value="éducation">Éducation</option>
    <option value="formation">Formation</option><option value="assainissement">Assainissement</option>
  </select>
  Année : <input type="text" name="annee">
  <input type="submit" name="rechercher" value="RECHERCHER">
</form>
<?php
if (isset($_POST['rechercher'])) {
    if (!empty($_POST['domaine']) && !empty($_POST['annee'])) {
        $idcom   = connex('Forceg');
        $domaine = mysqli_real_escape_string($idcom, $_POST['domaine']);
        $annee   = mysqli_real_escape_string($idcom, $_POST['annee']);

        $requete = "SELECT a.Nom, a.Prenom, a.sexe
                     FROM ADHERENT a
                     INNER JOIN INSCRIPTION i ON i.Idadh = a.Idadh
                     WHERE i.domaine = '$domaine' AND i.annee = '$annee'";
        $result = mysqli_query($idcom, $requete);

        echo "<table border='1'><tr><th>Nom</th><th>Prénoms</th><th>Sexe</th></tr>";
        while ($ligne = mysqli_fetch_row($result)) {
            echo "<tr><td>" . implode("</td><td>", $ligne) . "</td></tr>";
        }
        echo "</table>";
        mysqli_close($idcom);
    } else {
        echo "<p>Choisissez le domaine et l'année</p>";
    }
}
?>
```

**Points de vigilance :**
- `mysqli_insert_id()` récupère l'identifiant **auto-incrémenté** généré par le dernier `INSERT`
  — indispensable ici pour relier la nouvelle `INSCRIPTION` à l'`ADHERENT` qui vient d'être créé,
  sans avoir à le rechercher a posteriori.
- La recherche combine **deux conditions `WHERE`** (`domaine` ET `annee`) : contrairement à
  `exo.md` (un seul critère), il faut valider les **deux champs indépendamment** avant
  d'exécuter la requête — un formulaire à moitié rempli doit afficher le message d'erreur, pas
  une recherche partielle.
- La jointure `INNER JOIN INSCRIPTION ON i.Idadh = a.Idadh` est nécessaire car `Nom`/`Prenom`
  vivent dans `ADHERENT` alors que `domaine`/`annee` vivent dans `INSCRIPTION` — aucune des deux
  tables seule ne suffit à répondre à la question.
