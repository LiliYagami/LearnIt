# Préparation Examen National SIL — Spécialité — TD 3 (19 juillet 2026)

*Source : `Epreuve/PDFs/ADITIONALPDFs/SUJET ES TD3 du 19 JUILLET.pdf` (HOREB ACADEMY) —
Durée : 9h à 14h. 4 dossiers, entièrement QCM : UML, Base de données, POO, Réseaux.*

## Dossier 1 : Modélisation UML

1. Une action qu'un objet peut réaliser s'appelle : a) Une opération b) Une classe c) Une
   fonction d) Une méthode
2. Que doit-on faire lors de l'analyse des besoins principaux d'un projet logiciel ? a) Définir
   toutes les informations nécessaires du futur logiciel b) Découvrir les acteurs et les
   fonctionnalités du futur logiciel c) Décrire une fonctionnalité du futur logiciel d) Définir
   les packages ou les grandes parties du logiciel à créer
3. En Java, une association (dans un diagramme de classes UML) est implémentée par : a) une
   variable d'instance b) une opération c) une variable de classe d) un constructeur
4. Un rôle (dans un diagramme de classes UML) se traduit-il en Java par : a) un nom de variable
   b) une association c) un constructeur d) une opération
5. Entre une classe Véhicule et une classe Roue, quel type de relation est adéquat ? a) Composition
   b) Association c) Héritage d) Agrégation
6. Entre une classe Véhicule et une classe Bateau, quel type de relation est adéquat ? a) Composition
   b) Association c) Héritage d) Agrégation
7. Considérons une association entre une classe Client et une classe Commande. Quelle multiplicité
   mettriez-vous du côté de Commande ? a) 0..1 b) 0..* c) 1..* d) 1..1
8. Qu'est-ce qu'une relation dite `extend` (B --> A) ? a) Le cas d'utilisation A est réalisé avant
   le cas d'utilisation B b) Le cas d'utilisation A a toujours besoin du cas d'utilisation B c) Le
   cas d'utilisation A peut éventuellement avoir besoin du cas d'utilisation B d) Le cas
   d'utilisation B peut éventuellement avoir besoin du cas d'utilisation A
9. Qu'est-ce qu'une relation dite `include` (A --> B) ? a) Le cas d'utilisation A est réalisé
   avant le cas d'utilisation B b) Le cas d'utilisation A a toujours besoin du cas d'utilisation B
   c) Le cas d'utilisation A peut éventuellement avoir besoin du cas d'utilisation B d) Le cas
   d'utilisation B peut éventuellement avoir besoin du cas d'utilisation A
10. Quels sont les types de diagrammes au sein d'UML ? *(plusieurs réponses possibles)* a)
    Diagrammes de structure ou diagrammes statiques b) Diagrammes d'implémentation c) Diagrammes
    de comportement d) Diagrammes de déploiement e) Diagrammes d'interaction ou diagrammes
    dynamiques
11. Quelle organisation édite et normalise aujourd'hui le langage UML ? a) Eclipse Foundation
    b) Apache Software Foundation c) Object Management Group d) OW2 e) Aucune réponse n'est bonne
12. Quelle est la bonne relation entre un acteur « Peintre », un acteur « Artiste » et un acteur
    « Chanteur » ? a) Include b) Agrégation c) Héritage d) Composition e) extends

## Dossier 2 : Base de données

1. Dans la phase de conception d'une base de données, au niveau conceptuel, on : a) recense les
   règles d'organisation b) définit le type de base de données c) recense les règles de gestion
   d) définit l'architecture réseau
2. Dans un modèle conceptuel de données, trouver l'affirmation fausse : a) Une propriété peut se
   retrouver dans plusieurs endroits du modèle b) Une relation peut relier plus de deux objets
   c) Une ou plusieurs propriétés permettent d'identifier de manière unique un objet d) La
   dimension d'une relation est le nombre d'objets rentrant dans la liaison
