# Exercice — Barre de navigation en Flexbox

## Énoncé

Réalisez une barre de navigation horizontale avec :
- un logo à gauche (`<div class="logo">Logo</div>`),
- trois liens de menu au centre, espacés régulièrement,
- un bouton "Connexion" aligné à droite.

Le tout doit rester aligné verticalement au centre de la barre, quelle que soit la hauteur des
éléments.

## Corrigé

```html
<nav class="navbar">
  <div class="logo">Logo</div>
  <ul class="menu">
    <li><a href="#">Accueil</a></li>
    <li><a href="#">À propos</a></li>
    <li><a href="#">Contact</a></li>
  </ul>
  <button class="btn-connexion">Connexion</button>
</nav>
```

```css
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.menu {
  display: flex;
  justify-content: space-evenly;
  flex-grow: 1;      /* le menu prend l'espace restant entre logo et bouton */
  list-style: none;
}
```

**Point de vigilance** : `justify-content: space-between` sur `.navbar` répartit logo / menu /
bouton aux extrémités et au centre, mais **n'espace pas les liens entre eux** — c'est
`justify-content: space-evenly` sur `.menu` (un flex-container imbriqué) qui fait ce travail.
Confondre les deux est l'erreur la plus fréquente sur cet exercice.
