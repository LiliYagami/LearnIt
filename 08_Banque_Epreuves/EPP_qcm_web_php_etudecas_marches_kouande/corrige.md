# Corrigé — QCM Web/PHP/MySQL + Étude de cas « Marchés de Kouandé »

## Questionnaire
| # | Réponse | Justification |
|---|---|---|
| 1 | b — `name` | Sans attribut `name`, la valeur de la case à cocher ne sera pas transmise lors de la soumission du formulaire (`checked` est optionnel : il ne fait que présélectionner la case). |
| 2 | b — `<iframe>` | Balise standard d'intégration d'un document/contenu externe (page, vidéo YouTube) dans une page HTML. |
| 3 | c — `<section>` | Balise sémantique HTML5 (délimite une section thématique) ; `<div>`/`<span>` sont neutres, `<br>` n'a pas de sens structurel. |
| 4 | b — `alt` | Texte alternatif lu par les lecteurs d'écran, essentiel pour l'accessibilité des images. |
| 5 | a — `<center>` | Balise de présentation obsolète (remplacée par CSS `text-align`) ; les trois autres restent valides en HTML5. |
| 6 | a — `#id` | Poids de spécificité CSS : un sélecteur d'ID (1,0,0) l'emporte sur une classe ou un pseudo-classe (0,1,0) et sur deux sélecteurs de type (0,0,2). |
| 7 | b — `em` | `em` est relatif à la taille de police de l'élément **parent** (ou de l'élément courant) ; `rem` est relatif uniquement à la racine (`html`). |
| 8 | b — Grid | CSS Grid gère nativement les **deux dimensions** (lignes et colonnes) ; Flexbox est unidimensionnel. |
| 9 | c — `animation` | La propriété `animation` associe un élément à une séquence `@keyframes` ; `transition` anime un changement d'état ponctuel, pas une séquence complète. |
| 10 | b | `inherit` force une propriété à reprendre la valeur calculée de l'élément parent. |
| 11 | b — `::before` | Insère du contenu généré **avant** le contenu réel de l'élément (`::after` l'insère après). |
| 12 | d — `static` | Valeur par défaut de `position` : l'élément suit le flux normal du document. |
| 13 | a — `--ma-variable` | Syntaxe standard des propriétés personnalisées CSS (« custom properties »), utilisées ensuite via `var(--ma-variable)`. |
| 14 | a — `class` | Mot-clé de déclaration de classe en PHP. |
| 15 | c — `$_POST` | Superglobale dédiée aux données envoyées par la méthode HTTP POST (`$_GET` pour l'URL, `$_REQUEST` cumule GET+POST+COOKIE). |
| 16 | a — `extends` | `implements` sert à l'implémentation d'une interface, pas à l'héritage de classe. |
| 17 | b — `session_start()` | Fonction PHP qui initialise ou reprend une session. |
| 18 | b — 3 | `count()` sur un tableau de 3 éléments renvoie 3. |
| 19 | ⚠️ a, avec nuance | La comparaison `true == '1'` s'évalue bien à **vrai** (PHP convertit la chaîne non vide `'1'` en booléen `true` pour la comparaison). En revanche, l'affichage exact à l'écran ne serait pas le mot `"true"` mais **`1`** — `echo` sur un booléen `true` affiche `"1"` (et sur `false`, une chaîne vide). L'option correcte au sens « valeur de vérité de l'expression » est donc a). |
| 20 | b — `const` | Mot-clé de déclaration d'une constante de classe (`define()` sert aux constantes globales). |
| 21 | b — `GROUP BY` | Regroupe les lignes partageant une même valeur, généralement combiné à des fonctions d'agrégation. |
| 22 | a — `ALTER TABLE table ADD INDEX (colonne)` | Syntaxe SQL valide de création d'index a posteriori ; les autres options sont mal formées (syntaxe incomplète ou inexistante). |
| 23 | a — `LIMIT` | Clause MySQL/PostgreSQL standard pour restreindre le nombre de lignes renvoyées. |
| 24 | a — `DROP DATABASE` | Commande DDL de suppression d'une base de données. |
| 25 | a — `CREATE USER` | Commande DCL de création d'un compte utilisateur MySQL (les droits sont ensuite attribués via `GRANT`). |

## Étude de cas — Gestion des marchés de Kouandé

### 1. Schéma relationnel

```
MARCHE  (idMarche, nom, localisation, dateCreation)
VENDEUR (idVendeur, nom, prenom, telephone, email, #idMarche)
STAND   (idStand, numeroStand, surface, prixLocation, #idVendeur)
PRODUIT (idProduit, nomProduit, categorie, prixUnitaire, #idVendeur)
FACTURE (idFacture, dateFacture, montantTotal, #idVendeur)
```
**Cardinalités** : un `Marche` a plusieurs `Vendeur` `(1,1)—(0,n)` ; un `Vendeur` occupe
plusieurs `Stand` et déclare plusieurs `Produit` `(1,1)—(0,n)` chacun ; un `Vendeur` peut avoir
plusieurs `Facture` au fil du temps `(1,1)—(0,n)`.

### 2. Instructions SQL de création des tables

```sql
CREATE TABLE MARCHE (
    idMarche      INT PRIMARY KEY AUTO_INCREMENT,
    nom           VARCHAR(100) NOT NULL,
    localisation  VARCHAR(150),
    dateCreation  DATE
);

CREATE TABLE VENDEUR (
    idVendeur   INT PRIMARY KEY AUTO_INCREMENT,
    nom         VARCHAR(50) NOT NULL,
    prenom      VARCHAR(50) NOT NULL,
    telephone   VARCHAR(20),
    email       VARCHAR(100),
    idMarche    INT NOT NULL,
    FOREIGN KEY (idMarche) REFERENCES MARCHE(idMarche)
);

CREATE TABLE STAND (
    idStand       INT PRIMARY KEY AUTO_INCREMENT,
    numeroStand   VARCHAR(20) NOT NULL,
    surface       DECIMAL(6,2),
    prixLocation  DECIMAL(10,2),
    idVendeur     INT NOT NULL,
    FOREIGN KEY (idVendeur) REFERENCES VENDEUR(idVendeur)
);

CREATE TABLE PRODUIT (
    idProduit     INT PRIMARY KEY AUTO_INCREMENT,
    nomProduit    VARCHAR(100) NOT NULL,
    categorie     VARCHAR(50),
    prixUnitaire  DECIMAL(10,2),
    idVendeur     INT NOT NULL,
    FOREIGN KEY (idVendeur) REFERENCES VENDEUR(idVendeur)
);

CREATE TABLE FACTURE (
    idFacture     INT PRIMARY KEY AUTO_INCREMENT,
    dateFacture   DATE NOT NULL,
    montantTotal  DECIMAL(10,2),
    idVendeur     INT NOT NULL,
    FOREIGN KEY (idVendeur) REFERENCES VENDEUR(idVendeur)
);
```

### 3. Requêtes SQL

```sql
-- a. Vendeurs d'un marché donné
SELECT V.idVendeur, V.nom, V.prenom, V.telephone, V.email
FROM VENDEUR V
JOIN MARCHE M ON V.idMarche = M.idMarche
WHERE M.nom = 'Marché Central';

-- b. Montant total à payer par un vendeur (stands + produits)
SELECT V.idVendeur, V.nom, V.prenom,
       (SELECT COALESCE(SUM(S.prixLocation), 0)
          FROM STAND S WHERE S.idVendeur = V.idVendeur)  AS totalStands,
       (SELECT COALESCE(SUM(P.prixUnitaire), 0)
          FROM PRODUIT P WHERE P.idVendeur = V.idVendeur) AS totalProduits,
       (SELECT COALESCE(SUM(S.prixLocation), 0) FROM STAND S WHERE S.idVendeur = V.idVendeur)
     + (SELECT COALESCE(SUM(P.prixUnitaire), 0) FROM PRODUIT P WHERE P.idVendeur = V.idVendeur)
       AS montantTotal
FROM VENDEUR V
WHERE V.idVendeur = 1;
```
**Point clé (requête b)** : il faut **éviter** un simple `JOIN` de `VENDEUR` avec `STAND` **et**
`PRODUIT` en même temps, puis `SUM()` — cela créerait un produit cartésien entre les lignes de
stands et de produits d'un même vendeur (« fan-out »), faussant les sommes par duplication. Les
deux sous-requêtes indépendantes évitent ce piège classique.

### 4. Classe PHP `Vendeur`

```php
<?php
class Vendeur {
    private $idVendeur;
    private $nom;
    private $prenom;
    private $telephone;
    private $email;
    private $idMarche;

    public function __construct($idVendeur, $nom, $prenom, $telephone, $email, $idMarche) {
        $this->idVendeur = $idVendeur;
        $this->nom       = $nom;
        $this->prenom    = $prenom;
        $this->telephone = $telephone;
        $this->email     = $email;
        $this->idMarche  = $idMarche;
    }

    public function getNomComplet() {
        return $this->prenom . " " . $this->nom;
    }
}
?>
```

### 5. Fonction Python — montant total à payer par un vendeur

```python
def montant_total_vendeur(vendeur_id, stands, produits):
    total_stands = sum(s["prixLocation"] for s in stands if s["idVendeur"] == vendeur_id)
    total_produits = sum(p["prixUnitaire"] for p in produits if p["idVendeur"] == vendeur_id)
    return total_stands + total_produits
```
