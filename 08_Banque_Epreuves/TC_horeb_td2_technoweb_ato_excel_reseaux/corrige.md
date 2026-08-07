# Corrigé — Tronc Commun HOREB, TD 2 (11 juillet 2026)

## Dossier 1 : Technologies Web

| # | Réponse | Justification |
|---|---|---|
| 1 | c — Le serveur d'applications | Il exécute la logique métier, interroge la base de données et construit le HTML dynamique ; le serveur Web se contente en général de le transmettre. |
| 2 | b — 201 | Code HTTP « Created », renvoyé après une création de ressource réussie. |
| 3 | c — PUT | PUT remplace intégralement une ressource : rejouer la même requête produit le même état final (idempotent). POST crée une nouvelle ressource à chaque appel. |
| 4 | b — `<article>` | Contenu autonome, réutilisable/distribuable indépendamment (ex. un article de blog, un post). |
| 5 | b — `display:flex` | Propriété CSS qui active le modèle de layout Flexbox sur un conteneur. |
| 6 | c — rem | *root em* : relative à la taille de police de `<html>` (contrairement à `em`, relative au parent direct). |
| 7 | a — Promise | Représente le résultat futur d'une opération asynchrone, sans bloquer le thread principal. |
| 8 | c — TLS | Transport Layer Security, successeur de SSL, chiffre les échanges HTTP (→ HTTPS). |
| 9 | b — Séparer les responsabilités entre les données, l'affichage et la logique métier | Modèle-Vue-Contrôleur : découplage des couches. |
| 10 | b — DNS | Résolution du nom de domaine en adresse IP avant toute connexion HTTP. |

## Dossier 2 : Architecture et technologies des ordinateurs

| # | Réponse | Justification |
|---|---|---|
| 1 | b — Le partage du même bus pour les données et les instructions | Dans l'architecture Von Neumann, un seul bus sert aux deux, ce qui limite le débit (contrairement à Harvard, bus séparés). |
| 2 | b — L'UAL (ALU) | Arithmetic Logic Unit : exécute les calculs arithmétiques et logiques. |
| 3 | c — PC (Program Counter) | Compteur ordinal, contient l'adresse de la prochaine instruction. |
| 4 | b — Recherche → Décodage → Exécution | Cycle d'instruction classique (Fetch → Decode → Execute). |
| 5 | b — Cache L1 | Mémoire la plus proche du cœur du processeur, temps d'accès le plus court (ordre : registres < L1 < L2 < L3 < RAM < SSD < disque dur). |
| 6 | b — Pour réduire progressivement le temps moyen d'accès aux données | Hiérarchie L1 (rapide/petit) → L3 (plus lent/plus grand) pour équilibrer vitesse et capacité. |
| 7 | c — Bus d'adresses | Transporte l'adresse mémoire à lire/écrire (le bus de données transporte la valeur elle-même). |
| 8 | b — Exécuter plusieurs étapes d'instructions simultanément | Le pipeline superpose les étapes (fetch/decode/execute) de plusieurs instructions successives. |
| 9 | b — DMA (Direct Memory Access) | Permet à un périphérique d'accéder à la RAM sans solliciter le CPU à chaque transfert. |
| 10 | b — Elle réduit les conflits de cache | Une ligne mémoire peut se placer dans plusieurs emplacements possibles, limitant les évictions prématurées. |
| 11 | b — Chipset | Ensemble de circuits coordonnant CPU, mémoire et périphériques (northbridge/southbridge historiquement). |
| 12 | b — UEFI | Unified Extensible Firmware Interface, successeur moderne du BIOS. |
| 13 | c — Cache L3 | Partagée entre tous les cœurs, contrairement à L1/L2 qui sont généralement dédiées à chaque cœur. |
| 14 | c — PCI Express x16 | Bus d'extension à haut débit utilisé pour les cartes graphiques modernes. |
| 15 | b — Une augmentation de la bande passante mémoire | La DDR5 monte en fréquence effective (MT/s), donc en débit, par rapport à la DDR4. |

## Dossier 3 : Microsoft Excel

| # | Réponse | Justification |
|---|---|---|
| 1 | `=B2*C2` | Montant = Quantité × Prix unitaire, pour la première ligne de données (Clavier, ligne 2). |
| 2 | `=SOMME(D2:D4)` | Fonction Somme (SUM en anglais), appliquée à la colonne des montants. |
| 3 | `=MOYENNE(D2:D4)` | Fonction Moyenne (AVERAGE en anglais). |
| 4 | Sélectionner les cellules à fusionner, puis onglet **Accueil** → groupe **Alignement** → **Fusionner et centrer** (ou variantes « Fusionner » / « Fusionner sans centrer »). | Fonction native du ruban Excel, fusionne plusieurs cellules adjacentes en une seule. |

## Dossier 4 : Réseaux informatiques

| # | Réponse | Justification |
|---|---|---|
| 1 | b — Le routeur | Équipement de couche 3 qui relie deux réseaux différents (réseau interne ↔ Internet). |
| 2 | c — Acheminer les paquets entre différents réseaux | Fonction de routage : détermine le chemin des paquets IP. |
| 3 | b — Le partage de ressources et services réseau | Rôle typique d'un serveur (fichiers, applications, impression, etc.). |
| 4 | b — Un LAN | Réseau local reliant les postes internes d'un même site. |
| 5 | a — Les moyens possibles d'accès distant au réseau | ADSL, WiFi, 3G et VPN sont des modes de connexion, pas des composants matériels internes. |
| 6 | a — Un tunnel sécurisé à travers Internet | Le VPN chiffre et encapsule le trafic entre le poste distant et le réseau de l'entreprise. |
| 7 | c — Imprimante réseau | Périphérique partagé accessible par plusieurs postes via le réseau. |
| 8 | b — DHCP | Dynamic Host Configuration Protocol : attribution automatique d'adresses IP. |
| 9 | b — DNS | Résolution nom de domaine → adresse IP. |
| 10 | b — Ajouter un pare-feu entre Internet et le réseau interne | Filtre le trafic entrant/sortant, réduit la surface d'exposition du réseau interne. |
