# Corrigé — Révisions ATO SIL3 2023

## Partie 1 : Architecture matérielle

**Exercice 1** : 1-k (Antémémoire/cache) · 2-f (Registre) · 3-g (Transistor) · 4-j (Carte Mère)
· 5-a (Horloge) · 6-d (RAM) · 7-c (Circuit intégré) · 8-l (Mémoire morte) · 9-i (Bus) · 10-e
(Port parallèle) · 11-h (Microprocesseur). *Le concept **b) Unité Centrale de Traitement**
reste sans définition dédiée dans la liste (12 concepts pour 11 définitions) : à distinguer du
microprocesseur (h), qui est son implémentation physique dans un circuit unique.*

**Exercice 2** : 1-CPU→c · 2-DIMM→e (barrette de RAM) · 3-DMA→a · 4-Blue Ray→d (support optique,
mémoire morte au sens large) · 5-Webcam→b.

**Exercice 3** : CPU = *Central Processing Unit* (Unité Centrale de Traitement) · UAL = Unité
Arithmétique et Logique · RAM = *Random Access Memory* (mémoire à accès aléatoire/vive) ·
ROM = *Read Only Memory* (mémoire morte) · DMA = *Direct Memory Access* (accès direct mémoire)
· USB = *Universal Serial Bus*.

**Exercice 4** : Processeur → fréquence (GHz), nombre de cœurs, taille du cache, socket
compatible. Disque dur → capacité, vitesse de rotation (HDD) ou technologie (SSD), interface
(SATA/NVMe). Carte mère → chipset, socket processeur, type/nombre de slots RAM, ports
d'extension disponibles.

**Exercice 5** : (1) RAM, ROM (et variantes PROM/EPROM/EEPROM), cache. (2) Mémoire principale
(RAM/ROM/cache) et mémoire secondaire/de masse (disque dur, CD/DVD, clé USB, SSD). (3) USB,
PS/2, VGA/HDMI, RJ45 (Ethernet), jack audio, SATA/IDE (internes). (4) POST = *Power-On
Self-Test* : programme exécuté au démarrage qui vérifie le matériel avant de charger le SE.
(5) Fréquence (MHz) et capacité (Go) — la latence (CAS) est un 3ᵉ critère courant. (6) Une carte
graphique **interne** partage la RAM système ; une carte **externe** (dédiée) a sa propre
mémoire vidéo et de meilleures performances.

