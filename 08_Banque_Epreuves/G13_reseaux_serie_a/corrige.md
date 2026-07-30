# Corrigé — Réseaux Informatiques Série A

| # | Réponse | Justification |
|---|---|---|
| 1 | c — Fixe | Mixte, maillé, anneau, bus sont de vraies topologies ; « fixe » n'en est pas une. |
| 2 | a — IPv4 | Encore la version dominante en usage mondial malgré la progression d'IPv6. |
| 3 | b — 802.3 | Norme IEEE de l'Ethernet filaire. |
| 4 | b — PC à PC | Câble croisé pour relier deux équipements de **même type** ; câble droit entre types différents (PC-switch, switch-routeur). |
| 5 | e — Liaison de transmission | N'existe pas dans le modèle OSI (les 7 couches réelles : Physique, Liaison de données, Réseau, Transport, Session, Présentation, Application). |
| 6 | b — Étoile | Le switch est le nœud central d'une topologie en étoile. |
| 7 | b — Réseau | Le paquet est l'unité de la couche 3 (IP). |
| 8 | c — 190.24.0.0 | `190.x` = classe B, masque par défaut `/16` ⟹ réseau `190.24.0.0`. |
| 9 | c — Hexadécimale | Une adresse MAC (48 bits) s'écrit en hexadécimal (ex. `00:1A:2B:...`). |
| 10 | d — niveau 4 | UDP est un protocole de la couche Transport. |
| 11 | c — Un routeur | `198.200.30.0` et `121.0.0.0` sont deux réseaux distincts ⟹ il faut router entre eux. |
| 12 | b — Un commutateur | Avec `/24`, `198.200.30.40` et `198.200.30.129` sont dans le **même** réseau `198.200.30.0/24` ⟹ communication locale, un switch suffit. |
| 13 | b — RJ45 | Connecteur standard des câbles réseau Ethernet. |
| 14 | c — 8 | Un câble réseau UTP (RJ45) câble 8 broches (4 paires torsadées). |
| 15 | b — Un Switch | Commutateur = Switch. |
| 16 | b — Un routeur | `192.168.0.1` et `172.10.0.23` sont sur des réseaux différents ⟹ routage nécessaire. |
| 17 | a — Câbles droits | PC-switch = équipements différents ⟹ câble droit. |
| 18 | b | L'adresse MAC est gravée par le fabricant de la carte réseau (adresse physique). |
| 19 | a — Adresse privée | Plages RFC 1918 réservées aux réseaux locaux. |
| 20 | c — 192.168.10.191 | `/26` = blocs de 64 ; `.134` est dans le bloc `128–191` ⟹ broadcast = `.191`. |
