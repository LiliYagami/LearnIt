# Préparation Examen National SIL — Spécialité — TD 2 (12 juillet 2026) — « COOPCAJOU »

*Source : `Epreuve/PDFs/ADITIONALPDFs/SUJET ES TD2 du 12 JUILLET.pdf` (HOREB ACADEMY) —
Durée : 9h à 14h. 4 dossiers : MERISE/UML, SQL, POO (C++/Java), Réseaux/Sécurité.*

Dans le cadre de la mise en œuvre du projet d'informatisation de la gestion de ses activités,
conformément à son schéma directeur, la coopérative agricole COOPCAJOU de Djougou a sollicité les
services d'un cabinet informatique.

COOPCAJOU est spécialisée dans la collecte, la transformation et le conditionnement des noix de
cajou. Les membres de cette coopérative sont des producteurs du département de la Donga.

## Dossier 1 : Distribution de noix

La coopérative est engagée dans une démarche qualité et souhaite améliorer la traçabilité de ses
produits. Elle envisage donc de réorganiser la partie de son système d'information relative à la
gestion des approvisionnements et des ventes.

**Les producteurs** : chaque année, la coopérative accepte, dans une certaine proportion, la
production de producteurs non adhérents. Les producteurs qui sont engagés dans la lutte pour le
respect de l'environnement obtiennent des certifications garantissant leur engagement dans ce
domaine (ISO, COP 21, AGROECOLO, etc.). Pour les producteurs adhérents, on conserve une trace des
différentes certifications qu'ils possèdent (certification et date d'obtention).

La coopérative souhaite conserver dans son système d'information, sur les producteurs, les
informations suivantes : nom et adresse de la société, nom et prénom du responsable de
production. Pour les producteurs adhérents, il faut conserver la date de leur adhésion.

**Les vergers** : un producteur peut exploiter plusieurs vergers. Parmi les caractéristiques d'un
verger, on trouve la variété de la noix, la superficie plantée et le nombre d'arbres à l'hectare.

Pour avoir droit à l'appellation d'origine contrôlée, les productions de noix doivent remplir deux
conditions :
- provenir de vergers situés dans les communes référencées par la réglementation ; ces communes
  sont toutes situées dans le département ;
- correspondre aux variétés de noix Apache, Wichita, Sioux, etc.

**La production** : chaque année la coopérative réceptionne les récoltes de ses producteurs. Afin
d'assurer la traçabilité de cette activité, la coopérative identifie chaque livraison de noix
réalisée par un producteur. Une livraison est caractérisée par le verger dont proviennent les
noix, sa date, le type de produit (frais ou sec) et la quantité livrée.

Après réception, les noix sont triées en fonction de leur taille (annexe 1A). La coopérative
utilise pour cela une calibreuse destinée à répartir la livraison en différents lots de
production. Un lot de production est donc constitué de l'ensemble des noix d'une livraison
conformes à un calibre particulier (annexe 1B).

**Les campagnes de ventes** : les noix sont vendues à des clients qui sont pour l'essentiel des
grossistes, des entreprises exportatrices ou des professionnels des métiers de la bouche
(restaurateurs, pâtissiers).

Une commande client, numérotée et datée, porte sur un seul lot de production déterminé en
fonction de la demande du client (variété de noix, type de produit et calibre). Les informations
concernant le client (nom, adresse, nom et prénom du responsable des achats) doivent être
enregistrées.

Pour chaque commande, il faut également mémoriser les types de conditionnement et les quantités
commandées. Les différents types de conditionnement proposés par la coopérative sont : le sachet
(de 250 g, 500 g et 1 kg), le filet (de 1 kg, 5 kg, 10 kg et 25 kg) et le carton de 10 kg. Une
commande peut par exemple comporter 800 sachets de 1 kg et 300 filets de 10 kg.

**Travail à faire** : en tenant compte des informations fournies ci-dessus et des annexes 1A et
1B, établir :
1. le dictionnaire des données pour la gestion des approvisionnements et des ventes ;
2. le diagramme des classes correspondant.

### Annexe 1A : Les calibres de noix

| N° | Libellé (mm) |
|---|---|
| 1 | < 24 |
| 2 | 24 à 28 |
| 3 | 28 à 30 |
| 4 | 30 à 32 |
| 5 | 32 à 34 |
| 6 | > 34 |

### Annexe 1B : Exemple de livraison

| Champ | Valeur |
|---|---|
| Code Livraison | *(non renseigné sur le sujet)* |
| Date de livraison | *(non renseignée sur le sujet)* |
| Producteur | Les noix de Kilibo — 05 BP 345 TCHAOUROU |
| Verger | V060 Verger des collines |
| Variété | Apache |
| Quantité | 12 000 kg |
| Type de produit | sec |

Lots de production après calibrage :

