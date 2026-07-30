# Corrigé — QCM Spécialité (UML, BDD, POO, Réseaux)

## Dossier I : Modélisation UML
| # | Réponse | Justification |
|---|---|---|
| 1 | b | `A → B` en `<<include>>` signifie que l'exécution de A **requiert systématiquement** celle de B (contrairement à `<<extend>>`, qui est conditionnel/optionnel). |
| 2 | d — `1..1` | La multiplicité indiquée à l'extrémité `Patient` d'une association exprime *combien d'instances de `Patient` sont liées à une instance de `Consultation`* : une consultation concerne toujours **exactement un** patient. |
| 3 | a — Composition | Une table appartient à une salle donnée et n'a pas de sens en dehors d'elle (lien fort, losange plein). |
| 4 | a — Composition | Un fichier n'existe pas indépendamment de son répertoire ; supprimer le répertoire supprime ses fichiers — exemple classique de composition. |
| 5 | b | La phase d'analyse préliminaire vise à identifier **qui** utilise le système (acteurs) et **ce qu'il doit faire** (cas d'utilisation/fonctionnalités), pas encore le détail technique. |
| 6 | b — Faux | « Binaire » qualifie l'**arité** de l'association (elle relie exactement 2 classes), pas sa navigabilité. Une association binaire peut très bien être unidirectionnelle. |

## Dossier II : Bases de Données
| # | Réponse | Justification |
|---|---|---|
| 1 | a — `ALTER` | `ALTER TABLE ... MODIFY/CHANGE ...` sert à modifier la structure d'une table existante. |
| 2 | a — `HAVING` | `WHERE` filtre les lignes avant regroupement, `HAVING` filtre les groupes après `GROUP BY`. |
| 3 | a — `Varchar` | Type à longueur **variable** : l'espace occupé dépend de la donnée réellement stockée ; `Char` réserve toujours une longueur fixe. |
| 4 | d | `AVG()` est la fonction d'agrégation SQL standard pour une moyenne (`moyenne()` n'existe pas en SQL) ; inclure `Numagent` dans le `SELECT` sans `GROUP BY` serait de plus syntaxiquement invalide aux côtés d'un agrégat. |
| 5 | ⚠️ c (avec réserve) | Structurellement, seule la forme `SELECT departement, MIN(sal) FROM ... GROUP BY departement;` est correcte (les options a et d omettent une information ou une clause nécessaire, b regroupe sur un critère incohérent avec la colonne affichée). **Cependant** l'option c référence une table `employes` qui n'existe pas dans le schéma donné (`agent`) — vraisemblablement une coquille du document source pour `agent`. Réponse attendue : la structure de c, appliquée à la table `agent`. |

## Dossier III : Programmation orientée objet
| # | Réponse | Justification |
|---|---|---|
| 1 | a — `private` | Accessible uniquement depuis la classe elle-même (le plus restrictif, avant `protected`, `package`/défaut, puis `public`). |
| 2 | a — une variable d'instance | Une association de multiplicité `1` ou `0..1` se traduit par un attribut/référence membre pointant vers l'objet lié. |
| 3 | a — un nom de variable | Le rôle nomme l'extrémité de l'association, ce qui devient le nom de la variable/référence membre correspondante. |
| 4 | c | Un constructeur initialise l'état de l'objet **et** construit ses données membres — ces deux formulations décrivent la même action de mise en place initiale de l'objet. |
| 5 | a — La somme = 16 | `val(5, 10)` : `x = ++a` (pré-incrément : `a` devient `6` **avant** l'affectation) ⟹ `x = 6` ; `y = b++` (post-incrément : `y` reçoit la valeur **avant** incrémentation) ⟹ `y = 10`. `somme() = x + y = 16`. *(Le raisonnement reste valable quelle que soit la valeur exacte du second argument : `x` = argument+1 par pré-incrément, `y` = argument par post-incrément.)* |

## Dossier IV : Téléinformatique et Réseaux
| # | Réponse | Justification |
|---|---|---|
| 1 | c — Token Ring | Étoile et Bus décrivent un câblage **physique** ; Token Ring désigne une méthode d'accès/circulation logique du jeton, exemple classique de **topologie logique** indépendante du câblage réel. |
| 2 | e — `172.16.10.17` à `172.16.10.30` | Masque `/28` (`255.255.255.240`) ⟹ blocs de 16 adresses. `172.16.10.22` appartient au bloc `.16`–`.31` : réseau `.16`, diffusion `.31`, plage hôtes utilisable = `.17` à `.30`. |
| 3 | b — Liaison de données | Le switch commute les trames selon les adresses MAC (couche 2 du modèle OSI). |
| 4 | c — ARP | *Address Resolution Protocol* : résout une adresse IP locale en adresse MAC (RARP fait l'inverse : MAC → IP). |