3. On souhaite sélectionner tous les enregistrements d'une table nommée « PRODUITS ». Choisissez
   la requête SQL convenable : a) `select distinct id from PRODUITS` b) `select * from PRODUITS
   where reference not null` c) `select * from PRODUITS` d) `select * where PRODUITS`
4. L'instruction suivante en SQL : `SELECT nom, count(*) FROM agent WHERE age > 10 GROUP BY age;`
   a) permet de lister le nom de tous les agents de la table agent b) permet d'avoir le nombre
   d'agents de plus de 10 ans c) permet d'avoir le nombre d'agents par tranche d'âge d) ne
   fonctionne pas
5. Comment la communication est-elle établie avec le serveur MySQL ? a) SQL b) Des appels réseau
   c) Un langage de programmation comme C++ d) APIs
6. Quelle instruction est utilisée pour sélectionner une base de données par défaut ? a) USE
   b) CREATE c) DROP d) SCHEMA
7. Quelle commande est utilisée pour afficher toutes les tables existantes dans une base de
   données ? a) SHOW TABLES b) SHOW TABLE c) SHOW d) Aucune de ces réponses
8. Quel est le format correct pour stocker la date dans SQL ? a) `DEC-01-1994` b) `08-1994-12`
   c) `08-DEC-16` d) `1994-12-08`

**Exercice** — Une chaîne hôtelière possédant plusieurs hôtels répartis dans toutes les villes du
Bénin propose l'extrait de base de données relationnelle suivant :

```
HOTEL       (Hotel_ID, Nom_Hotel, Ville)
CHAMBRE     (Chambre_ID, #Hotel_ID, Type_Chambre, Montant_Jour)
RESERVATION (Reservation_ID, Date_Reservation, #Client_ID)
CLIENT      (Client_ID, Nom_Client, Sexe)
RESERVER    (#Chambre_ID, #Hotel_ID, #Reservation_ID, Nbre_jours)
```

Pour chacune des requêtes SQL suivantes, choisissez la ou les réponses justes :

9. Créer la table `RESERVATION` :
   a. `CREATE TABLE RESERVATION (Reservation_ID integer, Date_Reservation Datetime, Client_ID integer, FOREIGN KEY (Client_ID) REFERENCES CLIENT, PRIMARY KEY (Reservation_ID));`
   b. `CREATE TABLE RESERVATION (Reservation_ID integer, Date_Reservation Datetime, Client_ID integer REFERENCES CLIENT, PRIMARY KEY (Reservation_ID));`
   c. `CREATE TABLE RESERVATION (Reservation_ID integer(5) PRIMARY KEY, Date_Reservation Datetime(10), Client_ID integer REFERENCES CLIENT);`
   d. `CREATE TABLE RESERVATION (Reservation_ID integer(5) PRIMARY KEY, Date_Reservation Datetime(10), Client_ID integer FOREIGN KEY REFERENCES CLIENT);`
   e. Aucune réponse n'est juste.
10. Afficher les noms des hôtels qui ont plus de 15 chambres de type « Climatisé » :
    a. `SELECT Nom_Hotel FROM CHAMBRE, HOTEL WHERE CHAMBRE.Hotel_ID = HOTEL.Hotel_ID AND Type_Chambre = 'Climatisé' GROUP BY Hotel_ID, Nom_Hotel HAVING Count(*)>15;`
    b. `SELECT Nom_Hotel FROM CHAMBRE, HOTEL WHERE CHAMBRE.Hotel_ID = HOTEL.Hotel_ID AND Count(*)>15 GROUP BY HOTEL.Hotel_ID, Nom_Hotel HAVING Type_Chambre = 'Climatisé';`
    c. `SELECT Nom_Hotel FROM CHAMBRE, HOTEL WHERE CHAMBRE.Hotel_ID = HOTEL.Hotel_ID GROUP BY HOTEL.Hotel_ID, Nom_Hotel, Type_Chambre HAVING Type_Chambre = 'Climatisé' AND Count(*)>15;`
    d. `SELECT Nom_Hotel FROM CHAMBRE, HOTEL WHERE CHAMBRE.Hotel_ID = HOTEL.Hotel_ID AND Type_Chambre = 'Climatisé' GROUP BY HOTEL.Hotel_ID, Nom_Hotel HAVING Count(*)>15;`
