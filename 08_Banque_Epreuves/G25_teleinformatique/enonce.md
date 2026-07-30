# Épreuve de Téléinformatique — Licence SIL

*Source : `Epreuve/G25/Epreuve_Teleinformatique_SIL.pdf` (proposé par M. AKOTONOU). Recueil de
**36 exercices** — le plus volumineux de la banque après `G23`. À utiliser comme banque
d'entraînement au subnetting et aux notions réseau plutôt que comme épreuve chronométrée unique.*

## Exercice 1 — Texte à trous (vocabulaire réseau de base)
Compléter : raison de la mise en réseau (partage de ressources) ; rôle de chaque poste en
peer-to-peer (client et serveur) ; limite du peer-to-peer (sécurité) ; les 3 topologies de base
(bus, étoile, anneau) ; l'ordinateur qui gère les ressources partagées (serveur) ; qui accède
aux ressources dans un réseau client-serveur (le client) ; taille d'une adresse IP (32 bits, 4
groupes de 8 bits) ; les 2 parties d'une IP (NetID/HostID) ; câble à paires torsadées le plus
utilisé (RJ45) ; câble pour hub/switch (droit) vs liaison directe entre 2 PC (croisé).

## Exercice 2 — Classification de réseaux
**Tableau a** : type de réseau selon nombre de PC et présence d'Internet (2 PC sans/avec
Internet, plus de 2 PC sans/avec Internet).
**Tableau b** : type de réseau selon la portée (école, société sur tout le Bénin, société sur un
site, Internet, filiales d'une entreprise).

## Exercice 3 — Questions de cours
17 questions courtes : facteurs de choix d'une topologie, configurations réseau, support de
transmission, hub vs switch, capacité des classes A/B/C, avantages topologie étoile, CSMA/CD,
caractéristiques d'un réseau, avantages paires torsadées, modèle OSI (sigle, buts, avantages),
communication d'égal à égal, PDU, PDU par couche, définition d'un protocole, modèle d'Internet,
couches OSI par fonction (trames, routage, synchronisation).

## Exercice 4 — Classes d'adresses IP
Tableau à compléter (classe, partie réseau, partie hôte) pour : `230.0.3.45`, `172.16.0.1`,
`240.34.0.34`, `134.156.87.5`, `192.168.0.2`, `24.0.0.1`, `221.12.21.75`, `172.16.8.3`,
`192.168.0.5`, `127.0.0.1`, `118.89.67.234`, `199.254.250.223`.

## Exercice 5 — Texte à trous (vocabulaire)
Mots-clés : *interface, fourni, architecture, socle, application, perturbe, productivité,
réseau*. Texte sur le rôle des réseaux informatiques en entreprise et la notion de service
réseau (architecture client-serveur/pair-à-pair, couche application).

## Exercice 6 — PDU et modèles
1. Associer PDU (Trame, Segment, Bits, Données) à leur couche OSI.
2. Tableau de correspondance OSI ↔ TCP/IP.

## Exercice 7 — QCM
1. Rôle d'un switch. 2. Rôle d'un serveur *(plusieurs réponses)*. 3. Rôle d'une passerelle
*(plusieurs réponses)*. 4. Qu'est-ce qu'un client ? 5. Rôle d'un modem-routeur *(plusieurs
réponses)*. 6. Nom des connecteurs réseau (RJ11/RJ45/RJ21/VGA).

## Exercice 8 — Adressage IP et sous-réseaux (réseau `192.168.1.0`, 100 ordinateurs)
17 questions : classe, masque, 1ʳᵉ/dernière adresse, capacité, pertinence de la classe,
broadcast, usage du broadcast, découpage en 8 sous-réseaux (masque, adresses), communication
entre `.120` et `.130`, capacité/pertes par sous-réseau, taux de perte, max de sous-réseaux en
classe C, notation CIDR du sous-réseau n°4.

## Exercice 9 — Questions de cours (réseaux)
10 questions courtes : buts de la mise en réseau, types de serveurs, disposition physique
(topologie), les 7 couches OSI, configurations réseau, ressources partagées, fonction d'un
serveur, causes de dysfonctionnement, équipement de connexion au LAN, définition d'un service
réseau.

## Exercice 10 — Reconnaissance de composants
Identifier et donner le rôle des composants/normes présentés dans 7 figures. *(Figures non
disponibles sur le document scanné source — exercice visuel, non retranscriptible.)*

## Exercice 11 — Questions de cours (approfondi)
10 questions : rôle du routeur et du pont, ce que connecte un switch, couches OSI et type
d'information véhiculée, comparaison OSI/TCP-IP, plages par classe (adresses, masque,
broadcast), plage des adresses privées, avantages du client-serveur, topologie physique vs
logique, fournisseurs d'accès et technologies au Bénin.

## Exercice 12 — Classes, masques et sous-réseaux
Pour `145.245.45.225`, `202.2.48.149`, `192.100.259.0` : classe, masque par défaut, adresse
réseau, masque modifié pour respectivement 60 et 15 sous-réseaux.

## Exercice 13 — Vrai/Faux et calcul
1. Une adresse physique est utilisée à la couche 2 du modèle TCP/IP (V/F).
2. Une adresse IP publique est routable sur Internet (V/F).
3. L'adresse MAC est codée sur 128 bits (V/F).
4. Adresse réseau de `192.168.20.246` masque `255.255.255.224`.
5. Les 3 types de câbles réseau.

