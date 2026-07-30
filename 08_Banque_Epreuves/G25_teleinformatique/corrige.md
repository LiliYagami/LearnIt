# Corrigé — Téléinformatique (36 exercices)

## Exercice 1
Partage / des ressources · Client / Serveur (chaque poste joue les deux rôles) · Peer-to-peer
simple → ne garantit aucune mesure de **sécurité** · Bus, Étoile, Anneau · Serveur · Client /
réseau client-serveur · 32 bits, 4 groupes de 8 bits · 2 parties : NetID (réseau) / HostID
(hôtes) · RJ45 · câble **droit** (hôte-switch) et **croisé** (liaison directe entre 2 PC).

## Exercice 2
**a)** 2 PC sans Internet = réseau poste à poste (LAN) · 2 PC avec Internet = LAN + accès WAN ·
Plus de 2 PC sans Internet = LAN · Plus de 2 PC avec Internet = LAN + accès WAN (Intranet).
**b)** École = LAN · Société sur tout le Bénin = WAN · Société sur un site = LAN · Internet =
WAN (le plus grand) · Filiales dispersées = WAN.

## Exercice 3
1. Coût, fiabilité, facilité d'installation, évolutivité. 2. Poste à poste / Client-serveur.
3. Medium physique par lequel circule un signal entre équipements. 4. Paires torsadées, câble
coaxial, fibre optique. 5. Hub = diffuse à tous les ports (1 domaine de collision) ; Switch =
commute selon l'adresse MAC destination (1 domaine de collision par port). 6. A : 2²⁴−2 =
16 777 214 ; B : 2¹⁶−2 = 65 534 ; C : 2⁸−2 = 254. 7. Panne d'un poste sans impact sur les
autres, ajout/retrait facile, diagnostic centralisé. 8. *Carrier Sense Multiple Access with
Collision Detection* — écoute du support avant émission ; arrêt et réémission différée en cas
de collision détectée. 9. Topologie, étendue (LAN/MAN/WAN), support de transmission, protocole.
10. Coût faible, installation facile/flexible. 11. *Open Systems Interconnection* — créé pour
l'interopérabilité entre équipements de constructeurs différents ; avantages : modularité,
standardisation, facilité de dépannage. 12. Communication directe entre entités de même niveau,
sans relation hiérarchique. 13. *Protocol Data Unit*, unité de données échangée à un niveau du
modèle OSI. 14. 7-Données, 6-Données, 5-Données, 4-Segment, 3-Paquet, 2-Trame, 1-Bit. 15.
Ensemble de règles régissant l'échange entre deux entités. 16. TCP/IP. 17. Découpage en trames =
Liaison (2) ; routage = Réseau (3) ; synchronisation des échanges = Session (5).

## Exercice 4
| Adresse | Classe | Réseau | Hôte |
|---|---|---|---|
| 230.0.3.45 | D (multicast) | — | — |
| 172.16.0.1 | B | 172.16 | 0.1 |
| 240.34.0.34 | E (réservée) | — | — |
| 134.156.87.5 | B | 134.156 | 87.5 |
| 192.168.0.2 | C | 192.168.0 | 2 |
| 24.0.0.1 | A | 24 | 0.0.1 |
| 221.12.21.75 | C | 221.12.21 | 75 |
| 172.16.8.3 | B | 172.16 | 8.3 |
| 192.168.0.5 | C | 192.168.0 | 5 |
| 127.0.0.1 | — (loopback réservé) | — | — |
| 118.89.67.234 | A | 118 | 89.67.234 |
| 199.254.250.223 | C | 199.254.250 | 223 |

## Exercice 5
1-**socle** · 2-**productivité** · 3-**perturbe** · 4-**application** · 5-**architecture** ·
6-**fourni** · 7-**réseau** · 8-**interface**.

