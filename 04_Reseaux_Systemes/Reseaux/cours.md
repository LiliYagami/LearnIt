# Réseaux informatiques (RIM 2144 / RSE 2135)

> RIM 2144 (tronc commun, « Réseaux informatiques et maintenance ») et RSE 2135 (spécialité,
> « Réseaux et systèmes d'exploitation / Téléinformatique ») partagent le même socle : adressage
> IPv4, subnetting, et architecture réseau (DMZ, routage).

## 1. Modèle OSI (rappel rapide)

7 couches, de la plus basse (support physique) à la plus haute (application) :
`Physique → Liaison → Réseau → Transport → Session → Présentation → Application`.
Le **routeur** opère à la couche 3 (Réseau) : il achemine les paquets entre réseaux IP distincts.

## 2. Adressage IPv4 et détermination de l'adresse réseau

Une adresse IPv4 (32 bits) se décompose en **partie réseau** (NetID) et **partie hôte** (HostID),
frontière fixée par le masque. Pour obtenir l'adresse réseau à partir d'une adresse hôte : **ET
logique (AND) bit à bit** entre l'adresse IP et le masque.

## 3. Classes d'adresses et adresses privées

| Classe | Plage du 1ᵉʳ octet | Masque par défaut | Hôtes utilisables |
|---|---|---|---|
| A | 1 – 126 | `255.0.0.0` (`/8`) | `2²⁴ − 2 = 16 777 214` |
| B | 128 – 191 | `255.255.0.0` (`/16`) | `2¹⁶ − 2 = 65 534` |
| C | 192 – 223 | `255.255.255.0` (`/24`) | `2⁸ − 2 = 254` |

**Adresses privées** (RFC 1918, non routables sur Internet, réservées aux réseaux internes) :
`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. Une adresse publique (routable sur Internet)
doit être unique mondialement — les adresses privées, elles, peuvent se répéter d'un réseau local
à l'autre sans conflit.

**Adressage statique vs dynamique** : un poste client peut recevoir son IP automatiquement (via
DHCP) ou en statique. Un **serveur**, en revanche, doit avoir une IP **statique** — s'il changeait
automatiquement d'adresse, les clients ne sauraient plus où le joindre.

## 4. Méthode de subnetting (découpage en sous-réseaux)

Pour segmenter un réseau afin d'accueillir **N machines** par sous-réseau :

1. **Bits d'hôtes nécessaires** `n` : le plus petit entier tel que `2ⁿ − 2 ≥ N` (les deux adresses
   réservées — réseau et broadcast — ne sont pas utilisables comme adresses de machine).
   - Exemple : pour `N = 20` → `2⁵ − 2 = 30 ≥ 20` ⟹ `n = 5` bits d'hôtes.
2. **Masque de sous-réseau** : sur l'octet concerné, `8 − n` bits sont réservés à la
   sous-segmentation. Pour `n = 5` : `11100000₂ = 224₁₀` → masque `255.255.255.224` (`/27`).
3. **Taille de bloc** : `2ⁿ` (ici `32`). Les sous-réseaux progressent par pas de cette taille :
   `.0`, `.32`, `.64`, `.96`, …

### Exemple résolu
Machine du standard : `212.122.148.50/24`, besoin de sous-réseaux de 20 machines.
1. Adresse réseau principale : `212.122.148.50 AND 255.255.255.0 = 212.122.148.0`.
2. Masque pour 20 machines : `n = 5` ⟹ `255.255.255.224` (démonstration ci-dessus).
3. Sous-réseau de la machine `.50` : `50₁₀ = 00110010₂`, masque `224₁₀ = 11100000₂` →
   `00110010 AND 11100000 = 00100000₂ = 32₁₀` ⟹ sous-réseau `212.122.148.32`.
4. Numéro d'hôte : 5 bits de poids faible de `50` → `10010₂ = 18₁₀` ⟹ **poste n° 18** du
   sous-réseau `212.122.148.32`.

## 5. Signal et transmission

- **Signal** : information transmise sous forme d'ondes — **analogique** (continu, ex. la voix
  captée par un micro) ou **numérique** (discret, impulsions binaires 0/1).
- **Chaîne de transmission** : **émetteur** (convertit les données en signal, ex. un modem) →
  **canal de transmission** (support physique/virtuel emprunté par le signal) → **récepteur**
  (reconvertit le signal en données).
- **Supports de transmission** :
  - **Câbles en cuivre** : lignes téléphoniques, câbles Ethernet.
  - **Fibre optique** : signaux lumineux, grande vitesse, très longue distance, faible perte de
    signal — support le mieux adapté aux communications à très haute vitesse.
  - **Ondes radio** : communications sans fil (Wi-Fi, téléphonie mobile).
  - **Faisceaux hertziens / micro-ondes** : liaisons satellite, liaisons point à point.

**Modulation** (encoder les données dans un signal porteur) :
| Technique | Principe |
|---|---|
| **AM** (Amplitude) | fait varier l'**amplitude** du signal porteur |
| **FM** (Fréquence) | fait varier la **fréquence** du signal porteur |
| **PM** (Phase) | fait varier la **phase** du signal porteur |

> 💡 La transmission **numérique** est généralement moins sensible au bruit et aux interférences
> que l'analogique — un signal numérique se régénère (0/1), un signal analogique dégradé reste
> dégradé.

**Multiplexage** (transmettre plusieurs signaux sur un seul canal) :
- **FDM** (Répartition en Fréquence) : chaque signal occupe une **bande de fréquence**
  différente, tous transmis **simultanément**.
- **TDM** (Répartition Temporelle) : les signaux se partagent le canal en **alternant** dans le
  temps, à tour de rôle.

**Normes** : `IEEE 802.11` (Wi-Fi), `ITU-T` (organisme international de normalisation des
télécommunications).

## 6. Couche physique et liaison : câblage, MAC, collision

- **Atténuation** : dégradation d'un signal au cours de son passage dans un support de
  transmission (le signal s'affaiblit avec la distance).
- **Latence** : délai entre le moment où une trame quitte l'équipement source et celui où elle
  atteint sa destination.
- **Câble droit** (*straight-through*) : relie deux équipements de **types différents** (hôte ↔
  switch, switch ↔ routeur). **Câble croisé** (*crossover*) : relie deux équipements de **même
  type** (hôte ↔ hôte, switch ↔ switch, routeur ↔ routeur).
- **Adresse MAC** : adresse **physique** (pas logique, contrairement à l'IP), codée sur **48
  bits**. Les 3 premiers octets identifient le fabricant (**OUI**). Toute interface réseau en a
  une — PC, imprimante réseau, routeur — pas seulement les PC.
- **Domaine de collision** : ensemble d'équipements qui se disputent le même support de
  transmission. Un **concentrateur (hub)** prolonge le domaine de collision (diffuse à tous les
  ports) ; un **commutateur (switch)** ou un **routeur** le segmentent (chaque port = son propre
  domaine).
- **CSMA/CD** : méthode d'accès historique d'Ethernet en LAN — avant de transmettre, un
  équipement **écoute si le média est libre** ; un seul équipement transmet à la fois.
- **Topologies physiques** : **bus** (tous les équipements sur un même câble partagé),
  **anneau/Token Ring** (câblage en boucle, jeton circulant pour autoriser l'émission),
  **étoile** (chaque équipement relié individuellement à un concentrateur/commutateur central —
  la plus courante aujourd'hui).

## 7. ARP, DHCP, DNS

- **ARP** (*Address Resolution Protocol*) : résout une **adresse IP en adresse MAC** sur le
  réseau local. Si un hôte connaît l'IP mais pas la MAC de destination, il envoie une
  **requête ARP en diffusion (broadcast)** à tout le réseau local ; l'équipement possédant cette
  IP répond avec sa MAC.
- **DHCP** : attribue automatiquement IP, masque et passerelle aux machines qui se connectent.
- **DNS** : fait le lien entre un **nom de domaine** et une **adresse IP**.
- **`ping 127.0.0.1`** : teste la pile TCP/IP de la machine **elle-même** (adresse de
  **bouclage/loopback**) — ne vérifie ni le réseau local ni la connexion à un hôte distant.

## 8. TCP vs UDP et encapsulation

| | TCP | UDP |
|---|---|---|
| Mode | Orienté connexion (établit une session) | Sans connexion |
| Fiabilité | Accusés de réception, retransmission des paquets perdus | Aucune garantie de livraison |
| Coût | Overhead réseau plus élevé (retransmissions, contrôle) | Plus léger, plus rapide |
| Usage typique | HTTP, transfert de fichiers | Streaming, DNS, VoIP |

**Encapsulation** (en émission, du plus haut niveau au plus bas) :
`Données → Segments (transport) → Paquets (réseau) → Trames (liaison) → Bits (physique)`.
Chaque couche ajoute son propre en-tête à l'unité de la couche du dessus.

## 9. Sécurité réseau de base

- **DDoS** (*Distributed Denial of Service*) : attaque qui **sature un serveur de requêtes**
  (souvent depuis de nombreuses machines à la fois), l'empêchant de répondre aux demandes
  légitimes. À ne pas confondre avec le phishing (hameçonnage) ou l'injection SQL, qui visent à
  voler des données plutôt qu'à saturer un service.
- **Mot de passe robuste** : combine lettres, chiffres et symboles — un mot de passe composé
  d'un seul type de caractère (que des chiffres, que des lettres) ou trop court est vulnérable
  aux attaques par force brute.

## 10. Architecture réseau : DMZ et table de routage

- **Routeur** : équipement d'interconnexion (couche 3 OSI), route les paquets entre réseaux
  distincts.
- **ADSL** : technologie de transmission haut débit sur ligne téléphonique cuivre.
- **DMZ (zone démilitarisée)** : sous-réseau isolé hébergeant les serveurs accessibles depuis
  l'extérieur (Web, mail), pour protéger le réseau interne.

### Exemple résolu — routeur tri-interface (cas SNE)
Réseau `192.168.20.0/24` (DMZ), réseau administratif `192.168.10.0/24`, routeur avec 3 interfaces :

| Réseau cible | Masque | Passerelle (next hop) | Interface |
|---|---|---|---|
| 192.168.20.0 (DMZ) | 255.255.255.0 (/24) | 192.168.20.254 | eth0 |
| 192.168.10.0 (Admin) | 255.255.255.0 (/24) | 192.168.10.254 | eth1 |
| 83.0.0.0 (Internet) | 255.0.0.0 (/8) | 83.156.140.21 | WAN |

## Ressources
- `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` — module 3 (Réseaux).
- `Epreuve/PDFs/retranscription_epreuves_SIL_p13_20.pdf` — sujets Tronc commun et Spécialité (Dossier réseaux).
- `04_Reseaux_Systemes/Systemes/` — volet systèmes d'exploitation de RSE 2135.
- `Epreuve/G7/telecommunications_cours_qcm.pdf` — synthèse de cours + QCM avec corrigé officiel
  (signal, modulation, multiplexage, supports de transmission, normes) : source de la section 5
  et de `exercices/04_telecoms/exo.md`.
- `Epreuve/G4/Épreuve - Réseaux et Protocoles (Série B).pdf` et
  `Epreuve/G20/Epreuve_Reseaux_Serie_F.pdf` — QCM type Cisco (ARP, MAC, câblage, CSMA/CD,
  TCP/UDP, encapsulation, subnetting), sans corrigé officiel : source des sections 6 à 8 et de
  `exercices/03_qcm_reseaux/exo.md`, réponses construites et vérifiées.
- `Epreuve/G10/Epreuve_Informatique_QCM.pdf` et
  `Epreuve/G22/Epreuve_Examen_National_Licence_SIL.pdf` — QCM généralistes sans corrigé officiel :
  source de la section 3 (classes IP/privées, adressage statique) et de la section 9 (DDoS, mot
  de passe robuste), réponses construites et vérifiées. Le reste de G22 (Dossier 1 Architecture,
  cas Excel MIWA) recoupe respectivement G8 et le cas BTP déjà traités ailleurs — non repris ici.
