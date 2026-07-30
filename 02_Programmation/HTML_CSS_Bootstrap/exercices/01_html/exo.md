# Exercice — Navigation par cadres

*Sujet type EPP : page `menu.html` d'un portail d'inscription à un examen.*

## Énoncé

Créez la page `menu.html` contenant un menu général avec deux liens hypertextes :
1. **Inscription** → doit charger `inscription.php`.
2. **Liste des candidats** → doit charger `recherche.php`.

Ces deux pages doivent s'afficher dans un cadre de contenu nommé `contenu`, sans recharger le
menu ni l'en-tête.

## Corrigé

```html
<!-- menu.html -->
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><title>Menu général</title></head>
<body>
  <p><strong>MENU GÉNÉRAL</strong></p>
  <ol>
    <li><a href="inscription.php" target="contenu">Inscription</a></li>
    <li><a href="recherche.php" target="contenu">Liste des candidats</a></li>
  </ol>
</body>
</html>
```

```html
<!-- index.html : assemble le tout -->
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

**Point de vigilance** : sans `target="contenu"` sur les liens de `menu.html`, cliquer dessus
rechargerait la page **à l'intérieur du cadre `menu`** lui-même (comportement par défaut d'un
lien), au lieu de la faire apparaître dans le cadre `contenu` — erreur fréquente à ce type
d'exercice.
