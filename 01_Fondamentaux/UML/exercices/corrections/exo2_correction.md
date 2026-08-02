# Corrigé — QCM relations UML

1. **Unified Modeling Language** — pas "Uniform" ni "Universal", pièges fréquents.
2. **Un rôle joué par un utilisateur d'un système** — un acteur n'est pas littéralement "une
   personne" : une même personne peut jouer plusieurs acteurs (ex. un même employé peut être
   à la fois `Vendeur` et `Client` d'un système interne), et un acteur peut aussi être un
   système externe.
3. **Une fonctionnalité offerte par un système** — pas "la fonction d'un acteur" : le cas
   d'utilisation appartient au système, pas à l'acteur qui le déclenche.
4. **A a systématiquement besoin de B pour s'exécuter** (B est une sous-partie obligatoire,
   toujours exécutée avec A) — B, en revanche, n'a pas besoin de A.
5. **A peut éventuellement avoir besoin de B** — comportement optionnel, sous condition, à la
   différence de l'inclusion qui est systématique.
6. **Une relation non symétrique dans laquelle une des extrémités a un rôle prédominant sur
   l'autre** — c'est la définition standard : la classe mère (générale) n'est pas équivalente à
   la classe fille (spécialisée). *(Propriété annexe : la généralisation est aussi transitive —
   si C dérive de B qui dérive de A, alors C dérive de A — mais ce n'est pas la définition de
   base de la relation, seulement une conséquence.)*
7. **Association** — entre deux cas d'utilisation, seules généralisation, inclusion et extension
   sont possibles ; l'association relie un **acteur** à un cas d'utilisation, jamais deux cas
   entre eux.
8. **Association** — c'est la seule relation valide entre un acteur et un cas d'utilisation
   (l'inclusion et l'extension ne relient que des cas d'utilisation entre eux).
9. **Private** — le plus restrictif (accessible uniquement depuis la classe elle-même),
   suivi de `protected` (classe + sous-classes), puis `public` (accessible de partout).
10. **"Plusieurs"** (au sens large : zéro, un ou plusieurs) — `0..*` inclut le cas zéro,
    contrairement à `1..*` qui exige au moins un élément.

**Relations par paire :**

| N° | Paire | Relation |
|---|---|---|
| 11 | `Peintre` / `Artiste` | **Généralisation** — un peintre *est un* artiste |
| 12 | `Véhicule` / `Propriétaire` | **Association** — lien simple, aucun des deux ne "contient" l'autre |
| 13 | `Acheter Produit` / `Vérifier Disponibilité` | **Inclusion** — la vérification est un passage obligé de l'achat |
| 14 | `Lire e-mail` / `S'authentifier` | **Inclusion** — l'authentification est systématique, pas optionnelle |
| 15 | `Document` / `Feuille` | **Composition** — une feuille n'existe pas indépendamment de son document |
| 16 | `Formation` / `Cours` | **Agrégation** — un cours peut exister et être réutilisé dans une autre formation |
| 17 | `Outils` / `Marteau` | **Généralisation** — un marteau *est un* outil |
| 18 | Multiplicité côté `Commande` | **`1..1`** — une commande appartient à exactement un client |

**Point de vigilance** : questions 13 et 14 illustrent le même piège — un candidat confond
souvent inclusion et extension dès qu'une action "précède" une autre. Le test décisif n'est pas
l'ordre chronologique mais le **caractère systématique ou optionnel** du lien.
