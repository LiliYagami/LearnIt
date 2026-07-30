# HTML / CSS / Bootstrap

> ⚠️ **Périmètre** : le corpus d'épreuves SIL collecté (2017-2022) couvre la navigation web à
> travers la technique historique des **cadres HTML** (`<frameset>`), utilisée dans le corrigé
> type de l'Épreuve Pratique Professionnelle (voir `02_Programmation/PHP_MySQL`). Il ne contient
> pas de sujet dédié à Flexbox, Grid ou Bootstrap : les dossiers `02_css_flexbox`,
> `03_css_grid` et `04_bootstrap` restent donc à écrire dans une passe de contenu ultérieure,
> indépendante de l'exploitation du corpus ministériel (cf `CahierDeCharge.md`).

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