## Exercice 6
1. Trame=Liaison(2) · Segment=Transport(4) · Bits=Physique(1) · Données=Application/
   Présentation/Session (5-6-7) · *(Paquet=Réseau(3), non listé dans l'énoncé mais à retenir)*.
2. OSI(5,6,7)→TCP/IP **Application** · OSI(4)→**Transport** · OSI(3)→**Internet** ·
   OSI(1,2)→**Accès réseau**.

## Exercice 7
1. b (transmettre des données entre ordinateurs). 2. a, b, c (selon le type de serveur :
profils, fichiers personnels, logiciels partagés — un serveur peut remplir ces trois rôles).
3. a, b (protection et filtrage — enregistrer les connexions relève plutôt d'un serveur
proxy/journal). 4. c (un ordinateur connecté au réseau). 5. a, b, c (les trois décrivent le rôle
d'un modem-routeur : accès + échange + routage). 6. b — RJ45.

## Exercice 8 (192.168.1.0, classe C, 100 machines)
1. Classe C. 2. Masque `255.255.255.0`. 3. Première : `.1`. 4. Dernière : `.254`. 5. 100 (les
254 possibles suffisent). 6. Oui, classe C adaptée (évite le gaspillage d'une classe B).
7. Broadcast `192.168.1.255`. 8. Envoyer un message à toutes les machines du réseau (ARP,
DHCP Discover…). 9-10. 8 sous-réseaux ⟹ 3 bits empruntés ⟹ masque `255.255.255.224` (`/27`).
11. Sous-réseaux : `.0, .32, .64, .96, .128, .160, .192, .224`. 12. **Non** : `.120` (bloc
96-127) et `.130` (bloc 128-159) sont dans des sous-réseaux différents. 13. 32 adresses par
bloc, 30 utilisables. 14. 14 adresses supplémentaires perdues (16 adresses réseau/broadcast
après découpage contre 2 avant). 15. ≈ 5,5 % (14/256). 16. 64 sous-réseaux maximum (6 bits
empruntés, 2 bits/2 hôtes restants, masque `/30`). 17. Sous-réseau n°4 = bloc `.128-.159` ⟹
ex. `192.168.1.129/27`.

## Exercice 9
1. Partage de ressources, communication, centralisation de la gestion. 2. Serveur de fichiers,
d'impression, web/messagerie. 3. Topologie. 4. Physique, Liaison, Réseau, Transport, Session,
Présentation, Application. 5. Poste à poste / Client-serveur. 6. Fichiers, imprimantes, accès
Internet. 7. Fournir des services/ressources aux clients qui en font la demande. 8. Câble
endommagé, carte réseau défectueuse, connecteur mal serti, interférences, équipement en panne.
9. Carte réseau + câble (ou switch). 10. Fonctionnalité fournie par un serveur aux clients via
le réseau (partage, messagerie, DNS…), au niveau applicatif.

## Exercice 10
*Figures non disponibles sur le document scanné — exercice visuel non retranscriptible.*

## Exercice 11
1. Routeur = interconnecte des réseaux, route au niveau IP (couche 3). Pont = relie deux
segments au niveau MAC (couche 2), réduit les domaines de collision. 2. Plusieurs équipements
terminaux d'un même réseau local. 3. Voir tableau OSI de l'Exercice 3.14. 4. Voir Exercice 6.2.
5. A : `1.0.0.0-126.255.255.255`, masque `/8`, broadcast `x.255.255.255` ; B :
`128.0.0.0-191.255.255.255`, masque `/16` ; C : `192.0.0.0-223.255.255.255`, masque `/24`.
6. Privées : `10.0.0.0/8`, `172.16.0.0/12` (172.16-172.31), `192.168.0.0/16`. 7. Sécurité/gestion
centralisée, sauvegardes centralisées, meilleures performances à grande échelle, contrôle
d'accès unifié. 8. Physique = câblage réel ; logique = chemin réel emprunté par les données
(peut différer, ex. étoile physique / bus logique via hub). 9-10. Variable selon la période
(ex. Bénin Télécoms/SBIN, MTN, Moov Africa ; technologies ADSL et fibre optique/4G).

## Exercice 12
| Adresse | Classe | Masque déf. | Réseau | Masque modifié |
|---|---|---|---|---|
| 145.245.45.225 | B | `/16` | 145.245.0.0 | 60 sous-réseaux ⟹ n=6 ⟹ `/22` (255.255.252.0) |
| 202.2.48.149 | C | `/24` | 202.2.48.0 | 15 sous-réseaux ⟹ n=4 ⟹ `/28` (255.255.255.240) |
| 192.100.259.0 | — | — | — | ⚠️ `259` n'est pas un octet valide (max 255) — erreur dans le document source, à vérifier sur ton exemplaire. |

## Exercice 13
1. **Vrai**. 2. **Vrai**. 3. **Faux** (48 bits, pas 128 — 128 bits, c'est une adresse IPv6).
4. `192.168.20.246` masque `/27` (blocs de 32, bloc `224-255`) ⟹ réseau `192.168.20.224`.
5. Paire torsadée, coaxial, fibre optique.

## Exercice 14 (194.170.25.0, ≥20 sous-réseaux, ≥5 hôtes)
1. 5 bits empruntés (`2⁵=32≥20`, reste 3 bits hôtes ⟹ `2³−2=6≥5` ✓). 2. 32 sous-réseaux.
3. 6 hôtes/sous-réseau. 4. Masque `/29` = `255.255.255.248`. 5. Premier sous-réseau
`194.170.25.0/29` : hôtes `.1` à `.6`.

## Exercice 15 (220.156.10.0, classe C, 10/20/20/28 machines)
1. **Oui** : le plus grand département (28) tient dans `2⁵−2=30` hôtes ⟹ 5 bits hôtes, 3 bits
sous-réseau (8 sous-réseaux possibles pour 4 besoins). 2. **Oui, routable** : `220.156.10.0`
n'appartient à aucune plage privée (10.x, 172.16-31.x, 192.168.x). 3. Masque `/27` =
`255.255.255.224` (8 sous-réseaux de 30 hôtes, suffisant pour 10/20/20/28).

## Exercice 16 (BAIC, 192.168.10.0, 6 sites, 27 postes/site)
1. **Non routable** : `192.168.x.x` est une plage privée (RFC 1918). 2. Routables : IP, IPX.
Non routable : NetBEUI. 3. `27≥`⟹5 bits hôtes (`2⁵−2=30`), 6 sites⟹3 bits sous-réseau ⟹ masque
`/27` = `255.255.255.224`. 4. 30 hôtes max. 5. Sous-réseau n°0 (siège) = `192.168.10.0/27`.
6. Dernier sous-réseau utilisé (n°5, bloc `.160-.191`), dernière adresse utilisable =
`192.168.10.190`.

## Exercice 17
1. **Conflit d'adresse IP** : au moins une des deux machines ne peut plus communiquer
correctement (message d'erreur système). 2. a) Privée (intranet) b) Publique (accessible
depuis Internet) c) Privée. 3. Configuration **automatique (DHCP)** ou **statique/manuelle**.
4. Réduction du trafic de diffusion, meilleure sécurité (isolation), gestion facilitée par
segment.

## Exercice 18 (196.179.110.0, classe C, 10 départements)
1. Classe C. 2. 254 machines max (sans sous-réseau). 3. `2⁴≥10` ⟹ masque `/28` =
`255.255.255.240`. 4. `16−10=6` départements ajoutables. 5. `2⁴−2=14` machines/département.
6. 3ᵉ sous-réseau (bloc `.32-.47`) ⟹ broadcast `196.179.110.47`.

## Exercice 19 (214.123.155.0, classe C, 10 sous-réseaux puis VLSM)
1. Classe C, 254 machines max. 2. `2⁴≥10` ⟹ masque `/28` = `255.255.255.240`. 3. 16 adresses
par sous-réseau, 14 utilisables. 4. 5ᵉ sous-réseau utilisable (bloc `.64-.79`, index 4 à partir
de 0) : réseau `214.123.155.64`, broadcast `214.123.155.79`. 5. `2⁴=16` adresses réseau
distinctes. **VLSM** : 4 sous-réseaux de 25-30 adresses ⟹ `/27` (32 adresses, 30 utilisables) ;
6 sous-réseaux de 10 adresses ⟹ `/28` (16 adresses, 14 utilisables). Détail : `.0/27, .32/27,
.64/27, .96/27` (grands) puis `.128/28, .144/28, .160/28, .176/28, .192/28, .208/28` (petits).
Total adresses utilisées : `4×32+6×16=224` (sur 256) ; total hôtes utilisables :
`4×30+6×14=204`.

## Exercice 20
1. Étoile de 5 postes ⟹ **1 switch/hub** (≥5 ports) + **5 câbles droits** RJ45 (un par poste).
2. `132.10.3.9` (classe B) ⟹ réseau `132.10.0.0` · `120.2.7.1` (classe A) ⟹ `120.0.0.0` ·
`194.168.5.10` (classe C) ⟹ `194.168.5.0` · `191.18.2.100` (classe B) ⟹ `191.18.0.0`.

## Exercice 21
1. Réseau où chaque poste est à la fois client et serveur, sans serveur dédié. 2. Avantages :
simple, peu coûteux, rapide à installer. Inconvénients : sécurité limitée, pas de sauvegarde
centralisée, difficile à faire évoluer. 3. Réseaux isolés (pas de communication inter-services),
transfert de fichiers lent et peu sûr (disquette). 4. Interconnecter les 3 réseaux (switch/
routeur central), envisager une architecture client-serveur. 5. Backbone unique, serveur(s)
centralisé(s), sécurité et sauvegardes centralisées, administration unifiée.

## Exercice 22 (73 machines, 3 sous-réseaux : 21/29/23)
1. Classe C (adressage privé, ex. `192.168.x.x`). 2. Plus grand besoin = 29 ⟹ `2⁵−2=30≥29` ⟹
5 bits hôtes ; 3 sous-réseaux ⟹ 2 bits empruntés. 3. Masque `/26` = `255.255.255.192`.
4. `2⁶−2=62` machines/sous-réseau. 5. Ex. base `192.168.1.0/26` : SR1 `.1`→`.62`, SR2
(`.64/26`) `.65`→`.126`, SR3 (`.128/26`) `.129`→`.190`.

## Exercice 23
1. `194.40.12.5` (C) ⟹ réseau `194.40.12.0`, broadcast `.255` · `12.50.0.2` (A) ⟹ réseau
`12.0.0.0`, broadcast `12.255.255.255` · `145.90.120.5` (B) ⟹ réseau `145.90.0.0`, broadcast
`145.90.255.255`.
2. `193.10.20.0/24` avec masque `/26` : a) `2²=4` sous-réseaux. b) `.0, .64, .128, .192`.
c) `2⁶−2=62` machines/sous-réseau. Masque pour 8 sous-réseaux : `2³=8` ⟹ `/27` =
`255.255.255.224`.

