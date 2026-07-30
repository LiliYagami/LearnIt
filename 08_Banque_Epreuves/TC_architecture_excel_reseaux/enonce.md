# Épreuve de Tronc Commun — Architecture, Excel, Réseaux

*Source : `Epreuve/PDFs/SYSTÈME INFORMATIQUE ET LOGICIEL - TRONC COMMUN.pdf` — Durée : 2 heures.*

## Dossier 1 : Architecture et Technologie des Ordinateurs

Une entreprise dispose d'un ordinateur serveur dont les caractéristiques sont les suivantes :

| Caractéristique | Description |
|---|---|
| Système d'exploitation | FreeDOS 2.0 |
| Processeur | Intel Core i5, 2.7 GHz avec la technologie Intel Turbo Boost, 3 Mo de mémoire cache, 2 cœurs |
| Carte graphique | Intel HD intégrée |
| Mémoire | 8 Go |
| Disque dur | 1 TB SATA |
| Écran | Écran plat HD SVA antireflets rétroéclairé par LED, 39,62 cm (14 pouces), 1366×768 |
| Clavier / pointage | Clavier chiclet complet noir ; pavé tactile multipoint activé |
| Ports | Port VGA et port HDMI |
| Audio / Multimédia | Microphone intégré ; webcam intégrée |
| Connectivité sans fil | Combo Broadcom 802.11b/g/n (1×1) Wi-Fi et Bluetooth 4.0 |

**Travail à faire : choisir une ou plusieurs bonnes réponses parmi les propositions.**

1. L'ordinateur est doté d'un processeur Core i5 donc : a) de 2 processeurs b) de 5
   processeurs c) de 2×5 processeurs d) de 2×5 poumons e) de 2 unités de traitement
2. La mémoire cache : a) est une partie de la mémoire RAM b) est une mémoire qui cache une
   partie de la mémoire RAM c) est une mémoire qui accélère le traitement du processeur
   d) est une mémoire cachée dans la mémoire RAM et qui contient des données confidentielles
3. Le sigle SATA se définit comme : a) Simple Advanced Technology Adapted b) Simple Adapted
   Technology Advanced c) Serial Advanced Technology Attachment d) Serial Attachment
   Technology Advanced e) Serial Advanced Technology Adapted
4. Le système d'exploitation FreeDOS 2.0 : a) est et se démarque du MS-DOS b) est libre et
   compatible avec le MS-DOS c) est plus performant que le MS-DOS d) aide le MS-DOS à être
   libre e) est sensible au MS-DOS
5. Le chipset est une puce qui permet d'assurer la communication entre les composants de la
   carte mère. Il existe : a) le chipset North(bridge) b) le chipset Central c-f) *(options
   partiellement illisibles dans le scan source)* — parmi lesquelles se trouve également le
   chipset South(bridge).

## Dossier 2 : Tableur Excel

**Feuille « materiel »**

| | CODE MATÉRIEL | DÉSIGNATION | MESURE |
|---|---|---|---|
| 1 | M1 | Ciment | tonne |
| 2 | M2 | Gravier | camion |
| 3 | M3 | Sable | camion |
| 4 | M4 | Fer de 8 | unité |
| 5 | M5 | Fer de 12 | unité |

*(Tableau situé en `materiel!B4:D9`, en-têtes sur la ligne 4, données sur les lignes 5 à 9.)*

**Feuille « stock »** (fiche de stock, lignes 4 à 16) :

| Colonne | Contenu |
|---|---|
| A | Dates |
| B | CODE (référence vers la feuille `materiel`) |
| C | Désignation |
| D | Qté initiale |
| E | Entrées |
| F | Sorties |
| G | Qté restante |

*(Les valeurs numériques des colonnes D/E/F/G sont partiellement illisibles dans le scan
source ; elles ne sont pas nécessaires pour répondre aux questions ci-dessous, qui portent sur
la **structure des formules**, pas sur les valeurs elles-mêmes.)*

**Travail à faire :**
1. Afin de rendre opérationnelle la feuille stock, les cellules de formules sont : a) `B4:B16 ;
   C4:C16 ; G4:G16` b) `B4:B16 ; E4:E16 ; G4:G16` c) `E4:E16 ; C4:C16 ; G4:G16` d) `C4:C16 ;
   G4:G16` e) `C4:C16 ; G4:G16 ; D4:D16`
2. Choisir la bonne formule à mettre dans la cellule `C4` : a) `=RECHERCHEV(stock!B4;
   stock!B$5:C$9;2)` b) Aucune formule c) `=RECHERCHEV(materiel!B4;materiel!B$5:C$9;2)`
   d) `=RECHERCHEV(stock!B4;materiel!B$5:C$9;2)` e) `=RECHERCHEH(stock!B4;materiel!B$5:C$9;2)`
   f) `=RECHERCHEH(stock!B4;materiel!B$5:C$9;2)`
3. La formule dans la cellule `G4` est : a) `=B4+E4-F4` b) `=B$4$+E$4$-F4` c) `=B$4$+E$4$-F$4$`
   d) Aucune bonne réponse *(voir le corrigé pour une remarque sur cette question)*
4. La formule dans les cellules `C5:C16` : a) recopie la formule de la cellule `C4` b) recopie
   **vers le bas** la formule de la cellule `C4` c) recopie vers la droite la formule de la
   cellule `C4` d) recopie vers la gauche la formule de la cellule `C4` e) recopie vers la
   droite la formule de la cellule `C4` puis vers le bas celle de `B4`

## Dossier 3 : Réseaux informatiques

Le réseau informatique d'une entreprise est constitué de 250 machines réparties dans
différents bureaux. Les agents de l'entreprise sont classés en catégories : les directeurs, les
chefs de service, les autres. Les agents de l'entreprise doivent communiquer entre eux et
pouvoir accéder à Internet.

1. Afin d'accéder à Internet, l'entreprise a besoin de : a) un FAI b) un switch c) un routeur
   d) un modem e) un hub
2. Les ordinateurs des bureaux doivent communiquer. L'adresse d'un ordinateur du réseau est
   `127.0.0.1`. Il s'agit de : a) l'adresse IP de l'ordinateur b) l'adresse MAC de l'ordinateur
   c) l'adresse de bouclage d) l'adresse de sous-réseau e) l'adresse du réseau
3. Pour vérifier l'adresse IP d'une machine, on utilise la commande : a) `ping` b) `ping /a`
   c) `ping /all` d) `ipconfig` e) `ipconfig /p` f) `ipconfig /all`
4. Les ordinateurs du réseau se voient assigner automatiquement une adresse IP. Cette
   attribution est possible grâce : a) au routeur b) au switch c) au serveur DNS d) au serveur
   DHCP e) au serveur FTP
5. Le serveur de nom de domaine : a) partage des noms aux ordinateurs b) permet de donner un
   nom à chaque composant de l'ordinateur c) permet de faire correspondre les adresses IP aux
   URL d) permet de donner des URL aux sites web e) permet de nommer un site web