**QCM 1** : 1-Faux (indispensable) · 2-Faux (le BIOS initialise le matériel avant le SE) ·
3-b (retient l'heure et alimente le BIOS/CMOS) · 4-a et c (IDE et SATA ; pas PCI) · 5-Vrai (un
CD-R vierge, gravable une seule fois, s'apparente à une PROM) · 6-Faux (le DVD/RW, réinscriptible
électriquement, s'apparente plutôt à une EEPROM qu'à une EPROM, qui s'efface aux UV).

**QCM 2** : « mémoire centrale » → **Faux**, ce sont des mémoires de **masse**. « RAM = stockage
des programmes » → Vrai (programmes en cours d'exécution). « exécution puis recherche » →
**Faux**, c'est l'inverse. « RAM = stockage des programmes » → Vrai. « recherche puis exécution »
→ Vrai. « mémoire de masse » → Vrai. « mémoire morte = stockage des programmes en cours
d'exécution » → **Faux**, c'est le rôle de la RAM (la ROM stocke des données permanentes comme
le BIOS).

**QCM 3** : a-V · b-F · c-V · d-F · e-F · f-V · g-**F** (il existe 3 bus : adresses, données,
**et** commandes — en oublier un rend l'affirmation incomplète donc fausse) · h-F (le BIOS n'est
pas le SE, il l'aide juste à démarrer).

**QCM 4** : le microprocesseur comprend **l'UAL et l'UCC** (les deux, pas « l'un ou l'autre ») —
les items affirmant qu'il comprend l'UAL, qu'il comprend l'UCC, et qu'il comprend « l'UAL et
l'UCC » sont vrais ; « l'UAL ou l'UCC » est trompeur. Les périphériques d'**entrée** effectuent
des instructions de **lecture** (ils font entrer de l'information dans le système).

**Propositions complémentaires — réponses correctes** : clavier/scanner/micro = périphériques
d'**entrée** (lecture) ; écran/imprimante/haut-parleur = périphériques de **sortie**
(écriture) ; l'ordinateur est une machine **programmable et rapide** (pas « intelligente ») ;
le connecteur souris **peut être PS/2 ou USB** ; convention PS/2 : **vert = souris, mauve =
clavier** ; le PC a besoin de la **mémoire morte (BIOS)** pour démarrer ; **FLOPS** = opérations
en virgule flottante/seconde, **MIPS** = millions d'instructions/seconde, tous deux mesurent la
rapidité d'un processeur ; un super-ordinateur se caractérise par son nombre de **FLOPS** ;
l'unité de commande et de contrôle **produit des ordres** ; le rôle de l'horloge système est de
**synchroniser les opérations** ; ROM et RAM = mémoire **principale** ; disque dur/CD/DVD/Flash
= mémoire **de masse** (= auxiliaire = secondaire, les trois formulations désignent la même
chose) ; le compteur ordinal stocke **l'adresse** de l'instruction en cours ; l'accumulateur
stocke **le résultat** de l'instruction en cours ; ROM = *Read Only Memory* ; RAM = *Random
Access Memory* ; ROM = mémoire **morte**, RAM = mémoire **vive** ; PROM = mémoire morte
programmable **une seule fois** ; UAL = **Unité Arithmétique et Logique** ; UCC = **Unité de
Commande et de Contrôle** ; PC = **Personal Computer** ; l'UAL **exécute les instructions** de
l'UCC ; toute la mémoire **principale** s'efface à l'extinction (la mémoire auxiliaire/de masse
est persistante).

## Partie 2 : Systèmes d'exploitation

**Exercice 6** : ex. Windows, Linux, macOS.

**Exercice 7** : 1-Linux→d (open source) · 2-DOS→a (mono-tâche) · 3-Windows 7→c (gère les
CPU multi-cœurs) · 4-Le SE→b (partie software nécessaire au fonctionnement d'un PC).

**Exercice 8** : Le PC démarre avec le système défini par l'**ordre de priorité de démarrage**
configuré dans le BIOS. L'énoncé précise que le PC « est configuré pour démarrer via le réseau »
: c'est donc **Ubuntu** (démarrage réseau/PXE) qui a la priorité annoncée, sauf si l'ordre de
boot du BIOS place un autre média avant — en l'absence d'indication contraire, la réponse
attendue est **Ubuntu**, car c'est le mode de démarrage explicitement activé/configuré.

**Exercice 9** : (1) Windows est **multitâches** (plusieurs programmes en mémoire et exécutés en
temps partagé simultanément). (2) Utiliser la commande **Exécuter** (`calc`) ou la **recherche**
du menu Démarrer. (3) **Couper/Coller** (Ctrl+X puis Ctrl+V), ou glisser-déposer avec la souris.
(4) Le SE utilise l'**extension du fichier** (`.docx`/`.xlsx`) associée à l'application dans le
registre du système.

**QCM 5** : a-F (Windows 95 est antérieur au multi-cœur) · b-F (Linux s'installe
indépendamment) · c-F (même moteur, différences fonctionnelles pas de vitesse) · d-F (MS-DOS est
mono-tâche) · e-F (le SE gère aussi le CPU et les fichiers, pas seulement la RAM) · f-F (Linux a
ses propres bibliothèques partagées, équivalent des DLL) · g-V · h-F (une réinstallation propre
peut effacer les données si mal faite, mais ne les « supprime » pas nécessairement si
sauvegardées ailleurs — à nuancer selon le mode de réinstallation) · i-F (une mise à niveau
préserve en principe les fichiers existants, contrairement à une installation propre) · j-V.

**QCM 6 + propositions complémentaires** : Windows est un **système d'exploitation** (logiciel
au sens large, mais la réponse précise est « SE »). Le SE est chargé du **disque dur système
vers la RAM** au démarrage. Le bureau contient des **raccourcis, fichiers et dossiers** (pas
seulement des raccourcis). Recherche de fichiers : **Démarrer → Rechercher fichiers ou
dossiers**. Exploration du disque : **Explorateur Windows**. Le bureau est un **dossier**
(répertoire spécial). Un SE est un ensemble de programmes **destinés à gérer une machine**
(processeur, mémoire, fichiers). L'ordinateur **contrôle ses organes avant** de charger le SE
(auto-test POST). Un administrateur = utilisateur **avec tous les privilèges** ; Windows
**peut contenir plusieurs sessions utilisateurs**, chacune avec **son propre bureau** ; on peut
trouver **plusieurs dossiers "Mes Documents"** (un par session). On peut spécifier **une partie
du nom ou la taille** pour chercher un fichier. Un PC **peut démarrer** avec le SE sur un
support amovible (CD/DVD/clé) ; **il ne peut pas fonctionner sans aucun SE** utilisable. Pour
exécuter directement une commande : la commande **Exécuter**.

## Partie 3 : Bureautique

**Exercice 10** : 1-Formateur de texte→c (ne nécessite pas d'éditeur externe, il gère aussi la
mise en forme) · 2-Éditeur de texte→a (produit un document brut, sans mise en forme) ·
3-Traitement de texte→b *(à nuancer : un traitement de texte produit en réalité un document
éditable et mis en forme — la correspondance b) « document non éditable » ne colle à aucun des
trois termes de façon évidente ; vérifie la formulation exacte de ton document, ce point du
scan est ambigu)*.

**Exercice 11** : 4 modes d'affichage Word : **Page**, **Web**, **Plan**, **Brouillon**
(lecture plein écran selon les versions). Adressage Excel : `A$1` fixe la **ligne**, `$A1` fixe
la **colonne**, `$A$1` fixe la **cellule** (ligne et colonne).

**Exercice 12** : (1) **Traitement de texte WYSIWYG** (*What You See Is What You Get*).
(2) **Enregistrer** pour sauvegarder les modifications d'un fichier existant sous le même nom ;
**Enregistrer sous** pour créer une copie sous un nouveau nom/emplacement/format, ou la première
sauvegarde d'un nouveau document. (3) Barres Word : titre, menus/ruban, outils, formule (pour
les tableaux), état, règle. (4) `=SI(B4<=B3;A4;C4)`. (5) `L1C1` numérote lignes **et** colonnes
(ex. L2C3), `A1` nomme les colonnes par lettres et les lignes par chiffres (ex. C2) — deux
conventions de repérage équivalentes. (6) **Adressage mixte** : une seule coordonnée fixée
(`$A1` ou `A$1`) ; **adressage absolu** : les deux fixées (`$A$1`).

**QCM 7** : a-F (un formateur traite un texte déjà mis en forme, pas brut) · b-V · c-V · d-F
(un éditeur produit généralement un fichier plus léger, sans mise en forme) · e-V · f-F (Word
ne trace pas de courbes mathématiques, contrairement à Excel) · g-F (un programmeur utilise un
éditeur de texte/IDE, pas un traitement de texte, pour éviter les caractères de mise en forme
invisibles) · h-V · i-F (PowerPoint n'est pas un langage de programmation) · j-V.

**QCM 8 + propositions complémentaires** : MS Office est un **ensemble de logiciels**. Word est
un logiciel de **traitement de texte**. Modifier la police sous Word 2010 : **Accueil → boîte de
dialogue Police → Police**. Word permet de **dessiner des tableaux, des formes, insérer des
images**. Excel est un **tableur/chiffrier** pour tableaux, graphiques et calculs ; un fichier
Excel est un **classeur**, pouvant contenir **plusieurs feuilles** ; une feuille est un ensemble
de **cellules numérotées** (pas de "pages"). PowerPoint aide à **présenter** un travail (pas à le
rédiger) ; le mode de présentation à l'écran est le **Diaporama**. Copier = **Ctrl+C**, Couper =
**Ctrl+X**, Coller = **Ctrl+V** (menus : Accueil → Presse-papiers). La boîte de dialogue
**Paragraphe** gère l'**interligne et l'alignement** (pas l'espacement des caractères, qui relève
de la boîte Police). Adressages : `$A2` et `A$2` sont des adressages **mixtes** (une seule
coordonnée fixée), `$A$2` est **absolu**. L'extension Excel est **`.xls` ou `.xlsx`**. On **peut
copier un tableau entre Word et Excel** dans les deux sens.

## Partie 4 : Réseaux & Internet

**Exercice 13** (réponses clés) : Modem = module de **mo**dulation/**dém**odulation convertissant
signal numérique ↔ analogique. Protocole réseau = ensemble de règles de communication entre
équipements. Adresse IP = identifiant unique d'une machine sur un réseau IP. Classes IP : A
(gros réseaux), B (moyens), C (petits) — distinguées par la valeur du 1ᵉʳ octet. DNS = service
de résolution nom ↔ adresse IP. `www.yahoo.fr` : sous-domaine `www`, domaine `yahoo`, extension
`.fr` (France). Rôle du routeur : interconnecter des réseaux IP distincts. Proxy = serveur
intermédiaire relayant les requêtes vers Internet. Réseau classe B : 2¹⁶−2 = 65 534
adresses hôtes possibles. Topologies : bus, étoile, anneau, maillée. Une imprimante réseau a sa
propre adresse IP et fonctionne sans ordinateur allumé, contrairement à une imprimante
partagée. Un réseau « lourd » (client/serveur) est plus sécurisé qu'un Peer to Peer car
l'accès est centralisé et contrôlé par un serveur dédié. Le câble STP (blindé) coûte plus cher
car il intègre un blindage anti-interférences absent de l'UTP. La fibre optique transmet la
lumière, pas de courant électrique, d'où l'absence de court-circuit. Un message est fragmenté en
paquets pour optimiser le routage et permettre la reprise sur erreur partielle. Les adresses
sont classées pour adapter la taille du réseau (nombre d'hôtes) aux besoins. Un réseau mondial
doit être de classe A pour disposer d'un nombre suffisant d'adresses hôtes (classe C = trop
limité, 254 hôtes). Les ordinateurs d'un réseau **n'ont pas besoin du même SE** pour communiquer
(ex. un serveur Linux répondant à des clients Windows) — la communication passe par des
protocoles standardisés (TCP/IP), indépendants du système. Cet ensemble de programmes de
communication réseau s'appelle une **pile protocolaire** (ex. TCP/IP). Un réseau informatique
relie des machines pour partager ressources et informations. LAN = réseau local ; WAN = réseau
étendu ; Internet = réseau mondial de réseaux. HTTP = protocole de transfert web ; FTP =
protocole de transfert de fichiers ; TCP/IP = suite de protocoles d'Internet. Une adresse IP se
compose de **NetID** (partie réseau) et **HostID** (partie machine). Classes A/B/C : A (1 octet
réseau, gros réseaux), B (2 octets réseau), C (3 octets réseau, petits réseaux).

**Exercice 14** — `http://ftp.monentreprise.net:8080/service/client.html` :
FQDN = `ftp.monentreprise.net` · protocole = `http` · port = `8080` · URL = l'adresse complète
donnée · nom de domaine = `monentreprise.net` · classification du domaine = `.net`
(organisation à but commercial/réseau) · chemin d'accès = `/service/client.html` · nom de
l'organisation = `monentreprise`.

**Exercice 15** — Adresse `5.5.5.5` (classe A) : adresse machine = `5.5.5.5` elle-même ;
adresse réseau = `5.0.0.0` (classe A, 1er octet = réseau) ; adresse de boucle locale =
`127.0.0.1` (réservée, pas liée à `5.5.5.5`) ; adresse de diffusion du réseau `5.0.0.0` =
`5.255.255.255`.

**Exercice 16** — `https://www.google.fr` : nom de domaine = `google.fr` · protocole = `https`
· FQDN = `www.google.fr` · nom de l'organisation = `google` · port = `443` (port par défaut de
HTTPS, implicite car non précisé dans l'URL).

**Exercice 17** (extraits clés) : lignes transmission/réception/commande forment un **bus** ·
une instruction se compose d'un **code opération et d'opérande(s)** · Intranet = réseau local
d'une organisation ; Internet = réseau mondial · les ordinateurs se distinguent par leur
**adresse IP** · une adresse IP se compose de **NetID et HostID** · les réseaux de types
différents interconnectés forment un **inter-réseau (Internet au sens large)** · `153.14.0.0`
→ `10011001.00001110...` : 1ᵉʳ octet `153` (10011001₂) commence par `10` ⟹ **classe B** ·
`181.14.0.0` → `181` = `10110101₂`, commence par `10` ⟹ **classe B** · `193.14.0.0` → `193` =
`11000001₂`, commence par `110` ⟹ **classe C** · un nom de domaine se compose d'un nom
d'organisation et d'une extension (TLD) · un moteur de recherche s'optimise avec des
**mots-clés précis et opérateurs de recherche** · troncature : `opéra*` · envoi groupé : champs
**Cc** (copie carbone, visible) ou **Cci** (copie invisible) · les routeurs opèrent dans une
topologie **maillée/interconnectée** (Internet) · Internet est un réseau de topologie
**maillée**.

**QCM 9** : ADSL → **Faux**, ne nécessite pas de ligne spécialisée (utilise la ligne
téléphonique existante). Liaisons Internet uniquement en cuivre → **Faux** (fibre optique,
satellite, radio existent aussi). Ethernet/Token Ring/FDDI/ATM = périphériques → **Faux**, ce
sont des **technologies/protocoles réseau**, pas des périphériques. Diamètre du câble
détermine la technologie Ethernet → Vrai (catégories de câble associées à des débits). Anneau et
collision → **Faux** (le jeton empêche les collisions, contrairement au bus). FDDI et double
appartenance → Vrai (FDDI permet une connexion à un second réseau via une station biconnectée).
ATM = transfert synchrone → **Faux** (ATM est asynchrone par nature, malgré son nom historique
lié à la commutation de cellules). Routeurs facilitent l'acheminement → Vrai. Pare-feu = système
de connexion → **Faux** (c'est un système de **filtrage/protection**, pas de connexion). Moteur
de recherche = messagerie → **Faux** (rôle de recherche de contenu, pas d'envoi de messages).
Ordinateurs tous PC → **Faux** (hétérogénéité possible). WAN = réseau local → **Faux** (réseau
étendu). Peer to Peer = serveur et client à la fois → Vrai. RJ45 = paire torsadée → Vrai (câble
Ethernet UTP/STP). Paire torsadée téléphonique adaptée aux perturbations → **Faux** (le blindage,
pas la paire torsadée simple, protège des perturbations). Âme du câble coaxial protège les
données → Vrai (conducteur central entouré d'un blindage). OSI et TCP/IP = modèles
d'interconnexion → Vrai. LAN = réseau local → Vrai.

**QCM 10 + propositions complémentaires** : le modem relie un PC au réseau via la ligne
téléphonique et **convertit numérique ↔ analogique**. Une connexion satellite peut être
**bidirectionnelle** (émission et réception). Un réseau permet le partage de **fichiers,
applications, connexion Internet et ressources** (tout à la fois, pas « seulement » l'un). Un
serveur réseau **gère et partage ses ressources** (et peut aussi protéger le réseau selon son
rôle). Un WAN **interconnecte plusieurs réseaux** (pas un ordinateur central unique). Internet
est un réseau de type **WAN**. Topologie **anneau** et **bus** : une panne peut affecter tout le
réseau (support partagé) ; topologie **étoile** : la panne de l'élément central paralyse tout le
réseau, mais pas celle d'un poste isolé. Les adresses de classe **C** conviennent aux petits
réseaux (peu d'hôtes), la classe **A** aux très grands réseaux. Dans un LAN, deux machines **ne
peuvent pas** avoir la même adresse IP (conflit d'adresse) ; dans **deux LAN différents**, si.
Classe A : **1 octet** réservé au réseau ; classe B : **2 octets** ; classe C : 3 octets. WAN
signifie **réseau mondial/étendu** (*Wide Area Network*). Les ordinateurs d'un réseau se
distinguent par leur **adresse IP** (et leur nom, à un niveau applicatif). L'adresse IP se
compose de **Net ID et Host ID**.