11. Afficher les noms des clients qui n'ont jamais fait de réservation dans la ville de Parakou :
    a. `SELECT Nom_Client FROM CLIENT WHERE Client_ID NOT IN (SELECT * FROM RESERVATION RT, RESERVER R, HOTEL H WHERE RT.Reservation_ID=R.Reservation_ID AND H.Hotel_ID=R.Hotel_ID AND Ville='Parakou');`
    b. `SELECT Nom_Client FROM CLIENT C, RESERVATION RT, RESERVER R, HOTEL H WHERE RT.Reservation_ID=R.Reservation_ID AND H.Hotel_ID=R.Hotel_ID AND C.Client_ID=RT.Client_ID AND Ville <> 'Parakou';`
    c. `SELECT Nom_Client FROM CLIENT WHERE Client_ID NOT IN (SELECT DISTINCT Client_ID FROM RESERVATION RT, RESERVER R, HOTEL H WHERE RT.Reservation_ID=R.Reservation_ID AND H.Hotel_ID=R.Hotel_ID AND Ville='Parakou');`
    d. Aucune réponse juste.
12. Afficher le nombre de chambres de type Climatisé dans un hôtel dont l'identifiant est donné :
    a. `SELECT Count(*) as [Nombre de chambre] FROM CHAMBRE WHERE Type_Chambre='Climatisé' AND Hotel_ID='X';`
    b. `SELECT Count(*) as [Nombre de chambre] FROM CHAMBRE WHERE Hotel_ID=[Identifiant hôtel] GROUP BY Type_Chambre HAVING Type_Chambre='Climatisé';`
    c. `SELECT Count(*) as [Nombre de chambre] FROM CHAMBRE GROUP BY Hotel_ID, Type_Chambre HAVING Type_Chambre='Climatisé'; AND Hotel_ID=[Identifiant hôtel]`
    d. `SELECT Count(*) as [Nombre de chambre] FROM CHAMBRE WHERE Type_Chambre='Climatisé' AND Hotel_ID=[Identifiant hôtel];`
    e. Aucune réponse n'est juste.

## Dossier 3 : Programmation Orientée Objet

*Le sujet source intitule ce dossier « JAVA », mais les questions 1 à 6 portent en réalité sur des
notions C++ (références `&`, `this`, méthodes virtuelles pures, gestion des exceptions) — décalage
présent dans le document original, transcrit tel quel plutôt que corrigé silencieusement.*

1. Soit la déclaration `int a = 7;`. Laquelle des déclarations suivantes est correcte (C++) ?
   a) `int & b = 7;` b) `int & b = &7;` c) `int & b = NULL;` d) `int & b = *a;` e) `int & b = a;`
2. L'instruction `std::cout << f();` avec `int &f() {int a = 5; return a;}` : a) affiche l'adresse
   de a b) affiche la valeur 5 c) provoque une erreur de compilation d) provoque une erreur
   d'exécution
3. En C++, `this` est : a) un pointeur b) une référence c) un pointeur et une référence
   d) Aucune des réponses précédentes
4. En C++, une classe qui hérite d'une méthode virtuelle pure (sans la redéfinir) est : a) abstraite
   b) concrète c) peut être instanciée d) provoque une erreur de compilation
5. En C++, une exception qui n'est pas capturée par une clause `catch` : a) c'est impossible, elle
   doit être obligatoirement capturée par une clause catch b) provoque l'exécution de la fonction
   `std::unexpected` c) provoque l'exécution de la fonction dans laquelle c'est défini d)
   `std::terminate` provoque l'exécution de la fonction `std::catch`
