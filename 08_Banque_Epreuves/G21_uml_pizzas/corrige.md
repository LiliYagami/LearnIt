# Corrigé — Modélisation UML (exercices d'application)

## Cas d'utilisation

**Exercice 3 — Pizzas.** `PlaceOrder` (acteur : Acheteur) :
- `PlaceOrder` **`<<include>>`** `IdentifyCustomer` : connaître l'identité/l'adresse du client
  est indispensable pour toute commande livrée — le cas inclus est donc obligatoire.
- `PlaceOrder` **`<<extend>>`** `PayByCredit` : le paiement par carte n'intervient que **si**
  l'acheteur ne paie pas en espèces — relation optionnelle et conditionnelle, donc `extend`
  (point d'extension : « mode de paiement ≠ espèces »), pas `include`.

*Point de méthode : `include` = toujours exécuté (obligatoire) ; `extend` = exécuté seulement
sous condition (optionnel). C'est exactement la distinction déjà vue dans `01_Fondamentaux/UML`.*

**Exercice 4 — Chats.** **Non**, le chat ne doit pas être un acteur : un acteur **interagit
activement** avec le système (envoie des requêtes, reçoit des réponses). Le chat est un objet
**passif**, suivi par le système (via un collier connecté par exemple), il n'initie aucune
interaction. L'acteur principal est le **Propriétaire** ; un **système de géolocalisation**
externe peut être un acteur secondaire. Cas d'utilisation : `Localiser un chat`,
`Consulter l'historique de localisation`, `Enregistrer un chat`, `Recevoir une alerte de zone`.

## Diagramme de séquence

**Exercice 1 — Librairie en ligne** :
`Client → Système : rechercher(critère)` → `Système → Client : afficherRésultats()` →
`Client → Système : consulterDescription(idLivre)` → `Système → Client : afficherDescription()`
→ `Client → Système : ajouterAuPanier(idLivre)` → `Système → Client : confirmerAjout()` →
`Client → Système : passerCommande()`.

**Exercice 2 — Suivi de licence** : suite directe des 10 messages de l'énoncé entre `Candidat`
et `Système` — c'est un cas d'école où le diagramme de séquence **recopie fidèlement l'ordre
chronologique déjà donné en texte**, chaque étape devenant un message horizontal numéroté.

**Exercice 3 — Examen** (acteurs : `Professeur`, `Étudiants`, `Assistants`) :
1. `Professeur → Étudiants : informerDate(date, matière)`
2. `Professeur → Professeur : préparerDocument()` *(auto-message : action interne)*
3. `Professeur → Professeur : copierDocument(nbExemplaires)`
4. `Professeur → Étudiants : distribuer(document)`
5. `Étudiants → Étudiants : rédigerRéponses()`
6. `Étudiants → Professeur : remettreCopies()`
7. `Professeur → Assistants : transmettre(copies, solutions)`
8. `Assistants → Assistants : corriger()`
9. `Assistants → Professeur : retournerCopiesCorrigées()`
10. `Professeur → Professeur : enregistrerNotes()`
11. `Professeur → Étudiants : rendreCopies()`

**Exercice 4 — Login LDAP** (entités : `Employé`, `Servlet de connexion`, `Serveur LDAP`) :
`Employé → Servlet : soumettre(login, motDePasse)` → `Servlet → ServeurLDAP :
authentifier(login, motDePasse)` → `ServeurLDAP → Servlet : résultat(OK/KO)` →
`Servlet → Employé : afficherPage() / afficherErreur()`.

## Diagramme de classes

**Exercice 1 — Clinique vétérinaire** : `Animal(id, nom, #race 0..1, #propriétaire 0..1)` —
propriétaire **et** race optionnels (animal abandonné, ou race non encore traitée dans la
base) ; `Propriétaire(id, nom, adresse, téléphone)` ; `Race(nom)` existe indépendamment
(aucune contrainte de clé étrangère obligatoire depuis Race vers Animal) ; `Médecin(id, nom,
adresse, téléphone)` ; `RendezVous(date, heure, #animal, #médecin)` ; `Affection(nomCommun,
nomScientifique unique)`, reliée à `RendezVous` par une association N:N (plusieurs affections
détectées par rendez-vous) **et** à `Race` par une seconde association N:N indépendante
(« affections courantes par race », qui doit exister même sans `Animal` de cette race traité).

**Exercice 2 — Restaurant** : `Ingredient(nom unique, unité, quantitéStock)` ;
`Plat(id, nom unique)` ; `Composition(#plat, #ingrédient, quantité)` — association N:N
porteuse d'attribut ; `Table(id, capacitéMax)` ; `Serveur(id, nom, adresse, téléphone)` ;
`Client(numFiscal, nom, adresse)` — optionnel sur un repas ; `Repas(date, heureDébut, heureFin,
#table, #serveur, #client 0..1)` ; `Consommation(#repas, #plat, quantité)` — association N:N
porteuse d'attribut (un plat consommé plusieurs fois dans un même repas).

**Exercice 3 — Société de livraison** : `Client(numTVA unique, nom, téléphone, adresse,
#centreAssocié)` ; `CentreLivraison(nom unique, adresse unique)` ; `Coursier(numTVA unique, nom,
téléphone, #centreDeTravail)` — un coursier travaille dans un seul centre (association 1,N) ;
`Colis(codeIdentification unique, poids, type[normale/urgente], #expéditeur, #destinataire,
#centreOrigine, #centreDestination, #coursierAffecté)`. **Point clé** : chaque `Client` a un
centre associé (1,N : un centre dessert plusieurs clients) — c'est distinct des centres
d'origine/destination d'un colis particulier, qui dépendent de l'expéditeur/destinataire de ce
colis précis.

**Exercice 4 — Analyse du diagramme Instructeur/Professeur/Assistant/Cours**

1. **Entre 3 et 7 instructeurs** par cours : côté Cours, `PEnseigner` est `0..1` (0 ou 1
   professeur) et `AEnseigner` est `3..6` (3 à 6 assistants) ⟹ minimum `0+3=3`, maximum `1+6=7`.
2. Professeurs : **1 à 3 cours** chacun (cardinalité `1..3` côté Professeur). Assistants :
   **0 à 2 cours** chacun (cardinalité `0..2` côté Assistant).
3. Schéma relationnel :
   ```
   INSTRUCTEUR (nom, bureau)
   PROFESSEUR  (nom, rang)              -- nom référence Instructeur
   ASSISTANT   (nom, années)            -- nom référence Instructeur
   COURS       (cours#, dept)
   PENSEIGNER  (#nomProfesseur, #cours#, PE-Info)
   AENSEIGNER  (#nomAssistant, #cours#)
   ```
4. Clés minimales : `INSTRUCTEUR(nom)`, `PROFESSEUR(nom)`, `ASSISTANT(nom)`, `COURS(cours#)`,
   `AENSEIGNER(nomAssistant, cours#)` — la paire complète est nécessaire (pas de cardinalité
   `0..1`/`1..1` d'un côté qui permettrait de simplifier). **`PENSEIGNER` peut se contenter de
   `cours#` seul comme clé** : puisque la cardinalité côté Cours est `0..1`, un `cours#` donné
   n'apparaît **jamais plus d'une fois** dans `PENSEIGNER`, donc `cours#` seul suffit à
   identifier une ligne (bien que `(nomProfesseur, cours#)` reste également une clé valide, non
   minimale ici).
5. **Oui** : si l'on matérialise `PENSEIGNER` en fusionnant la clé étrangère `#nomProfesseur`
   directement dans `COURS` (option cohérente vu la cardinalité `0..1`), cette colonne doit
   **autoriser NULL** — un cours peut ne pas encore avoir de professeur affecté (`0` de `0..1`).
   Sans cette fusion (table `PENSEIGNER` séparée), aucune valeur nulle n'est nécessaire.

## QCM

| # | Réponse | Justification |
|---|---|---|
| 1 | B — Diagramme d'activités | Modélise un **flux de processus** (choix, validation, confirmation), pas des échanges de messages entre objets. |
| 2 | A | Un composant est une partie fonctionnelle autonome et remplaçable d'un système. |
| 3 | C | Le diagramme de package organise le modèle en groupes logiques et leurs dépendances. |
| 4 | B | La spécialisation crée des sous-classes à partir d'une classe existante ; la généralisation fait l'inverse (extraire une classe commune à partir de classes similaires) — A décrit en réalité la spécialisation, pas la généralisation, et C est faux (ce sont deux processus inverses, pas l'un un cas particulier de l'autre). |
| 5 | B | Une interface définit un contrat de services exposés par un composant à un autre, sans en être elle-même l'implémentation. |
| 6 | C — Diagramme d'activités | Une « chorégraphie d'étapes » (choisir → payer → livrer) est un **flux de processus métier**, modélisé par un diagramme d'activités. |