## Exercice 14 — Sous-réseaux (`194.170.25.0`, ≥20 sous-réseaux, ≥5 hôtes chacun)
Bits à emprunter, nombre total de sous-réseaux, hôtes par sous-réseau, masque, étendue
d'adresses du premier sous-réseau utilisable.

## Exercice 15 — Plan d'adressage (`220.156.10.0`, 4 départements : 10/20/20/28 machines)
Suffisance de la classe C, caractère routable de l'adresse, masque de sous-réseau.

## Exercice 16 — Banque BAIC (`192.168.10.0`, siège + 5 agences, 26 machines + 1 imprimante/site)
Caractère routable, protocoles routables/non routables, masque, capacité par sous-réseau,
adresse du sous-réseau du siège, adresse du serveur de données.

## Exercice 17 — Questions courtes
Conflit d'adresse IP dupliquée ; adressage public/privé pour 3 types de serveurs ; paramètres
TCP/IP d'un LAN (2 cas) ; 3 avantages des sous-réseaux.

## Exercice 18 — `196.179.110.0`, 10 départements
Classe, capacité, masque optimal, départements ajoutables, machines par département, broadcast
du 3ᵉ sous-réseau.

## Exercice 19 — `214.123.155.0`, 10 sous-réseaux (puis tailles variables VLSM)
Classe et capacité, masque, adresses par sous-réseau, réseau/broadcast du 5ᵉ sous-réseau,
nombre d'adresses réseau distinctes ; puis adaptation VLSM (4 sous-réseaux de 25-30 adresses, 6
de 10 adresses).

## Exercice 20 — Topologie étoile et classes d'adresses
Équipements nécessaires pour 5 postes en étoile (+ schéma) ; adresses réseau de 4 machines de
classes différentes.

## Exercice 21 — Réseaux poste à poste isolés (3 services)
Définition, avantages/inconvénients, problèmes de l'organisation actuelle, changement proposé,
caractéristiques de la nouvelle architecture.

## Exercice 22 — Plan d'adressage (73 machines, 3 sous-réseaux : 21/29/23)
Classe, bits nécessaires, masque, capacité par sous-réseau, première/dernière adresse par
sous-réseau.

## Exercice 23 — Adresses réseau/broadcast et sous-réseaux
1. Réseau/broadcast (masques par défaut) pour `194.40.12.5`, `12.50.0.2`, `145.90.120.5`.
2. `193.10.20.0/24` avec masque `255.255.255.192` : nombre de sous-réseaux, leurs adresses,
   machines par sous-réseau ; masque nécessaire pour 8 sous-réseaux.

## Exercice 24 — OSI et éléments réseau
Sigle et couches OSI + PDU associé ; couches assurant le routage et les services applicatifs ;
adresse réseau de `192.168.35.24/255.255.255.0` ; rôle de Routeur/Pare-feu/DMZ ; rôle de `ping`
et `ipconfig`.

## Exercice 25 — Architecture réseau (schéma)
Nombre de réseaux, adressage proposé, emplacement idéal d'un pare-feu et d'une DMZ. *(Schéma non
disponible sur le document source.)*

## Exercice 26 — Network Classroom (schéma)
Périphériques finaux/intermédiaires, plan d'adressage, nombre de réseaux, rôle et adressage de
la passerelle. *(Schéma non disponible sur le document source.)*

## Exercice 27 — `193.129.65.0` classe C, 6 sous-réseaux physiques
Codage binaire, masque, capacité, adresses des sous-réseaux, plages, broadcast des sous-réseaux
n°5 et n°3.

## Exercice 28 — Diagnostic de panne
`Routeur1: 192.168.1.33/27`, `PC1: 192.168.1.60/27`, `Routeur2: 192.168.1.56/27`,
`Interface: 192.168.1.65/27`, `PC2: 192.168.1.97/27`. PC2 ne communique pas avec PC1 : identifier
l'erreur et proposer une solution.

## Exercice 29 — `140.25.0.0` classe B, sous-réseaux de 100 machines avec extension prévue
Masque (en prévoyant l'extension), nombre de sous-réseaux ; adresses des 9 premiers et 3
derniers sous-réseaux, plage du sous-réseau n°3.

## Exercice 30 — Bits empruntés et capacité
Réseau classe B masque `255.255.240.0`, puis réseau classe A masque `255.248.0.0` : bits
empruntés, sous-réseaux possibles, bits/hôtes restants, machines par sous-réseau.

## Exercice 31 — Identification de réseaux sur schéma
*(Schéma non disponible sur le document source.)*

## Exercice 32 — Conversion notation décimale pointée → CIDR
8 couples adresse/masque à convertir en notation CIDR (`/X`).

## Exercice 33 — `200.100.1.0/24`, 18 hôtes par sous-réseau
Caractère routable, classe, adresse réseau, charge du réseau, bits nécessaires, capacité par
sous-réseau, nombre max de sous-réseaux, leurs adresses, broadcast et 9ᵉ adresse du sous-réseau
n°3.

## Exercice 34 — Réseau de 5 machines (IP + MAC), masque `/24`
Caractéristiques IP vs MAC, topologie utilisée, adresse et classe du réseau (privée/publique),
extension à +10 puis +240 machines.

## Exercice 35 — 5 stations, comparaison IP/MAC et détection d'erreurs
Tableau de comparaison IP/MAC (4 critères) ; identifier 3 erreurs dans les adresses fournies.

## Exercice 36 — Tableau comparatif Intranet / Extranet / Internet
Selon : type, couverture géographique, taille, accès, information véhiculée, sécurité, type
d'utilisateur, protocole, adressage, vitesse.
