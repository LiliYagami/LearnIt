# Corrigé — Gestion des inscriptions aux compétitions sportives inter-lycées

## 1. Base de données

```sql
-- 1.1
CREATE DATABASE sport_lycee;

-- 1.2
USE sport_lycee;
CREATE TABLE participants (
    id             INT PRIMARY KEY AUTO_INCREMENT,
    nom            VARCHAR(100) NOT NULL,
    prenom         VARCHAR(100) NOT NULL,
    date_naissance DATE NOT NULL,
    etablissement  VARCHAR(150) NOT NULL,
    discipline     VARCHAR(100) NOT NULL,
    photo          VARCHAR(255)
);
```

## 2. Requêtes SQL

```sql
-- 2.1 Insertion
INSERT INTO participants (nom, prenom, date_naissance, etablissement, discipline, photo)
VALUES ('Kouassi', 'Jean', '2005-06-12', 'Lycée Technique de Cotonou', 'Football', 'jean.jpg');

-- 2.2 Affichage de tous les participants
SELECT * FROM participants;

-- 2.3 Participants de la discipline Basketball
SELECT * FROM participants WHERE discipline = 'Basketball';

-- 2.4 Modification de la discipline
UPDATE participants
SET discipline = 'Handball'
WHERE nom = 'Kouassi' AND prenom = 'Jean';

-- 2.5 Suppression du participant
DELETE FROM participants WHERE nom = 'Kouassi' AND prenom = 'Jean';
```
**Point clé (2.4/2.5)** : filtrer sur `nom` **et** `prenom` combinés (plutôt que sur `nom` seul)
réduit le risque de modifier/supprimer le mauvais enregistrement en cas d'homonymie ; en
production, on préfère filtrer directement sur `id`.

## 3. PHP – Connexion à la base (`connexion.php`)

```php
<?php
$host = "localhost";
$dbname = "sport_lycee";
$user = "root";
$password = "";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Erreur de connexion : " . $e->getMessage());
}
?>
```

## 4. PHP – Traitement du formulaire (`traitement.php`)

```php
<?php
require 'connexion.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nom = $_POST['nom'];
    $prenom = $_POST['prenom'];
    $date_naissance = $_POST['date_naissance'];
    $etablissement = $_POST['etablissement'];
    $discipline = $_POST['discipline'];

    // 4.2 - Gestion de l'upload de la photo
    $nomPhoto = null;
    if (isset($_FILES['photo']) && $_FILES['photo']['error'] === UPLOAD_ERR_OK) {
        $dossierUpload = 'uploads/';
        if (!is_dir($dossierUpload)) {
            mkdir($dossierUpload, 0755, true);
        }
        $nomPhoto = basename($_FILES['photo']['name']);
        $cheminDestination = $dossierUpload . $nomPhoto;
        move_uploaded_file($_FILES['photo']['tmp_name'], $cheminDestination);
    }

    $stmt = $pdo->prepare(
        "INSERT INTO participants (nom, prenom, date_naissance, etablissement, discipline, photo)
         VALUES (:nom, :prenom, :date_naissance, :etablissement, :discipline, :photo)"
    );
    $stmt->execute([
        ':nom' => $nom,
        ':prenom' => $prenom,
        ':date_naissance' => $date_naissance,
        ':etablissement' => $etablissement,
        ':discipline' => $discipline,
        ':photo' => $nomPhoto,
    ]);

    header('Location: liste.php');
    exit;
}
?>
```
**Point clé** : l'utilisation de requêtes **préparées** (`prepare`/`execute` avec paramètres
nommés) protège contre l'injection SQL, contrairement à une concaténation directe des données
du formulaire dans la requête.

## 5. PHP – Affichage

**5.1. Formulaire HTML (`inscription.html` ou en tête de `index.php`)**
```html
<form action="traitement.php" method="POST" enctype="multipart/form-data">
    <label>Nom : <input type="text" name="nom" required></label><br>
    <label>Prénom : <input type="text" name="prenom" required></label><br>
    <label>Date de naissance :
        <input type="date" name="date_naissance" required>
    </label><br>
    <label>Établissement : <input type="text" name="etablissement" required></label><br>
    <label>Discipline sportive : <input type="text" name="discipline" required></label><br>
    <label>Photo : <input type="file" name="photo" accept="image/*"></label><br>
    <button type="submit">S'inscrire</button>
</form>
```
*(L'attribut `enctype="multipart/form-data"` est indispensable : sans lui, le fichier de la
photo ne serait pas transmis au serveur.)*

**5.2 / 5.3. Affichage de la liste avec boutons Modifier/Supprimer (`liste.php`)**
```php
<?php
require 'connexion.php';
$participants = $pdo->query("SELECT * FROM participants")->fetchAll(PDO::FETCH_ASSOC);
?>
<table border="1">
    <tr>
        <th>Nom</th><th>Prénom</th><th>Date de naissance</th><th>Établissement</th>
        <th>Discipline</th><th>Photo</th><th>Actions</th>
    </tr>
    <?php foreach ($participants as $p): ?>
    <tr>
        <td><?= htmlspecialchars($p['nom']) ?></td>
        <td><?= htmlspecialchars($p['prenom']) ?></td>
        <td><?= htmlspecialchars($p['date_naissance']) ?></td>
        <td><?= htmlspecialchars($p['etablissement']) ?></td>
        <td><?= htmlspecialchars($p['discipline']) ?></td>
        <td>
            <?php if ($p['photo']): ?>
                <img src="uploads/<?= htmlspecialchars($p['photo']) ?>" width="60">
            <?php endif; ?>
        </td>
        <td>
            <a href="modifier.php?id=<?= $p['id'] ?>">Modifier</a>
            <a href="supprimer.php?id=<?= $p['id'] ?>"
               onclick="return confirm('Confirmer la suppression ?')">Supprimer</a>
        </td>
    </tr>
    <?php endforeach; ?>
</table>
```
**Point clé** : `htmlspecialchars()` sur chaque donnée affichée protège contre les failles XSS
(un nom d'élève contenant `<script>` ne pourrait pas s'exécuter dans le navigateur d'un autre
utilisateur consultant la liste).

## 6. Statistiques

```sql
-- 6.1 Nombre de participants par discipline
SELECT discipline, COUNT(*) AS nombre_participants
FROM participants
GROUP BY discipline;

-- 6.2 Liste des établissements distincts
SELECT DISTINCT etablissement FROM participants;
```
