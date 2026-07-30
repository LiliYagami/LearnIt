# Corrigé — QCM Réseaux Série F

| # | Réponse | Justification |
|---|---|---|
| 1 | C, E | `ipconfig` (Windows moderne) et `winipcfg` (anciennes versions) ; `ifconfig` est la commande Linux/Unix. |
| 2 | C — 211 | `11010011₂` = 128+64+16+2+1 = 211. |
| 3 | A — 01101111 | `111` = 64+32+8+4+2+1 = `01101111₂`. |
| 4 | B, E — UDP, TCP | FTP/SMTP/TFTP sont des protocoles applicatifs, pas transport. |
| 5 | A, D — DSL, T1 | Ethernet, Ethernet sans fil et Token Ring sont des technologies LAN. |
| 6 | C | L'atténuation est la perte de puissance d'un signal en traversant un support. |
| 7 | A, D, E | Boucle fermée + source de tension + charge sont les 3 conditions physiques minimales d'un circuit électrique. Un isolant empêche le courant ; le reste n'est pas indispensable au principe de base. |
| 8 | A, C, F | CSMA/CD est une méthode LAN où chaque équipement écoute le média avant d'émettre, et un seul transmet à la fois (sinon collision). FDDI utilise un jeton, pas CSMA/CD. |
| 9 | C — Le PC et le routeur | Le concentrateur (hub) opère en couche 1 et n'a pas besoin d'adresse MAC, contrairement aux équipements actifs en couche 2/3. |
| 10 | D — 6 réseaux / 30 hôtes | `/27` depuis une base `/24` emprunte 3 bits (8 sous-réseaux possibles, 6 utilisables selon la convention classique excluant les sous-réseaux tout-à-zéro/tout-à-un) ; 5 bits d'hôtes restants ⟹ `2⁵−2=30` hôtes utilisables. |
| 11 | D | La latence est le délai de transmission entre la source et la destination. |
| 12 | B, E — Concentrateur, Répéteur | Ces équipements régénèrent le signal sans segmenter le domaine de collision, contrairement au commutateur, au pont ou au routeur. |
| 13 | D, E | `255.255.224.0` (`/19`) et `255.255.252.0` (`/22`) sont des masques valides et contigus, plus longs que le masque par défaut de classe B (`/16`). `255.0.0.0` est trop court (invalide pour sous-adresser une classe B) et `255.192.255.0` n'est pas contigu (invalide). *(NB : `255.255.255.128` serait également valide en toute rigueur — vérifie la contiguïté et la longueur du masque sur ton propre sujet si les options diffèrent.)* |
| 14 | D — Transport | TCP (couche transport) offre un service fiable et orienté connexion. |
| 15 | A | `127.0.0.1` est l'adresse de bouclage interne (loopback) : le ping teste la pile TCP/IP locale, pas le réseau. |
| 16 | C — Broadcast | `/28` = blocs de 16 ; `.111` est la dernière adresse du bloc `96–111` ⟹ adresse de diffusion de ce sous-réseau. |
| 17 | C — Hôte à commutateur | Câble droit entre équipements de types différents. |
| 18 | C — Hôte à un autre hôte | Câble croisé entre équipements de même type. |
| 19 | A — Adresse hôte | `/29` = blocs de 8 ; `.134` est dans le bloc `128–135` (réseau `.128`, broadcast `.135`) ⟹ `.134` est une adresse hôte valide (avant-dernière du bloc). |
| 20 | C — Données, segments, paquets, trames, bits | Encapsulation descendante : Application (données) → Transport (segments) → Réseau (paquets) → Liaison (trames) → Physique (bits). |
