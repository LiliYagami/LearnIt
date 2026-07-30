# Examen National de Licence — Spécialité (cas Centre de Formation + Compagnie Aérienne)

*Source : `Epreuve/PDFs/EXAMEN NATIONAL DE LICENCE.pdf` — Durée 2h.*

## Dossier 1 : Modélisation UML

Un centre de formation numérique organise des sessions de formation pour des particuliers ou
employés (« clients »). Le système va de la présentation du catalogue à l'inscription et au
paiement des factures.

- Un client peut **consulter le catalogue sans se connecter**, et discuter avec un
  téléconseiller (conseiller à distance).
- Un client peut s'inscrire pour être informé des nouvelles offres, et annuler son inscription
  **tant que la session n'a pas commencé**.
- Une inscription donne lieu à une ou plusieurs factures, éditées par un téléconseiller et
  payables par différents moyens (carte, virement, mobile money…).
- Une confirmation de paiement est envoyée par le **responsable de formation**, qui réalise
  toutes les actions d'un téléconseiller, et peut en plus éditer des statistiques de relance.
- Un **client** : identifiant, titre, nom, prénoms, email, téléphone, date de naissance, sexe,
  adresse (ville + boîte postale, dans une table séparée car partagée entre plusieurs clients
  d'une même entreprise).
- Un **cours** (catalogue) : intitulé, domaine, date de création, éventuellement date d'arrêt.
- Une **session de formation** relative à un cours : langue, salle, date de démarrage, prix,
  date de création, observation. Un **formateur** (nom, prénom, téléphone, email, niveau
  d'étude, date de naissance) est affecté à une session.
- Une **inscription** : date de création, éventuellement date d'annulation, remise, présence
  (le client a-t-il réellement suivi la session).
- Une **facture** : montant payé, date de paiement (une inscription peut être payée en
  plusieurs fois, donc plusieurs factures).

**Travail à faire :**
1. Identifier les acteurs du système.
2. Élaborer le diagramme des cas d'utilisation.
3. Dégager du texte cinq règles de gestion.
4. Proposer le diagramme de classes du système.

## Dossier 2 : Base de données (compagnie aérienne)

Modèle entité-association donné (résumé) :
- `AVION (NuméroA, Constructeur, Modèle)` **appartient à** `(1,1)` — `(1,n)` `COMPAGNIE (NomC)`.
- `AVION` **effectue** `(1,n)` — `(1,1)` `VOL (NumVol, Jour, HeureDépart, HeureArrivée,
  PlacesLibres)`.
- `COMPAGNIE` **travaille pour** `(1,n)` — `(1,1)` `PERSONNEL (NumPE, Fonction)`.
- `VOL` **s'occupe du** (association N:N) `PERSONNEL`.
- `VOL` **a réservé** `(0,n)` — `(1,n)` `PASSAGER (NumPA)`, avec l'attribut `DateRéservation`.
- `VOL` **part de** `(1,1)` et **arrive à** `(1,1)` deux `AEROPORT (NomA)` distincts
  (`(1,n)` côté aéroport pour chaque association).
- `AEROPORT` **situé à** `(1,1)` — `(1,n)` `VILLE (NomV)`.

**Travail à faire :**
1. Traduire ce modèle entité-association en modèle relationnel.
2. Écrire le code SQL pour :
   a. Créer la table `VOL`.
   b. Afficher la liste des passagers du vol numéro `AF3487`.
   c. Calculer la moyenne du nombre de passagers par avion.
   d. Afficher la liste des compagnies ayant effectué au moins un vol en direction de
      Libreville.

## Dossier 3 : Programmation Orientée Objet — Java

### A. Questionnaire
1. Laquelle de ces affirmations s'applique aux méthodes d'une interface en Java ? a) une
   interface ne peut contenir que des méthodes abstraites b) on peut définir le corps d'une
   méthode dans une interface c) les modificateurs `private`/`protected` peuvent être utilisés
   pour déclarer des méthodes dans une interface d) aucune de ces réponses e) a, b et c sont
   correctes
2. Qu'affiche l'exécution de :
   ```java
   int tab[] = new int[9];
   System.out.print(tab);
   ```
   a) `00000` b) `0` c) la valeur stockée dans `tab[0]` d) *garbage value* e) `0-1-2-3-4-5-6-7-8-9`
3. Comment trier un tableau ? a) `System.sort()` b) `Collection.sort()` c) `Arrays.sort()`
   d) `Array.sort()` e) `Bound.sort()`
4. Laquelle de ces affirmations est correcte ? a) une méthode publique est accessible à toutes
   les autres classes de la hiérarchie b) une méthode publique n'est accessible qu'aux
   sous-classes de sa classe parente c) une méthode publique ne peut être appelée que par
   l'objet de sa classe d) on peut accéder à une méthode publique en appelant l'objet d'une
   classe publique e) toutes les affirmations sont correctes
5. Quelle instruction créer un tableau d'entiers de 5 cases ? a) `Array t = new Array("int",
   5);` b) `int t = new int[5];` c) `int[] t = new int[5];` d) `int[] t = new int[4];`
   e) `Array t = new int[5];`

### B. Exercice
Un magasin importe des articles de l'étranger. Un article est caractérisé par son code
(`codeArticle`), sa marque (`marque`) et son prix hors taxe (`prixHorsTaxe`). Le prix de
transport représente 5 % du prix hors taxe, la taxe douanière 18 %. Le propriétaire gagne 75 %
du prix d'achat (hors taxe + transport + taxe douanière) sur chaque article.

**Travail à faire :** proposer un programme Java définissant la classe `Article` avec :
constructeur adéquat, méthode calculant le prix de transport, méthode calculant la taxe
douanière, méthode donnant le prix minimum de vente.

## Dossier 4 : Réseaux informatiques

Le centre de formation dispose du réseau `192.168.28.0` à subdiviser en **3 sous-réseaux**.

1. Quelle est la classe de cette adresse IP ?
2. Combien de bits doit-on emprunter pour créer ces 3 sous-réseaux ?
3. Quel est le nombre total de sous-réseaux exploitables ?
4. Combien d'hôtes par sous-réseau obtient-on ?
5. Quel est le masque de sous-réseau ?
6. Donnez l'étendue des adresses hôtes disponibles sur le **4ᵉ sous-réseau utilisable**.