## Exercice 24
1. OSI = *Open Systems Interconnection*. 7-Application(Données) 6-Présentation(Données)
5-Session(Données) 4-Transport(Segment) 3-Réseau(Paquet) 2-Liaison(Trame) 1-Physique(Bit).
2a. Réseau (3). 2b. Application (7). 3. **a) `192.168.35.0`**. 4. Routeur = interconnecte des
réseaux ; Pare-feu = filtre le trafic selon des règles de sécurité ; DMZ = zone isolée pour les
serveurs exposés à l'extérieur, protégeant le réseau interne. 5. `ping` = teste l'accessibilité
d'une machine distante (ICMP) ; `ipconfig` = affiche/configure les paramètres IP locaux
(Windows).

## Exercices 25, 26, 31
*Schémas non disponibles sur le document scanné source — exercices visuels non
retranscriptibles. Méthode générale applicable : compter les périphériques finaux (PC,
imprimantes, serveurs) et intermédiaires (switch, routeur) visibles ; attribuer une adresse
réseau par segment séparé par un routeur ; placer une éventuelle DMZ entre le pare-feu externe
(vers Internet) et le pare-feu interne (vers le LAN) ; la passerelle d'un réseau est l'adresse
de l'interface du routeur qui permet d'en sortir.*

## Exercice 27 (193.129.65.0, classe C, 6 sous-réseaux)
1. `193=11000001`, `129=10000001`, `65=01000001`, `0=00000000`. 2. `2³=8≥6` ⟹ masque `/27` =
`255.255.255.224`. 3. `2⁵−2=30` machines max. 4. Sous-réseaux : `.0, .32, .64, .96, .128, .160,
.192, .224` (8 possibles, 6 utilisés). 5. Ex. SR1 (`.0`) : `.1`-`.30`, broadcast `.31` — même
méthode pour chaque bloc de 32. 6. SR n°5 (bloc `.128-.159`, index 5 à partir de 1) ⟹ broadcast
`.159`. SR n°3 (bloc `.64-.95`) ⟹ broadcast `.95`.

