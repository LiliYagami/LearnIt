# Exercice — Déclaration de classe

*Sujet officiel (Dossier III, cas SNE) — voir `cours.md` pour le contexte complet.*

## Énoncé

1. Définissez la classe `Salaire` avec les attributs privés suivants : `etat` (caractère,
   `'d'`/`'p'`), `mois` (entier), `annee` (entier), `heuresup` (entier), `salairenet` (flottant).
2. Écrivez la méthode `calculerSalaireNet(sb, fonction, categorie)` qui calcule et renvoie le
   salaire net d'un agent, sachant que le taux horaire régulier de référence est `2000`, et que
   les règles de majoration sont celles décrites dans `cours.md`.

## Corrigé

Voir la classe `Salaire` complète dans `cours.md` (section « Étude de cas résolue »). Points de
barème à ne pas manquer :
- attributs bien déclarés en `private`,
- constructeur avec valeurs par défaut (`mois = 1`, `annee = 2026`, `heuresup = 0`),
- distinction correcte de la tranche ≤ 4h et de la tranche > 4h (les 4 premières heures sont
  **toujours** payées au taux de la tranche 1, même si `heuresup > 4`),
- la méthode renvoie bien un `float` (le salaire net), pas un `void`.
