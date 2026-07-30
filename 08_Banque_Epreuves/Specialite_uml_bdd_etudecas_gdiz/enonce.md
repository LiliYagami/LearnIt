# Épreuve de Spécialité — UML, Bases de données, Étude de cas GDIZ

*Source : `Epreuve/PDFs/ÉPREUVE DE SPÉCIALITÉ - SIL.pdf` — Durée : 2 heures.*

*Consignes : toutes les trois parties sont obligatoires. Indiquez simplement, dans l'ordre, le
numéro de chaque question suivi de la (des) lettre(s) correspondant à la bonne réponse. Ne
recopiez pas les questions.*

## Partie 1 : Modélisation UML et Programmation Java/C++

1. Quel diagramme UML décrit l'interaction temporelle entre objets ? a) Diagramme de classes
   b) Diagramme de cas d'utilisation c) Diagramme de séquence d) Diagramme d'état-transition
2. Dans un diagramme de classes, une flèche avec un losange noir représente : a) Une
   association simple b) Une composition c) Une agrégation d) Une dépendance
3. Quel diagramme UML modélise le comportement interne d'un objet ? a) Cas d'utilisation
   b) Classes c) Séquence d) État-transition
4. Dans un diagramme de cas d'utilisation, la relation « include » signifie : a) Un cas dépend
   d'un autre b) Un cas hérite d'un autre c) Un cas contient obligatoirement l'autre d) Les cas
   sont indépendants
5. Quelle est la différence entre agrégation et composition en UML ? a) Aucune b) L'agrégation
   est plus forte que la composition c) La composition implique la dépendance de vie d) La
   composition est optionnelle
6. Quel diagramme UML est utilisé pour représenter les scénarios d'exécution d'un système ?
   a) Diagramme de séquence b) Diagramme de classes c) Diagramme de composants d) Diagramme
   d'activités
7. Quel diagramme UML est utile pour modéliser des processus métier ? a) Séquence b) Activités
   c) Classes d) Déploiement
8. Le stéréotype UML « `<<interface>>` » est utilisé pour : a) Représenter une classe abstraite
   b) Représenter une classe exécutable c) Représenter une relation d'association
   d) Représenter un contrat de services
9. Dans un diagramme de séquence, les messages synchrones sont représentés par : a) Une flèche
   pleine avec pointe fermée b) Une flèche en pointillés c) Une flèche courbée d) Une flèche
   pleine avec pointe ouverte
10. Quel diagramme UML décrit l'architecture logicielle sous forme de modules compilables ?
    a) Diagramme de déploiement b) Diagramme de composants c) Diagramme de classes d) Diagramme
    d'objets

## Partie 2 : Base de données et développement

1. Un SGBD a pour rôle principal : a) Assurer uniquement le stockage des fichiers texte
   b) Gérer la sécurité, la cohérence et la manipulation des données c) Compiler le code source
   d'un programme d) Définir la structure du processeur
2. Dans un modèle relationnel, une clé primaire : a) Peut contenir des doublons b) Peut être
   composée uniquement d'un entier c) Ne peut jamais être utilisée comme clé étrangère
   d) Identifie de manière unique chaque ligne d'une table
3. Quelle est la différence entre une clé primaire et une clé étrangère ? a) La clé primaire est
   toujours numérique, la clé étrangère toujours texte b) La clé primaire est facultative, la
   clé étrangère obligatoire c) La clé primaire identifie les enregistrements, la clé étrangère
   établit une relation d) Elles sont identiques dans tous les cas
4. Quelle normalisation permet d'éliminer les dépendances partielles d'une table ? a) 1NF
   b) 2NF c) 3NF d) BCNF
5. Dans une base de données, l'opération de jointure (JOIN) sert à : a) Supprimer les lignes en
   double b) Fusionner les colonnes d'une même table c) Relier les données de plusieurs tables
   d) Supprimer une table entière
6. Quelle commande SQL permet de donner des droits d'accès à un utilisateur ? a) UPDATE
   b) CREATE c) INSERT d) GRANT
7. Quelle normalisation permet d'éliminer les dépendances partielles d'une table ? a) 1NF
   b) 2NF c) 3NF d) BCNF
8. Parmi les suivants, lequel est un SGBD relationnel ? a) MongoDB b) MySQL c) Neo4j
   d) Cassandra
9. Dans MySQL, un index est principalement utilisé pour : a) Supprimer les doublons d'une table
   b) Accélérer la recherche et les requêtes c) Créer une clé étrangère d) Augmenter la taille
   d'une table
10. La Cohérence (propriété ACID) garantit que la base de données passe d'un état ______ à un
    autre état ______ après l'exécution d'une transaction.

## Partie 3 : Étude de cas — GDIZ

La GDIZ (Glo-Djigbé Industrial Zone) souhaite mettre en place une application de gestion des
entreprises installées dans la zone industrielle. Le système doit permettre d'enregistrer de
nouvelles entreprises avec leurs informations (nom, secteur d'activité, date d'installation,
responsable légal, etc.), d'ajouter et de gérer les employés rattachés à chaque entreprise, de
soumettre des demandes de services (comme la logistique, la sécurité, l'énergie ou
l'exportation) et d'assurer le suivi de ces demandes. Les agents de la GDIZ auront pour rôle de
valider ou rejeter les demandes soumises et de mettre à jour leur statut. Les entreprises
pourront également consulter l'historique des services qui leur ont été fournis.

Pour représenter ce système, un diagramme de cas d'utilisation mettra en évidence les acteurs
principaux (`Entreprise`, `Employé`, `Agent GDIZ`) et leurs interactions avec les
fonctionnalités clés : inscription au système, enregistrement d'une entreprise, ajout d'employé,
soumission d'une demande de service, validation des demandes et consultation de l'historique.

Un diagramme de classes pourra ensuite structurer le système autour de classes comme
`Entreprise` (avec des attributs tels que `idEntreprise`, `nom`, `secteurActivite`,
`dateInstallation`), `Employé` (`idEmploye`, `nom`, `poste`, `contact`), `Service`
(`idService`, `typeService`, `description`), `DemandeService` (`idDemande`, `dateDemande`,
`statut`) et `AgentGDIZ` (`idAgent`, `nom`, `fonction`). Les relations montreront par exemple
qu'une entreprise possède plusieurs employés, qu'elle peut soumettre plusieurs demandes de
service, qu'une demande concerne un seul service et qu'un agent GDIZ peut traiter plusieurs
demandes.

Enfin, un diagramme de séquence pourra illustrer un scénario précis, comme celui d'une
entreprise qui soumet une demande de service. Dans ce cas, l'entreprise interagit avec le
système en choisissant « soumettre une demande », le système crée une instance de
`DemandeService` et l'enregistre, puis notifie un agent GDIZ. L'agent valide ou rejette la
demande, le système met à jour son statut et envoie une notification de retour à l'entreprise.

**Travail à faire :**
1. Proposer le diagramme de cas d'utilisation de ce système.
2. Proposer un diagramme de classes pour le système.
3. Représenter le diagramme de séquence « Soumettre une demande de service ».