## Exercice 28 (diagnostic de panne)
1. **Erreur** : `PC2 (192.168.1.97/27)` est dans le sous-réseau `.96-.127`, mais l'interface de
`Routeur2` censée le desservir (`192.168.1.65/27`) est dans le sous-réseau `.64-.95` — PC2 n'est
donc **pas dans le même sous-réseau que sa passerelle**, il ne peut pas la joindre. De plus,
`Routeur2 (.56/27)` chevauche le sous-réseau de `Routeur1`/`PC1` (`.32-.63`).
2. **Solution** : renuméroter PC2 dans la plage `.64-.95` (ex. `192.168.1.90/27`) pour qu'il
partage le sous-réseau de l'interface de Routeur2, et vérifier que chaque interface de Routeur2
appartient bien à un sous-réseau distinct et cohérent avec les hôtes qu'elle dessert.

## Exercice 29 (140.25.0.0, classe B, sous-réseaux de 100 machines + extension)
1. Il faut `2^(16−n)−2≥100` ⟹ `16−n≥7` ⟹ `n≤9`. Pour maximiser les sous-réseaux (extension
future) : **n=9** ⟹ masque `/25` = `255.255.255.128` ⟹ `2⁹=512` sous-réseaux, `2⁷−2=126`
hôtes/sous-réseau. 2. SR n°0 `140.25.0.0/25`, n°1 `140.25.0.128/25`, n°2 `140.25.1.0/25`, n°3
`140.25.1.128/25`, n°4 `140.25.2.0/25`, n°5 `140.25.2.128/25`, n°6 `140.25.3.0/25`, n°7
`140.25.3.128/25`, n°8 `140.25.4.0/25` ; 3 derniers (n°509-511 sur 512) : n°509
`140.25.254.128/25`, n°510 `140.25.255.0/25`, n°511 `140.25.255.128/25`. Plage du SR n°3 :
`140.25.1.129`-`140.25.1.254`, broadcast `140.25.1.255`.

