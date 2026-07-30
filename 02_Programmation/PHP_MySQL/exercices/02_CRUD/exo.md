# Exercice — Formulaire d'inscription et recherche (CRUD)

*Énoncé officiel (Spécimen EPP 2017, `Epreuve/G9`) — c'est le sujet exact dont
`Epreuve/PDFs/Rapports/document_31.pdf` fournit le corrigé type.*

## Énoncé

Pour permettre les inscriptions en ligne à l'examen, on désire créer une interface simplifiée
d'un site web dynamique permettant :
- l'enregistrement des candidats,
- la recherche des candidats inscrits dans une filière.

**I. Base de données** — sous MySQL, créez la base `examen` avec les tables (identifiant candidat
auto-incrémenté) :
```
CANDIDAT (id_cand, Nom, Prenom, Datnais, ville, sexe, #codfil)
FILIERE  (codfil, nomfil)
```

Jeu d'essai — table `FILIERE` :

| codfil | nomfil |
|---|---|
| SIL | Systèmes Informatiques et Logiciels |
| RIT | Réseaux Informatiques et Télécommunications |
| AGE | Administration et gestion des entreprises |
| AGRO | Agronomie |

Jeu d'essai — table `CANDIDAT` :

| id_cand | Nom | Prenom | Datnais | ville | sexe | codfil |
|---|---|---|---|---|---|---|
| 1 | ADIMI | Jean | 10/08/97 | Cotonou | M | SIL |
| 2 | SOGLO | Bernard | 12/09/94 | Porto-Novo | M | RIT |
| 3 | DOSSOU | Brice | 04/12/95 | Cotonou | M | AGRO |
| 4 | CHABI SIKA | Éric | 25/11/93 | Parakou | M | SIL |
| 5 | DOSSOU | Chantal | 18/02/94 | Abomey | F | SIL |
| 6 | ZINSOU | Jules | 21/08/96 | Ouidah | M | SIL |
| 7 | ALAO | Mariam | 30/04/96 | Porto-Novo | F | AGE |
| 8 | CHABI SIKA | Juliette | 10/05/96 | Bohicon | F | SIL |

**II. Pages web** — dans un dossier `SITE` :
1. `connexion.inc.php` (voir `exercices/01_bases`).
2. `saisie.html`/`inscription.php` : formulaire nom/prénom/date de naissance/ville/sexe/filière ;
   au clic sur *Enregistrer*, affiche « nom, prénom et filière sont obligatoires » ou
   « enregistrement effectué avec succès ».
3. `recherche.html`/`recherche.php` : liste déroulante de filière + bouton *OK* ; affiche un
   tableau des candidats de la filière choisie, ou « Indiquez la filière svp » si le champ est
   vide.
4. `menu.html` : liens *Inscription* → `inscription.html`, *Liste des candidats* → `recherche.html`.
5. `info.html` : bandeau d'en-tête (République du Bénin, MESRS, Direction Générale de
   l'Enseignement Supérieur) — voir `02_Programmation/HTML_CSS_Bootstrap`.
6. `index.html` : jeu de cadres à 3 cadres (info.html / menu.html / inscription.html par défaut,
   puis recherche.html au clic) — voir `02_Programmation/HTML_CSS_Bootstrap/exercices/01_html`.

*(Cette fiche traite les points 2 et 3 — CRUD candidats. Les points 4-6, navigation par cadres,
sont traités dans `HTML_CSS_Bootstrap`.)*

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
