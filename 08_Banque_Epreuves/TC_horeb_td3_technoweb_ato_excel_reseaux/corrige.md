# Corrigé — Tronc Commun HOREB, TD 3 (18 juillet 2026)

## Dossier 1 : Technologies Web

| # | Réponse | Justification |
|---|---|---|
| 1 | d — 410 | 410 Gone : ressource explicitement et définitivement supprimée (vs 404, qui signifie juste « introuvable », sans préjuger du caractère permanent). |
| 2 | b — Route | Le routeur Laravel associe l'URL/méthode HTTP entrante au contrôleur cible, avant l'exécution du traitement métier (le middleware intercepte, mais c'est la route qui « reçoit » et dispatch la requête). |
| 3 | b — Token CSRF | Jeton unique par formulaire/session, vérifié à la soumission pour confirmer que la requête vient bien du site (Laravel : `@csrf`). |
| 4 | c — Communication sans état (Stateless) | Chaque requête REST contient toute l'information nécessaire, le serveur ne conserve pas d'état de session entre les requêtes. |
| 5 | b — La persistance des données | `localStorage` persiste indéfiniment (jusqu'à suppression explicite) ; `sessionStorage` est effacé à la fermeture de l'onglet/session. |
| 6 | b — RSA ou ECDHE | Algorithmes utilisés dans la phase de handshake TLS pour échanger/dériver la clé de session de façon sécurisée. |
| 7 | b — Namespace Linux | Les namespaces isolent les vues (PID, réseau, montages…) de chaque conteneur (avec les cgroups pour les ressources). |
| 8 | c — Cross Site Scripting | Injection de script malveillant exécuté dans le navigateur d'une victime (XSS). |
| 9 | b — Distribuer les requêtes entre plusieurs serveurs | Un reverse proxy comme Nginx répartit la charge (load balancing) et masque les serveurs réels. |
| 10 | b — Multiplexage | HTTP/2 multiplexe plusieurs flux de requêtes/réponses sur une seule connexion TCP, réduisant la latence. |

## Dossier 2 : ATO

| # | Réponse | Justification |
|---|---|---|
| 1 | b — Aux unités d'exécution multiples | Le superscalaire duplique les unités d'exécution (ALU, FPU…) pour lancer plusieurs instructions par cycle. |
| 2 | a — Réduction des conflits | Un bloc mémoire peut se placer n'importe où dans le cache : élimine les conflits de correspondance (au prix d'un contrôleur plus complexe). |
| 3 | b — Contrôleur d'interruptions | Composant (PIC/APIC) qui priorise et route les IRQ vers le CPU. |
| 4 | b — NVMe | Protocole conçu pour exploiter le parallélisme des SSD via PCIe, bien plus rapide qu'IDE/AHCI-SATA. |
| 5 | c — RAM | La RAM perd son contenu hors tension ; SSD, ROM et mémoire Flash sont non volatiles. |
| 6 | b — Traduire les adresses virtuelles | La Memory Management Unit convertit les adresses virtuelles (vues par les processus) en adresses physiques (RAM réelle). |
| 7 | b — MESI | Protocole de cohérence de cache (Modified/Exclusive/Shared/Invalid) entre cœurs. |
| 8 | b — Augmenter le parallélisme | Le pipeline superpose les étapes de traitement de plusieurs instructions successives. |
| 9 | b — Aux périphériques d'accéder directement à la mémoire | Direct Memory Access : transfert sans solliciter le CPU à chaque octet. |
| 10 | c — PCIe Gen5 x16 | Bus d'extension le plus rapide actuellement pour les cartes graphiques. |

## Dossier 3 : Microsoft Excel

**Tableau intermédiaire** (Brut = Qté × Prix ; Après remise = Brut × (1 − Remise) ; TVA = Après
remise × 18 % ; TTC = Après remise × 1,18) :

| Produit | Brut | Après remise | TVA | TTC |
|---|---|---|---|---|
| SSD | 1 125 000 | 1 068 750 | 192 375 | 1 261 125 |
| RAM | 1 125 000 | 1 035 000 | 186 300 | 1 221 300 |
| CPU | 1 440 000 | 1 296 000 | 233 280 | 1 529 280 |
| Carte mère | 1 500 000 | 1 410 000 | 253 800 | 1 663 800 |

1. **Montant brut** : `=B2*C2` (Qté × Prix), recopiée sur les 4 lignes.
2. **Montant après remise** : `=E2*(1-D2)` où `E2` est le montant brut calculé en 1.
3. **TVA** : `=F2*18%` (ou `*$G$1` si le taux 18 % est isolé dans une cellule dédiée), où `F2`
   est le montant après remise.
4. **Montant TTC** : `=F2+G2` (après remise + TVA), soit aussi `=F2*1.18`.
5. **Produit au TTC le plus élevé** : **Carte mère** (1 663 800 FCFA). Formule dynamique :
   `=INDEX(A2:A5;EQUIV(MAX(H2:H5);H2:H5;0))`.
6. **RECHERCHEX** : `=RECHERCHEX("SSD";A2:A5;C2:C5)` → renvoie `75000` (recherche "SSD" dans la
   colonne Produit, renvoie la valeur correspondante en colonne Prix).
7. **SI imbriqué** : `=SI(H2>=500000;"ÉLEVÉ";SI(H2>=200000;"MOYEN";"FAIBLE"))` où `H2` est le
   TTC. Avec les valeurs du tableau, les 4 produits affichent tous « ÉLEVÉ » (tous les TTC
   dépassent 500 000 FCFA) — la formule reste valable pour d'autres jeux de données où les 3 cas
   se répartissent réellement.
8. **Graphique en colonnes** : sélectionner la plage `Produit` + `TTC`, onglet **Insertion** →
   groupe **Graphiques** → **Histogramme** (colonnes groupées).
9. **Tableau croisé dynamique** : sélectionner les données → **Insertion** → **Tableau croisé
   dynamique** → glisser *Produit* en **Lignes** et *TTC* (ou *Montant*) en **Valeurs** (agrégation
   Somme) pour obtenir le chiffre d'affaires par produit.
10. **Mise en forme conditionnelle** : sélectionner la colonne TTC → **Accueil** → **Mise en
    forme conditionnelle** → **Règles de mise en surbrillance des cellules** → **Supérieur à…** →
    `1000000` → choisir un format (ex. remplissage rouge). Les 4 produits dépassant 1 000 000 FCFA
    seraient tous mis en évidence ici.

## Dossier 4 : Réseaux informatiques

### 1-5. VLSM sur `192.168.100.0/24`

Allocation par ordre décroissant de besoin (méthode VLSM standard) :

| Sous-réseau | Besoin | Hôtes utiles requis | Masque | Bloc | Adresse réseau | 1ʳᵉ utilisable | Dernière utilisable | Broadcast | Adresses perdues |
|---|---|---|---|---|---|---|---|---|---|
| Administration | 60 postes | ≥ 60 | /26 | 64 | 192.168.100.0 | 192.168.100.1 | 192.168.100.62 | 192.168.100.63 | 62 − 60 = **2** |
| Comptabilité | 28 postes | ≥ 28 | /27 | 32 | 192.168.100.64 | 192.168.100.65 | 192.168.100.94 | 192.168.100.95 | 30 − 28 = **2** |
| Informatique | 18 postes | ≥ 18 | /27 | 32 | 192.168.100.96 | 192.168.100.97 | 192.168.100.126 | 192.168.100.127 | 30 − 18 = **12** |
| Direction | 10 postes | ≥ 10 | /28 | 16 | 192.168.100.128 | 192.168.100.129 | 192.168.100.142 | 192.168.100.143 | 14 − 10 = **4** |
| Serveurs | 6 postes | ≥ 6 | /29 | 8 | 192.168.100.144 | 192.168.100.145 | 192.168.100.150 | 192.168.100.151 | 6 − 6 = **0** |

- **Informatique** a besoin de 18 hôtes : un `/28` (14 utilisables) est insuffisant, il faut
  passer au `/27` (30 utilisables) — d'où les 12 adresses « perdues » les plus importantes du
  découpage.
- **Total des adresses allouées** : 64+32+32+16+8 = 152 sur 256 disponibles dans le `/24`.
  Il reste `192.168.100.152` à `192.168.100.255` (104 adresses) **non allouées**, réservées pour
  une croissance future — ce n'est pas la même chose que les adresses « perdues » ci-dessus, qui
  sont celles gaspillées *à l'intérieur* de chaque bloc alloué.
- **Total des adresses perdues (au sein des blocs alloués)** : 2 + 2 + 12 + 4 + 0 = **20**.

### 6. Pourquoi un switch ne remplace pas un routeur

Un switch opère en couche 2 (liaison de données) : il commute des trames selon des adresses MAC,
**à l'intérieur d'un même réseau/VLAN**. Il ne sait pas interpréter une adresse IP ni décider d'un
chemin entre deux réseaux différents. Le routeur opère en couche 3 (réseau) : il lit l'adresse IP
de destination, consulte une table de routage et **achemine les paquets entre réseaux distincts**
(il fait aussi office de passerelle par défaut). Sans routeur, deux sous-réseaux VLSM différents
(ex. Administration et Serveurs ci-dessus) ne peuvent pas communiquer entre eux, même reliés au
même switch.

### 7. NAT, PAT, Proxy

- **NAT (Network Address Translation)** : traduit une adresse IP privée en adresse IP publique
  (et inversement), en général selon une correspondance **une IP privée ↔ une IP publique**.
  Opère en couche 3, de façon transparente pour les applications.
- **PAT (Port Address Translation, ou « NAT overload »)** : variante du NAT où **plusieurs**
  adresses IP privées partagent **une seule** IP publique, les flux étant distingués par numéro
  de port source. C'est le mécanisme utilisé par la plupart des box/routeurs domestiques.
- **Proxy** : serveur intermédiaire **applicatif** (couche 7) auquel le client adresse
  explicitement sa requête ; le proxy la relaie pour son compte (et peut filtrer, mettre en cache
  ou anonymiser). Contrairement à NAT/PAT, il n'est pas transparent au niveau réseau et peut
  interpréter le contenu de la requête (ex. proxy HTTP).

### 8. Fonctionnement d'un VPN IPSec

IPSec établit un tunnel chiffré entre deux extrémités (site à site, ou poste nomade vers le
réseau de l'entreprise) à travers un réseau public. Il se déroule en deux phases via le protocole
**IKE** : la **phase 1** négocie un canal sécurisé et authentifie les deux extrémités (échange de
clés Diffie-Hellman), la **phase 2** négocie les **SA** (Security Associations) qui définiront
comment chiffrer le trafic réel. Le trafic est ensuite protégé par **ESP** (chiffrement +
intégrité) et/ou **AH** (intégrité seule) ; en **mode tunnel**, le paquet IP original est
entièrement encapsulé dans un nouveau paquet IP, ce qui masque l'adressage interne et permet de
relier deux réseaux privés en toute confidentialité à travers Internet.

### 9. Rôle d'un pare-feu de nouvelle génération (NGFW)

Un NGFW va au-delà du filtrage classique par IP/port (couches 3/4) : il fait de l'**inspection
approfondie des paquets** (DPI) jusqu'en couche 7 pour identifier l'application réellement
utilisée (indépendamment du port), intègre des fonctions d'**IPS/IDS** (détection/prévention
d'intrusion), un moteur **antivirus/anti-malware**, un contrôle **par utilisateur/identité**
(pas seulement par IP), et souvent l'**inspection du trafic chiffré SSL/TLS**.

### 10. Architecture réseau sécurisée proposée

```
Internet
   │
[Pare-feu externe]
   │
  DMZ  ──── Serveur Web (public)
   │  ──── Serveur DNS (public)
   │
[Pare-feu interne]
   │
Réseau interne (LAN)
   ├── Contrôleur de domaine (Active Directory)
   ├── Serveur DHCP
   └── Postes utilisateurs
```

Deux pare-feux (ou un pare-feu à trois interfaces) délimitent trois zones de confiance
croissante : Internet (non fiable) → DMZ (services exposés publiquement : Web, DNS) → réseau
interne (Contrôleur de domaine, DHCP, postes). Les services accessibles depuis Internet
(Web, DNS) sont isolés dans la DMZ : si l'un d'eux est compromis, l'attaquant reste bloqué par le
second pare-feu et n'accède pas directement à l'annuaire (AD) ni aux postes du LAN. Le contrôleur
de domaine et le DHCP, sensibles, ne sont **jamais** exposés directement à Internet.