## Exercice 30
**Classe B, masque `255.255.240.0`** : 1. `240=11110000` ⟹ 4 bits empruntés. 2. `2⁴=16`
sous-réseaux. 3. `16−4=12` bits hôtes restants. 4. `2¹²−2=4094` machines/sous-réseau.
**Classe A, masque `255.248.0.0`** : `248=11111000` ⟹ 5 bits empruntés (sur le 2ᵉ octet).
1. 5 bits. 2. `2⁵=32` sous-réseaux. 3. `24−5=19` bits hôtes restants. 4. `2¹⁹−2=524 286`
machines/sous-réseau.

## Exercice 32 — Conversion en CIDR
1. `10.100.55.24 255.255.240.0` → `/20`. 2. `55.123.251.23 255.255.192.0` → `/18`.
3. `80.240.60.35 255.224.0.0` → `/11`. 4. `130.45.54.13 255.254.0.0` → `/15`.
5. `190.76.26.96 255.255.255.192` → `/26`. 6. `192.168.100.24 255.255.252.0` → `/22`.
7. `200.24.154.130 255.255.0.0` → `/16`. 8. `212.45.143.54 255.255.192.0` → `/18`.
*(Méthode : compter les bits à 1 dans le masque, octet par octet.)*

## Exercice 33 (200.100.1.0/24, 18 hôtes/sous-réseau)
1. **Oui, routable** (hors plages privées). 2. Classe C. 3. Réseau `200.100.1.0`. 4. 254 hôtes
utilisables au total sans découpage. 5. `2⁵−2=30≥18` ⟹ 5 bits. 6. 30 hôtes/sous-réseau max.
7. `8−5=3` bits restants ⟹ `2³=8` sous-réseaux max. 8. `.0, .32, .64, .96, .128, .160, .192,
.224`. 9. SR n°3 (bloc `.96-.127`, index 3 à partir de 0) ⟹ broadcast `200.100.1.127`.
10. 9ᵉ adresse du SR n°3 (1ʳᵉ hôte `.97`) = `200.100.1.105`.

