# EPP 2018 — Cas ONG FORCEG

*Source : `Epreuve/G17/epreuve_pratique_professionnelle_2018.pdf` — Pratique Professionnelle
HTML/PHP-MySQL, durée 3h.*

## Contexte

L'ONG « FORCEG » veut une application de gestion annuelle de ses adhérents (domaines : santé,
éducation, formation, assainissement), avec : renouvellement d'un adhérent, recherche des
adhérents d'une année/domaine donné. Base `Forceg` (MySQL, dossier `C:\wamp\www`) :

```
ADHERENT    (Idadh auto-incrémenté, Nom, Prenom, datnais, ville, sexe)
INSCRIPTION (#Idadh, annee, dateinscription, domaine)
```

Jeu d'essai — `ADHERENT` : 1-ADIMI Jean (M, Cotonou), 2-SOGLO Bernard (M, Porto-Novo),
3-DOSSOU Chantal (F, Cotonou). `INSCRIPTION` : plusieurs lignes 2015-2017, domaines santé/
formation/assainissement.

## Travail à faire

**I.** Écrire `connexion.php` (connexion à `localhost`, utilisateur `root`, sans mot de passe).

**II.**
1. `inscriptionONG.php` : formulaire d'adhésion (date d'inscription, année, nom, prénom, date de
   naissance, ville, sexe, domaine). Au clic sur *Enregistrer* : message « date d'inscription
   obligatoire » si absente, sinon « enregistrement effectué avec succès » après insertion.
2. `rechercheONG.php` : formulaire de recherche par domaine + année ; affiche un tableau
   (Nom/Prénom/Sexe) des adhérents correspondants, ou « choisissez le domaine et l'année » si un
   champ est vide.
3. `menuONG.html` : liens *Adhésion* → `inscriptionONG.php`, *Liste des adhérents* →
   `rechercheONG.php`.
4. `infoONG.html` : bandeau d'en-tête.
5. `indexONG.html` : jeu de cadres à 3 cadres (info / menu / contenu par défaut sur
   `inscriptionONG.php`, basculant sur `rechercheONG.php` au clic sur *Liste des adhérents*).
