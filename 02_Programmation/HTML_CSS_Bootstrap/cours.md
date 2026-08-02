# HTML / CSS / Bootstrap

> ⚠️ **Périmètre** : le corpus d'épreuves SIL collecté (2017-2022) couvre la navigation web à
> travers la technique historique des **cadres HTML** (`<frameset>`), utilisée dans le corrigé
> type de l'Épreuve Pratique Professionnelle (voir `02_Programmation/PHP_MySQL`). Il ne contient
> pas de sujet dédié à Flexbox, Grid ou Bootstrap. Les bases HTML et Flexbox ci-dessous viennent
> des cours personnels de licence (`CoursEcole/HTML CSS JS/`) ; `03_css_grid` et `04_bootstrap`
> restent à écrire.

## Bases HTML

Une page HTML est un document interprété par le navigateur pour afficher du contenu.

- `<!DOCTYPE html>` : déclare un document HTML5.
- `<html>` : balise racine qui enveloppe tout le contenu.
- `<head>` : propriétés de la page (titre, liens CSS, métadonnées) — non affiché.
- `<title>` : titre affiché dans l'onglet du navigateur.
- `<body>` : contenu principal (paragraphes, images, liens…).

**Balises, éléments, attributs**
- *Balise* : marqueur de début/fin, ex. `<p>` … `</p>`.
- *Élément* : balise(s) + contenu, ex. `<p>Mon paragraphe</p>`.
- *Attribut* : information complémentaire sur la balise d'ouverture (nom="valeur"), ex.
  `<a href="https://example.com">Lien</a>` — `href` est l'attribut.

**Hiérarchie** : les éléments s'imbriquent pour former une arborescence, ex. un `<div>` qui
contient un `<h2>` et un `<p>` — cette structure est ensuite ce que CSS et JS manipulent.

**Formatage de texte**
- `<strong>` : gras (sémantique — importance).
- `<em>` : italique (sémantique — emphase).
- Souligné : pas de balise standard, se fait en CSS (`text-decoration: underline`).

**Liens et ancres**
- `<a href="url">texte</a>` crée un hyperlien.
- Une ancre cible un `id` sur la même page : `<a href="#section1">Aller à la section 1</a>` saute
  vers l'élément portant `id="section1"`.

**Médias**
- `<img src="chemin" alt="texte alternatif">` — `alt` est important pour l'accessibilité et le
  cas où l'image ne charge pas.
- `<video controls><source src="video.mp4" type="video/mp4"></video>`
- `<audio controls><source src="son.mp3" type="audio/mpeg"></audio>`

**Listes**
- Non ordonnée : `<ul>` + `<li>` par élément (puces).
- Ordonnée : `<ol>` + `<li>` par élément (numéros).

**Tableaux**
- `<table>` : conteneur du tableau.
- `<tr>` : une rangée.
- `<th>` : cellule d'en-tête.
- `<td>` : cellule de donnée.
- `colspan="2"` fusionne des colonnes sur une rangée ; `rowspan="2"` fusionne des rangées sur une
  colonne.

**Formulaires**
- `<form action="url" method="post">` : `action` = où envoyer les données, `method` = `get` ou
  `post`.
- `<label for="id">` : étiquette liée au champ portant ce `id`.
- `<input type="...">` : le `type` détermine le champ — `text`, `email`, `password`, `radio`
  (choix unique), `checkbox` (choix multiple), `submit` (envoi), `reset` (réinitialisation).
- `<button type="button">` : bouton libre, typiquement déclenché en JavaScript (n'envoie rien
  seul, contrairement à `submit`).
- Le traitement du formulaire se fait côté serveur (PHP…) ou côté client (JavaScript) — voir
  `02_Programmation/PHP_MySQL` pour le traitement serveur (`$_GET`/`$_POST`).

## Flexbox

Flexbox aligne des éléments sur un axe, en remplacement moderne des `<frameset>`/tableaux de
mise en page (cf note en tête de fiche).

**Propriétés du conteneur (parent)**

| Propriété | Rôle |
|---|---|
| `display: flex;` | active le mode flex pour les enfants directs |
| `flex-direction` | axe principal : `row` (défaut), `row-reverse`, `column`, `column-reverse` |
| `flex-wrap` | autorise le retour à la ligne : `nowrap` (défaut), `wrap`, `wrap-reverse` |
| `justify-content` | alignement sur l'axe principal : `flex-start`, `flex-end`, `center`, `space-between`, `space-around`, `space-evenly` |
| `align-items` | alignement sur l'axe transversal : `flex-start`, `flex-end`, `center`, `stretch` (défaut), `baseline` |
| `align-content` | alignement de plusieurs lignes (si `flex-wrap: wrap`) — mêmes valeurs que `justify-content` + `stretch` |

**Propriétés des enfants (items)**

| Propriété | Rôle |
|---|---|
| `order` | change l'ordre d'affichage (défaut `0`, peut être négatif) |
| `flex-grow` | capacité à grandir pour occuper l'espace restant (défaut `0`) |
| `flex-shrink` | capacité à rétrécir si manque de place (défaut `1`) |
| `flex-basis` | taille de base avant répartition de l'espace (`px`, `%`, `auto`…) |
| `align-self` | surcharge `align-items` pour un seul item |

```css
.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.item-principal {
  flex-grow: 1; /* prend tout l'espace restant */
}
```

> 💡 Si tous les items ont `flex-grow: 1`, l'espace restant se répartit à parts égales entre eux.

## Navigation historique par cadres (`<frameset>`)

Technique demandée telle quelle à l'EPP : diviser la fenêtre du navigateur en zones
indépendantes, chacune chargeant une page HTML différente.

```html
<!DOCTYPE html>
<html lang="fr">
<head><title>GESTION DES INSCRIPTIONS - PORTAIL EXAMEN</title></head>
<frameset cols="220, *">
  <frame name="menu" src="menu.html" scrolling="no" noresize />
  <frameset rows="90, *">
    <frame name="entete" src="info.html" scrolling="no" noresize />
    <frame name="contenu" src="inscription.php" />
  </frameset>
</frameset>
</html>
```

```html
<!-- menu.html : liens ciblant le cadre "contenu" -->
<body>
  <p>MENU GÉNÉRAL</p>
  <ol>
    <li><a href="inscription.php" target="contenu">Inscription</a></li>
    <li><a href="recherche.php" target="contenu">Liste des candidats</a></li>
  </ol>
</body>
```

**Point clé** : l'attribut `target="contenu"` sur chaque lien fait correspondre son nom au `name`
du `<frame>` cible — le contenu s'y charge sans recharger le reste de la page.

> ℹ️ Les `<frameset>`/`<frame>` sont **dépréciés en HTML5**. L'équivalent moderne pour une mise en
> page à zones fixes (menu latéral + contenu) se fait en CSS avec **Flexbox** ou **Grid**
> (`display: flex` / `display: grid`), sans rechargement de sous-pages — voir les dossiers
> `02_css_flexbox` et `03_css_grid` une fois complétés.

## Ressources
- `Epreuve/PDFs/Rapports/document_31.pdf` — corrigé EPP (fichier `menu.html`/`index.html` complet).