## Exercice 34
> ⚠️ Les 5 adresses fournies (`192.108.254.1`, `192.168.254.2`, `192.100.254.3`,
> `192.160.254.4`, `192.100.254.6`) appartiennent à des **2ᵉ octets différents** (108, 168, 100,
> 160, 100) malgré un masque `/24` commun annoncé — probable coquille de transcription (toutes
> auraient dû être `192.168.254.x`). Réponses données en supposant cette hypothèse.

1. IP = adresse logique, 32 bits, hiérarchique (réseau+hôte), configurable. MAC = adresse
physique, 48 bits, unique et gravée par le fabricant, non hiérarchique. 2. Topologie probable :
**étoile** — inconvénients : panne de l'équipement central paralyse tout le réseau, coût de
câblage individuel vers le centre. 3. Réseau `192.168.254.0`, classe C, **adresse privée**
(plage réservée RFC 1918). 4. +10 machines : attribuer des adresses libres dans le même `/24`
(jusqu'à 254 hôtes au total). 5. +240 machines : la capacité d'un simple `/24` est dépassée —
prévoir un adressage plus large (classe B) ou plusieurs sous-réseaux interconnectés par un
routeur.

## Exercice 35
1. Tableau de comparaison (4 critères) : **Format** (IP = 4 octets décimaux ; MAC = 6 octets
hexadécimaux) · **Portée** (IP = identifie un hôte dans un réseau logique ; MAC = identifiant
physique de l'interface) · **Attribution** (IP = configurable/DHCP ; MAC = gravée en usine) ·
**Persistance** (IP = peut changer ; MAC = normalement fixe).
2. **Erreurs repérées** : (a) `126.0.0.317` — `317` n'est pas un octet valide (max 255).
(b) L'adresse MAC de la Station 5 (`0028AF86CD1`) ne compte que **11** caractères hexadécimaux
au lieu de 12 (un chiffre manquant). *(c) Une 3ᵉ erreur précise n'a pas pu être identifiée avec
certitude à partir du texte transcrit — vérifie les adresses MAC de ton document contre
d'éventuels doublons, une adresse MAC devant être unique sur le réseau.)*

## Exercice 36
| Critère | Intranet | Extranet | Internet |
|---|---|---|---|
| Type | Réseau privé interne | Intranet étendu à des partenaires | Réseau public mondial |
| Couverture | Un site/organisation | Organisation + partenaires | Mondiale |
| Taille | Petite/moyenne | Moyenne | Très grande |
| Accès | Employés uniquement | Employés + partenaires autorisés | Public, ouvert à tous |
| Information | Interne/confidentielle | Partagée avec partenaires | Publique et diverse |
| Sécurité | Élevée (isolé) | Élevée, accès contrôlé (VPN) | Variable |
| Utilisateurs | Employés | Employés, clients, fournisseurs | Grand public |
| Protocole | TCP/IP | TCP/IP | TCP/IP |
| Adressage | Privé | Mixte (privé + passerelle publique) | Public |
| Vitesse | Très rapide (LAN) | Rapide à moyenne | Variable (selon FAI) |
