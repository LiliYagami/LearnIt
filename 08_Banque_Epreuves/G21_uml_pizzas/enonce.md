# Modélisation UML — Épreuve d'examen et exercices d'application

*Source : `Epreuve/G21/Epreuve_Modélisation_UML.pdf` — recueil de 4 séries d'exercices
(cas d'utilisation, séquence, classes) + QCM final.*

## Diagramme de cas d'utilisation

**Exercice 3 — Commande de pizzas.** Un système web permet de commander des pizzas livrées à
domicile : recherche d'articles, ajout au panier (répétable), indication de l'adresse de
livraison, informations de carte de crédit si le paiement n'est pas en espèces. Le système
permet aussi de s'inscrire (nom, adresse enregistrés pour ne pas les ressaisir).
**Travail à faire :** développer le cas d'utilisation `PlaceOrder`, montrant sa relation avec
deux cas déjà spécifiés : `IdentifyCustomer` (inscription/connexion) et `PayByCredit` (paiement
carte).

**Exercice 4 — Suivi de chats.** Modéliser un logiciel de suivi de localisation de chats pour
leurs propriétaires. *Question : le « chat » doit-il être un acteur ?*

## Diagramme de séquence

**Exercice 1 — Librairie en ligne.** Le client recherche dans le catalogue, consulte la
description d'un livre sélectionné, l'ajoute au panier, puis passe à la caisse.

**Exercice 2 — Suivi de demande de licence.**
1. Le candidat demande à suivre le statut. 2. Le système affiche le formulaire de connexion.
3. Le candidat saisit ses identifiants. 4. Il les soumet. 5. Le système le valide. 6. Le système
affiche le formulaire de numéro de suivi. 7. Le candidat saisit le numéro. 8. Il le soumet.
9. Le système récupère les infos. 10. Le système les affiche.

**Exercice 3 — Déroulement d'un examen.** Le professeur informe les étudiants (date, matière),
prépare le document (avec solutions), le copie, le distribue. Les étudiants rédigent et
remettent leurs copies. Le professeur les transmet aux assistants (avec les solutions) pour
correction. Il enregistre ensuite les notes et rend les copies. *Indiquer le moment de
participation de chaque acteur et l'opération de chaque interaction.*

**Exercice 4 — Connexion LDAP.** Diagramme de séquence simple pour un login (login/mot de
passe) d'un employé depuis un navigateur vers un serveur LDAP, entités : Employé, Servlet de
connexion.

## Diagramme de classes

**Exercice 1 — Clinique vétérinaire.** Chaque animal (nom, race éventuelle, propriétaire, id
unique) — un animal peut être sans propriétaire. Chaque propriétaire (nom, adresse, téléphone,
id unique). Une race peut être enregistrée même sans animal traité de cette race. Chaque
rendez-vous a un médecin responsable, une date/heure, concerne un animal (et son propriétaire).
Chaque médecin (nom, adresse, téléphone, id unique). Un rendez-vous peut détecter plusieurs
affections (nom commun + nom scientifique unique). On veut aussi stocker les affections les
plus courantes par race, même sans animal traité.

**Exercice 2 — Restaurant.** Chaque ingrédient (nom unique, unité de mesure, quantité en stock).
Chaque plat (nom unique, id) est composé de plusieurs ingrédients en quantité donnée ; un
ingrédient peut être utilisé dans plusieurs plats. Plusieurs tables (id unique, capacité max).
Chaque repas (date, heure début/fin, table, serveur responsable) consomme plusieurs plats (un
même plat pouvant être consommé plusieurs fois). Chaque serveur (id, nom, adresse, téléphone).
On veut parfois enregistrer le client (numéro fiscal, nom, adresse) du repas.

**Exercice 3 — Société de livraison.** Chaque client (numéro TVA unique, nom, téléphone,
adresse) envoie un colis à un autre client via le site web (poids, type normal/urgent), reçoit
un code d'identification unique. Le colis est livré à un centre de livraison (nom/adresse
uniques) choisi par le client, acheminé vers le centre du destinataire, puis remis par un
coursier (numéro TVA unique, nom, téléphone, travaillant dans un seul centre). Chaque client a
un centre associé (le plus proche). Un coursier est affecté au colis dès son entrée dans le
système.

**Exercice 4 — Analyse d'un diagramme UML donné.**
```
Instructeur (nom PK, bureau)
   ├── Professeur (rang)   — 1..3 — PEnseigner — 0..1 — Cours (cours# PK, dept)
   └── Assistant (années)  — 0..2 — AEnseigner — 3..6 — Cours
```
1. D'après le diagramme, quel est le nombre total minimum et maximum d'instructeurs pour un
   cours donné ?
2. Quelle est la charge minimale et maximale d'enseignement (nombre de cours) pour les
   professeurs ? Pour les assistants ?
3. Traduire le diagramme en schéma relationnel.
4. Spécifier une clé minimale pour chaque relation de la question 3.
5. Votre solution exige-t-elle des attributs autorisant les valeurs nulles (par défaut interdit) ?

## QCM — Conception et diagrammes UML

1. Pour montrer le flux d'un processus d'inscription (choix, validation, confirmation), quel
   diagramme utiliser ? A) Communication B) Activités C) Séquence D) États
2. Dans un diagramme de composants, un « composant » représente : A) un sous-système/partie
   fonctionnelle autonome B) l'interface utilisateur d'une application C) un objet en mémoire
   D) un acteur extérieur
3. Rôle d'un diagramme de package : A) décrire la hiérarchie des classes B) illustrer les
   dépendances entre objets C) organiser les éléments du modèle en groupes et leurs dépendances
   D) représenter les interactions acteurs/système
4. Différence généralisation/spécialisation : A) la généralisation dérive une nouvelle classe
   d'une classe existante B) la spécialisation définit des sous-classes d'une classe existante
   C) la généralisation est un cas particulier de spécialisation D) aucune réponse correcte
5. Que représente une « interface » dans un diagramme de composants ? A) un composant autonome
   B) un point de connexion entre deux composants, définissant les services exposés C) un
   composant de gestion des interactions utilisateurs D) une classe de données et comportements
6. Pour orchestrer une « Commande en Ligne » (choisir, payer, livrer), quel diagramme représente
   cette chorégraphie d'étapes ? A) Diagramme de classes B) Diagramme de composants
   C) Diagramme d'activités D) Diagramme de déploiement
