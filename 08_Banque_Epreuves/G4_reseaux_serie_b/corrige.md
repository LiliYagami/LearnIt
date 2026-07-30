# Corrigé — Réseaux et Protocoles Série B

| # | Réponse(s) | Justification |
|---|---|---|
| 1 | a | Le sans-fil libère l'hôte de la contrainte du câble → mobilité. |
| 2 | Couche transport | Les *segments* sont l'unité de données de la couche 4 (TCP/UDP). |
| 3 | DHCP | Attribution automatique d'adresses IP. |
| 4 | d — Codage Manchester | Codage de ligne historique de l'Ethernet (10BASE-T et versions antérieures). |
| 5 | a, b | c est fausse (la requête ARP cible l'adresse MAC de **diffusion**, pas de multidiffusion, et ne connaît pas l'adresse MAC cherchée) ; d est fausse (sans réponse, le paquet est abandonné, pas diffusé). |
| 6 | c | La passerelle n'est utile que pour sortir du réseau local ; en LAN, la résolution ARP locale suffit. |
| 7 | d — Un routeur | Le routage (inter-réseaux) est une fonction du routeur. |
| 8 | a, c, e — TCP, HTTP, UDP | IP et Ethernet sont aussi utilisés par les équipements intermédiaires (routeurs, commutateurs) ; TCP/UDP/HTTP ne concernent que les hôtes d'extrémité. |
| 11 | c — LAN sans fil | Équipements mobiles (tablettes/smartphones) → connexion sans fil. |
| 12 | b | Les retransmissions liées à la fiabilité de TCP (accusés de réception, renvoi de segments perdus) génèrent le trafic supplémentaire. |
| 13 | b, c | a est fausse (l'adresse MAC est physique, pas logique) ; d est fausse (c'est l'IEEE, pas l'ISO, qui régule les adresses MAC). |
| 14 | a, b, d | `/27` = `255.255.255.224` (d vrai) ; `192.168.x.x` = plage privée (a vrai) ; la passerelle `192.168.34.1` est dans le sous-réseau `.0/27` alors que l'hôte `.47` est dans `.32/27` — passerelle **hors du sous-réseau de l'hôte**, donc injoignable ⟹ pas de communication hors réseau local (b vrai). c est fausse (`/27` = 30 hôtes max, pas 126) ; e et f fausses (adresse privée, pas de diffusion). |
| 15 | d — 15 | `/26` = blocs de 64 ; `.143` est dans le bloc `128-191` ; position = 143 − 128 = 15. |
| 16 | a — 32 | Une adresse IPv4 est codée sur 32 bits. |
| 17 | d — 255.255.254.0 | 510 machines ⟹ `2⁹−2=510` ⟹ 9 bits d'hôtes ⟹ 23 bits réseau ⟹ `/23` = `255.255.254.0`. |
| 18 | d | Pour un hôte distant, la trame de couche 2 est adressée à la **passerelle** (saut suivant), pas à l'hôte final. |
| 19 | c — DNS | Résolution nom de domaine ↔ adresse IP. |
| 20 | c — 255.255.224.0 | `/19` = 19 bits réseau = 16 (deux premiers octets) + 3 bits du 3ᵉ octet = `11100000₂ = 224` ⟹ `255.255.224.0`. |
