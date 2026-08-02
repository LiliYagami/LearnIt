# Exercice — QCM réseaux (type Cisco)

*Sujet type (révisions réseaux, séries B et F).*

## Énoncé

1. Quel protocole permet l'attribution automatique des adresses IP aux machines qui se
   connectent au réseau ?
2. Quelles sont les deux caractéristiques vraies de l'ARP ? (2 réponses)
3. Si la passerelle par défaut est mal configurée sur un hôte, quel est l'impact ?
4. Quelles affirmations sur les adresses MAC sont vraies ? (2 réponses)
5. Un utilisateur envoie une requête HTTP vers un serveur sur un réseau éloigné. Quelle adresse
   est placée comme destination de la **trame** (couche 2) ?
6. Quel service fait le lien entre un nom de domaine et une adresse IP ?
7. Quel masque correspond à l'adresse `10.12.15.78/19` ?
8. Sous Windows, quelles commandes affichent la configuration IP actuelle ? (2 réponses,
   une actuelle et une historique)
9. Quelle est la représentation décimale du nombre binaire `11010011` ?
10. Quelle est la représentation binaire du nombre décimal `111` ?
11. Parmi les protocoles suivants, lesquels appartiennent à la couche transport ? (2 réponses)
12. Qu'est-ce que l'atténuation ?
13. Parmi les propositions sur CSMA/CD, lesquelles sont correctes ? (3 réponses)
14. Qu'est-ce que la latence ?
15. Quels équipements prolongent un domaine de collision ? (2 réponses)
16. Quelle couche OSI offre un service de communication fiable et orienté connexion ?
17. Que vérifie la commande `ping 127.0.0.1` ?
18. À quel type d'adresse correspond `192.168.17.111/28` ?
19. À quel type d'adresse correspond `192.168.17.134/29` ?
20. Quand utilise-t-on un câble droit ? Et un câble croisé ?
21. Dans quel ordre les données sont-elles encapsulées en descendant le modèle OSI ?

## Corrigé

1. **DHCP**.
2. **a)** Si l'équipement qui reçoit la requête ARP possède l'IP de destination, il envoie une
   réponse ARP. **b)** Si un hôte connaît l'IP mais pas la MAC de destination locale, il génère
   une diffusion (broadcast) ARP.
3. **c)** L'hôte peut communiquer avec les autres hôtes du réseau local, mais pas avec les
   réseaux éloignés (la passerelle n'est nécessaire que pour sortir du réseau local).
4. **b)** Codée sur 48 bits. **c)** Les 3 premiers octets identifient le fabricant (OUI).
   *(Faux : une adresse MAC est physique, pas logique — c'est l'IP qui est logique ; c'est
   l'IEEE, pas l'ISO, qui régule les adresses MAC.)*
5. **L'adresse MAC de la passerelle par défaut** — le destinataire final étant sur un réseau
   distant, la trame ne "saute" que jusqu'au routeur local ; seule l'adresse **IP** de la trame
   reste celle du destinataire final.
6. **DNS**.
7. **`255.255.224.0`** — `/19` = 16 bits pleins (2 premiers octets) + 3 bits sur le 3ᵉ octet
   (`11100000₂ = 224`).
8. **`ipconfig`** (actuelle, Windows moderne) et **`winipcfg`** (historique, Windows 9x).
9. `11010011₂ = 128+64+16+2+1 = ` **211**.
10. `111₁₀ = ` **`01101111₂`** (`64+32+8+4+2+1 = 111`).
11. **TCP** et **UDP**.
12. **La dégradation d'un signal au cours de son passage dans un support de transmission.**
13. **a)** Méthode d'accès aux médias utilisée dans les LAN. **c)** Un équipement vérifie la
    disponibilité du média avant de transmettre. **f)** Un seul équipement à la fois peut
    transmettre.
14. **Le délai entre le moment où la trame quitte la source et celui où elle atteint sa
    destination.**
15. **Le concentrateur (hub)** et **le répéteur** — un commutateur ou un routeur segmentent le
    domaine de collision, ils ne le prolongent pas.
16. **La couche transport** (TCP, orienté connexion, avec accusés de réception).
17. **La configuration TCP/IP de la machine elle-même** — c'est un test de bouclage interne
    (loopback), il ne teste ni le réseau local ni un hôte distant.
18. **Adresse de broadcast** — bloc `/28` = pas de 16 ; `111` tombe dans le sous-réseau
    `96–111`, et `111` en est la dernière adresse (broadcast).
19. **Adresse hôte** — bloc `/29` = pas de 8 ; `134` tombe dans le sous-réseau `128–135`
    (broadcast = `135`), donc `134` est une adresse hôte valide.
20. **Câble droit** : entre deux équipements de types différents (hôte ↔ switch, switch ↔
    routeur). **Câble croisé** : entre deux équipements de même type (hôte ↔ hôte, switch ↔
    switch, routeur ↔ routeur).
21. **Données → Segments → Paquets → Trames → Bits.**

**Point de vigilance** : questions 18 et 19 illustrent le même calcul (déterminer la taille du
bloc à partir du masque, puis situer l'adresse dans le bon sous-réseau) — c'est la même méthode
que le subnetting de `cours.md` section 3, appliquée à l'envers (identifier le type d'une
adresse donnée plutôt que construire un plan d'adressage).
