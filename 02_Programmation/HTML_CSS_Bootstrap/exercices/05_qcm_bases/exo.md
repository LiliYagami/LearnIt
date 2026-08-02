# Exercice — QCM bases HTML/CSS/PHP

*Sujet type (QCM généraliste) : révision rapide des fondamentaux déjà vus dans `cours.md` et
dans `02_Programmation/PHP_MySQL/cours.md`.*

## Énoncé

1. Quel langage est interprété **côté client** dans une page web ?
2. Quelle balise HTML insère une image ?
3. Quel protocole standard sert au transfert des pages web ?
4. Que contient généralement la balise `<head>` d'une page HTML ?
5. Quel sélecteur CSS cible un élément par son identifiant (`id`) ?
6. Quel attribut de la balise `<a>` définit le lien de destination ?
7. Quel langage est exécuté **côté serveur** pour générer du contenu dynamique ?
8. À quoi sert la propriété CSS `display: flex;` ?
9. Quel est le rôle principal de CSS dans le développement web ?

## Corrigé

1. **JavaScript** — HTML/CSS ne sont pas des langages de programmation, PHP s'exécute côté
   serveur (avant l'envoi de la page au navigateur).
2. **`<img>`** (avec l'attribut `src` pour le chemin et `alt` pour le texte alternatif).
3. **HTTP** (HyperText Transfer Protocol) — FTP sert au transfert de fichiers, SMTP à l'envoi
   d'e-mails, DNS à la résolution de noms de domaine.
4. **Les métadonnées, les styles et les scripts** — pas le contenu visible : le contenu visible
   se trouve dans `<body>`.
5. **`#id`** (le point `.classe` cible une classe, pas un identifiant).
6. **`href`** — `src` charge une ressource (image, script), `href` pointe vers une destination
   (lien, feuille de style).
7. **PHP** — JavaScript côté client s'exécute dans le navigateur, PHP s'exécute sur le serveur
   avant l'envoi de la réponse.
8. **Créer une mise en page flexible et responsive** — voir `cours.md` section Flexbox pour le
   détail des propriétés (`justify-content`, `align-items`…).
9. **Définir le style et la mise en forme des pages** — structurer le contenu est le rôle de
   HTML, ajouter de l'interactivité celui de JavaScript.

**Point de vigilance** : questions 1 et 7 sont le même piège vu sous deux angles — un candidat
confond souvent "JavaScript" et "PHP" parce que les deux "rendent une page dynamique", mais l'un
s'exécute **dans le navigateur** (après réception de la page) et l'autre **sur le serveur**
(avant l'envoi de la page).