| Numéro lot | Calibre (mm) | Quantité (kg) |
|---|---|---|
| 1 | 24 à 28 | 4 200 |
| 2 | 28 à 30 | 3 500 |
| 3 | 30 à 32 | 2 900 |

## Dossier 2 : Bases de Données

Dans le cadre de la mise à disposition aux adhérents des plants de meilleure qualité, la
coopérative cultive et commercialise des plants de cajou de différentes variétés. Une base de
données a été créée pour cette gestion dont le schéma relationnel est en annexe 2.

### Annexe 2 : Schéma logique relationnel

```
TypeUsageArbre (Codtype, libellé)
EspèceArbre    (Codeespèce, Nomespèce)
VariétéArbre   (CodVar, nomVar, #Codtype, #Codeespèce)
HauteurArbre   (Codhaut, min, max)
Vente          (#CodVar, #Codhaut, age, prix)
```

**Travail à faire** : écrire en langage SQL les requêtes permettant de :
1. créer les tables `VariétéArbre` et `Vente` sachant que le nom de variété est toujours indiqué
   et que le prix est d'au moins 1000 quelle que soit la vente ;
2. enregistrer le type d'usage d'arbre « fruitier » de code T1 ;
3. augmenter de 3 % le prix de vente de tous les arbres âgés d'au moins 3 ans de la variété
   « Apache » ;
4. afficher le nombre d'espèces ayant plus de trois variétés ;
5. lister les variétés d'arbres ne faisant l'objet d'aucun prix de vente ;
6. afficher le nombre de variétés d'arbres proposés par type d'usage.

## Dossier 3 : Programmation Orientée Objet — Langage C++ ou JAVA

Pour la gestion de l'activité de la culture des plants à mettre à disposition des adhérents, une
application est en cours de développement. Son objectif est d'optimiser l'offre de plants en
fonction des commandes des années précédentes. Le responsable souhaite que la finalisation de
cette application soit prise en charge par la société BENIN SOFT. La description des classes
utilisées figure en annexe 3.

### Annexe 3 : Diagramme et description des classes utilisées

```
VARIETE                                          HAUTEURARBRE
- codevar                                        - codehaut
- nomVar                    *        1..*        - hautMin
+ GetCode                    \        /           - hautMax
+ GetNom                      \      /            + GetCode
+ AjouterVar.                  ◇----             + GethautMin
                               |                  + GethautMax
                               |
                            VENTE
                            - prix
                            + Getprix
                            + Getage
                            + GetVariété
                            + Convient()
                            + GetInfos
                               |
                              1..*
                               |
AGE
- age
+ ...  *(méthode illisible sur le scan source — GetAge() supposé par symétrie
         avec les autres classes, à confirmer)*
```

*Association ternaire : une instance de `Vente` relie une `Variete`, un `Age` et une
`HauteurArbre`, et porte son propre attribut `prix`.*

**Travail à faire** (en utilisant le langage C++ ou JAVA) :
1. définir la classe `VENTE` ;
2. écrire le constructeur de la classe `Vente` ;
3. écrire la méthode `Convient()` de la classe `Vente` ;
4. écrire la méthode `GetInfos()` de la classe `Vente`.

## Dossier 4 : Sécurisation du réseau local (annexe 4)

Dans le cadre de l'ouverture du réseau local sur Internet, il est prévu une réorganisation de
l'architecture du réseau local du comité d'entreprise (CE). Cette réorganisation permettra
d'assurer une sécurisation des données de la coopérative en créant une zone démilitarisée (DMZ).

Pour cela, il est envisagé d'installer le serveur web (`192.168.86.1`) dans la partie DMZ et de
placer un routeur pare-feu (R1) entre la DMZ et le réseau local. Le routeur R2 permettrait
l'accès à Internet. Le schéma du futur réseau est fourni en annexe 4.

### Annexe 4 : Architecture du réseau

```
[Serveur de base de données]              [Serveur Web]
      192.168.200.1                        192.168.86.1
            |                                    |
   ─────────┴───────── (bus LAN)      ────────────┴─────── (bus DMZ)
   |        |        |                            |
 poste1   poste2   poste3                          |
   (Réseau local du CE)                            |
            |                                      |
     192.168.200.254 ──[R1]── 192.168.86.253 ──────┘
                                                    |
                                          192.168.86.254 ──[R2]── 82.103.104.105 ──⚡── Internet
```

R1 relie le réseau local du CE (`192.168.200.0/24`, interface `192.168.200.254`) à la DMZ
(`192.168.86.0/24`, interface `192.168.86.253`). R2 relie la DMZ (interface `192.168.86.254`) à
Internet via son interface publique `82.103.104.105`.

**Travail à faire** :
1. proposer une configuration IP (adresse, masque et passerelle) pour un des trois postes de
   travail du réseau local du CE ;
2. indiquer l'adresse de passerelle devant figurer dans la route par défaut du routeur R1 ;
3. présenter la table de routage du routeur R2.
