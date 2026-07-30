# Examen National de Licence — SIL — Tronc Commun

*Source : `Epreuve/G22/Epreuve_Examen_National_Licence_SIL.pdf` — Durée : 2 heures.*

## Dossier 1 : Architecture et technologie des ordinateurs

1. Une mémoire vive ayant 16 fils de données et 8 fils d'adresses a une capacité de :
   a) 512 octets b) 1024 octets c) 4096 octets d) 8192 octets
2. Qu'est-ce qu'un processus dans le fonctionnement d'un système d'exploitation ? a) Les étapes
   de son installation b) L'ensemble des tâches préalables à sa conception c) Un programme
   résidant en mémoire de masse d) Un programme en cours d'exécution
3. La mémoire cache est : a) une partie de la RAM b) une mémoire qui cache une partie de la RAM
   c) une mémoire qui accélère le traitement du processeur d) une mémoire cachée contenant des
   données confidentielles
4. « Hot-Plug » signifie que le serveur : a) prend les disques chauds b) utilise les disques
   durs en clé USB c) permet de brancher un disque à chaud d) permet de brancher un disque
   allumé e) permet de débrancher un disque à chaud
5. Le disque SSD est classé dans les mémoires dites : a) vives b) mortes c) volatiles d) flash
6. Laquelle de ces expressions **ne représente pas** le NOR exclusif (XNOR) de x et y ?
   a) x'y + xy' b) x⊕y' c) x'⊕y d) x'⊕y'
7. Un serveur est à tolérance aux pannes lorsqu'il : a) a une grande capacité de mémoire
   b) a une grande capacité de disque dur c) a une mémoire cache d) supporte la technologie RAID
8. Un bus informatique est composé : a) de registres b) d'accumulateurs c) d'un ensemble de
   lignes parallèles d) d'horloge d'ordinateur
9. Le nombre binaire `1011` vaut en décimal : a) 7 b) 9 c) 33 d) 11
10. Le nombre qui suit `4` en base 5 est : a) 10 b) 5 c) 0 d) A
11. Combien d'octets dans un Ko ? a) 1000 b) 1024 c) 1048 d) 2048
12. Combien de bytes dans un Go ? a) 1 000 000 b) 1 048 576 000 c) 1 073 741 824
    d) 1 024 024 024

## Dossier 2 : Réseaux informatiques

Le réseau de l'entreprise MIWA comprend des postes de travail, un serveur, un commutateur et un
routeur (adresse IP `192.168.0.1`) donnant accès à Internet.

1. Proposer une adresse IP, dans l'ordre, aux postes 1, 2 et 3 :
   a) 192.168.1.0, 192.168.1.2, 192.168.1.3
   b) 192.168.2.0, 192.168.2.2, 192.168.2.3
   c) 192.168.0.0, 192.168.0.2, 192.168.0.1
   d) 192.168.0.200, 192.168.0.202, 192.168.0.203
   e) 192.168.10.1, 192.168.10.2, 192.168.10.3
   f) Aucune bonne réponse
2. Le commutateur peut-il être remplacé par un routeur ? a) Vrai, même rôle b) Vrai, même
   réseau c) Faux, réseaux différents d) Faux, c'est le même réseau e) Aucune bonne réponse
3. L'adresse IP d'un serveur : a) doit être privée et dynamique b) doit être publique c) ne
   doit être ni publique ni privée d) doit être statique pour ne plus jamais changer e) doit
   être statique pour éviter qu'elle change après un temps
4. Le routeur doit avoir une adresse IP car : a) c'est un équipement de couche 2 b) c'est un
   équipement de couche 3 c) il relie d'autres équipements du réseau d) sa fonction
   d'interface le nécessite e) c'est un équipement de couche 4
5. Dans un réseau avec serveur DHCP : a) tous les ordinateurs l'ont automatiquement
   b) seule la moitié l'a automatiquement c) seuls les premiers connectés l'ont automatiquement
   d) seuls les ordinateurs configurés en conséquence l'ont automatiquement, les autres
   attendent une autre session e) seuls les ordinateurs configurés en conséquence l'ont
   automatiquement, les autres peuvent être configurés en statique
6. Pour vérifier l'adresse IP d'une machine Windows : a) `ping x.x.x.x` b) `ping /all`
   c) `ipconfig` d) `ipconfig/p`
7. L'attribution des adresses IP aux postes a été possible grâce au : a) routeur b) serveur DNS
   c) serveur DHCP d) serveur FTP
8. Nombre d'adresses hôtes d'un réseau de classe C : a) 254 b) 65534 c) 1024 d) 256
9. Une adresse IPv4 est constituée de combien d'octets ? a) 32 b) 4 c) 64 d) 128
10. Quel terme correspond à une topologie physique de réseau local ? a) CSMA/CD b) Token Ring
    c) Bus d) MAN

## Dossier 2 (suite) : Tableur Excel

L'entreprise MIWA gère la paie de ses agents (répartis en 4 services) selon les règles :
- **RG1** : chaque salarié a une prime selon son grade et son service (feuille `PRIME`).
- **RG2** : chez les hommes, retenue fixe de 10 000.
- **RG3** : chez les femmes, retenue de 2,5 % du salaire de base (≤ 3 enfants) ou 4 % (> 3 enfants).

La feuille `AGENT` liste le personnel (matricule, nom, prénom, sexe, service, grade, nombre
d'enfants). La feuille `PRIME` croise service et grade. La feuille `POINT` ne doit contenir en
saisie que le mois, le code (matricule) et le salaire de base — tout le reste (nom complet,
grade, service, prime, retenue, salaire net, et 4 statistiques de synthèse) doit être calculé.

**Travail à faire :**
1. Sur la feuille `POINT`, identifiez les zones de saisie et les zones de calcul.
2. Écrivez toutes les formules nécessaires, y compris pour les 4 statistiques demandées
   (nombre d'agents primés à plus de 40 000 F, total des salaires nets du service Informatique,
   nombre d'agents de grade 3 en Comptabilité, total des salaires du service SC primés à plus
   de 40 000 F).

*(NB : le tableau exact de l'annexe — feuilles AGENT/PRIME/POINT — est partiellement illisible
sur le document scanné ; voir le corrigé pour la méthode et les formules types, à adapter aux
libellés exacts de colonnes de ton propre exemplaire.)*
