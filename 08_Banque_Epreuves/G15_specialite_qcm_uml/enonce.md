# Spécialité SIL — QCM Modélisation UML & Bases de Données

*Source : `Epreuve/G15/epreuve_specialite_sil.pdf` — Durée : 2h.*

## Dossier I : Modélisation UML

1. Que signifie UML ? a) Uniform Modeling Language b) Universal Modeling Language c) Unified
   Modeling Language d) Unique Modeling Language
2. Un acteur est : a) un utilisateur d'un système b) un rôle joué par un utilisateur d'un
   système c) une personne d) une représentation d'une personne
3. Un cas d'utilisation est : a) la fonction d'un système b) une fonctionnalité offerte par un
   système c) la fonction d'un acteur d) le fonctionnement du système
4. Qu'implique une inclusion entre deux cas A et B ? a) A est obligatoirement réalisé avant B
   b) A peut être réalisé avant B c) A est une partie de B d) A a besoin de B
5. Qu'implique une extension entre deux cas A et B ? a) A est obligatoirement réalisé avant B
   b) A peut être réalisé avant B c) A a besoin de B d) A peut éventuellement avoir besoin de B
6. Que faire lors de l'analyse des besoins d'un projet logiciel ? a) définir toutes les
   informations nécessaires au futur logiciel b) découvrir les acteurs et les fonctionnalités du
   futur logiciel c) décrire la fonction du futur logiciel d) définir les grandes parties du
   logiciel à créer
7. Dans un diagramme de classes UML, la généralisation est : a) une relation symétrique
   b) une relation réflexive c) une relation non symétrique où une extrémité a un rôle
   prédominant d) une relation transitive
8. Quelle relation **ne peut pas** exister entre deux cas d'utilisation ? a) Généralisation
   b) Inclusion c) Extension d) Association
9. Quelle est la seule relation pouvant exister entre un acteur et un cas d'utilisation ?
   a) Généralisation b) Inclusion c) Extension d) Association
10. Lequel de ces modificateurs est le plus contraignant ? a) Protected b) Private c) Public
    d) Aucune des réponses précédentes
11. Relation la plus adéquate entre les acteurs **Peintre** et **Artiste** ? a) Inclusion
    b) Extension c) Généralisation d) Composition
12. Relation la plus adéquate entre les classes **Véhicule** et **Propriétaire** ? a) Héritage
    b) Association c) Appartenance d) Composition
13. Relation la plus adéquate entre les cas **Acheter Produit** et **Vérifier Disponibilité** ?
    a) Inclusion b) Extension c) Généralisation d) Agrégation
14. Relation la plus adéquate entre les cas **Lire e-mail** et **S'authentifier** ? a) Inclusion
    b) Extension c) Généralisation d) Composition
15. Relation la plus adéquate entre les classes **Document** et **Feuille** ? a) Composition
    b) Inclusion c) Généralisation d) Agrégation
16. Relation la plus adéquate entre les classes **Formation** et **Cours** ? a) Composition
    b) Agrégation c) Généralisation d) Association
17. Relation la plus adéquate entre les classes **Ordinateur** et **Système d'exploitation** ?
    a) Composition b) Agrégation c) Composition d) Généralisation
18. Relation la plus adéquate entre les classes **Outils** et **Marteau** ? a) Composition
    b) Agrégation c) Généralisation d) Inclusion
19. Que signifie la multiplicité `0..*` ? a) Plusieurs b) Plus d'un c) Exactement un d) Au plus un
20. Quelle multiplicité est la plus adéquate côté **Commande**, pour une association entre les
    classes Commande et Client ? a) 0..1 b) 0..* c) 1..* d) 1..1

## Dossier II : Bases de données

### Partie I : QCM
1. Que signifie SGBD ? a) Système de Gestionnaire de Bases de Données b) Système de Gestionnaire
   en Bases de Données c) Système Gérant les Bases de Données d) Système de Gestion de Bases de
   Données
2. MySQL est un SGBD : a) Réseau b) Objet c) Relationnel d) Hiérarchique
3. La communication entre MySQL et le serveur s'effectue grâce au langage : a) C++ b) SQL
   c) QUEL d) PYTHON

### Annexes (schéma relationnel — gestion de vente d'arbres)

```
TypeUsageArbre  (Codtype, libellé, #Codespèce)
EspèceArbre     (Codespèce, Nomespèce)
VariétéArbre    (CodVar, nomVar, #Codtype)
HauteurArbre    (Codhaut, min, max)
Vente           (#CodVar, #Codhaut, age, prix)
```

*(NB : le document source s'arrête après ces annexes — sans énoncé de « Partie II » explicite
associé à ce schéma sur le scan disponible. Elles sont conservées ici comme référence.)*