6. En C++, la clause `catch (...)` : a) attrape uniquement les exceptions de type
   `std::exception` b) n'attrape aucune exception c) attrape n'importe quelle exception d)
   attrape uniquement les exceptions de type `...`
7. En Java, la déclaration `int array[][] = new int[][2];` est-elle correcte ? a) Oui b) Non
   c) Cela dépend du compilateur d) Incorrect car `array` est un mot clé
8. La librairie JNDI est associée au package : a) `java.jndi` b) `javax.jndi` c) `javax.naming`
   d) `javax.db`
9. Quel est le résultat de ce code ? `int a = 3; int b = 7; int res = ++a + ++b;
   System.out.printf("%d - %d - %d", a, b, res);` a) 4 - 8 - 8 b) 4 - 8 - 10 c) 4 - 8 - 12
   d) 4 - 8 - 16
10. Quelle est la taille, en nombre d'octets, du type `float` ? a) 1 octet b) 2 octets c) 4
    octets d) 8 octets
11. Quelle est la fonctionnalité de `Class.getInstance()` ? a) Elle invoque le constructeur
    b) Elle a la même fonctionnalité que l'opérateur `new` c) Elle crée un objet si la classe n'a
    pas de constructeur défini d) Aucune de ces réponses
12. `Exception` est une : a) Classe b) Interface c) Classe abstraite d) Autres

## Dossier 4 : Réseaux informatiques

1. Quelle est la plage d'hôtes valide dont l'adresse IP `172.16.10.22 / 255.255.255.240` fait
   partie ? a) 172.16.10.20 à 172.16.10.22 b) 172.16.10.1 à 172.16.10.255 c) 172.16.10.16 à
   172.16.10.23 d) 172.16.10.17 à 172.16.10.31 e) 172.16.10.17 à 172.16.10.30
2. Dans le modèle OSI, le hub est un périphérique de la couche : a) Réseau b) Liaison de données
   c) Application d) Physique e) Application
3. Sur IPTABLES, quelle option permet d'être en mode STATEFUL ? a) `--load-module-stateful`
   b) `-m conntrack --stateful` c) `-A FORWARD` d) `-m conntrack --ctstate RELATED,ESTABLISHED`
4. Lequel parmi ces noms ne désigne pas un protocole de routage ? a) BGP b) OSPF c) RIP d) SNMP
5. Un système de noms de domaine (DNS) ne permet pas : a) d'associer un nom de machine à une
   adresse réseau b) d'associer une adresse réseau à un nom de machine c) d'indiquer le serveur
   de mail d'un domaine d) de localiser géographiquement un ordinateur
6. Un réseau a comme adresse `180.35.128.0` et pour masque `255.255.240.0`. Quelle est l'adresse
   de broadcast ? a) 180.35.255.255 b) 180.35.143.255 c) 180.35.159.25 d) 180.35.192.255
7. Une machine a comme adresse IP `150.56.188.80` et se trouve dans un réseau dont le masque est
   `255.255.240.0`. Quelle est l'adresse du réseau ? a) 150.56.0.0 b) 150.56.128.0
   c) 150.56.176.0 d) Aucune des réponses ci-dessus n'est correcte
8. CRC signifie : a) Cyclic Redundancy Check b) Code Repeat Check c) Code Redundancy Check
   d) Cyclic Repeat Check
9. Lequel des éléments suivants est un protocole de liaison de données ? a) Ethernet b) Protocole
   point à point c) HDLC d) Toutes les réponses sont vraies
10. Lequel des protocoles suivants est le protocole d'accès multiple pour le contrôle d'accès par
    canal ? a) CSMA/CD b) CSMA/CA c) CSMA/CD et CSMA/CA d) Aucune de ces réponses n'est vraie
11. La couche réseau concerne les : a) bits b) frames c) packets d) Aucune de ces réponses n'est
    vraie
12. Dans un réseau de circuit virtuel, chaque paquet contient : a) une adresse complète de la
    source et de la destination b) un numéro court de VC c) seule l'adresse source d) seule
    l'adresse de destination
