# Préparation Examen National SIL — Tronc Commun — TD 3 (18 juillet 2026)

*Source : `Epreuve/PDFs/ADITIONALPDFs/TD_3_TC.pdf` (HOREB ACADEMY, animateur M. AKOTONOU) —
Durée : 2 heures. 4 dossiers : Technologies Web et ATO en QCM ; Excel et Réseaux en exercices
pratiques.*

## Dossier 1 : Technologies Web (QCM)

1. Dans une architecture REST, quel code HTTP est le plus approprié lorsqu'une ressource demandée
   n'existe plus de façon permanente ? a) 301 b) 302 c) 404 d) 410
2. Dans une architecture MVC Laravel, quel composant est chargé de recevoir les requêtes HTTP
   avant leur traitement ? a) Middleware b) Route c) Contrôleur d) Modèle
3. Lequel des mécanismes suivants protège efficacement contre les attaques CSRF ? a) JWT
   b) Token CSRF c) HTTPS d) Hash SHA-256
4. Une API REST respecte principalement quel principe architectural ? a) Communication orientée
   connexion b) État conservé côté serveur c) Communication sans état (Stateless)
   d) Architecture Peer-to-Peer
5. Quelle différence fondamentale existe entre Local Storage et Session Storage ? a) La taille
   maximale b) La persistance des données c) Le chiffrement d) Le protocole HTTP utilisé
6. Quel algorithme est principalement utilisé dans TLS pour l'échange sécurisé des clés ?
   a) MD5 b) RSA ou ECDHE c) CRC32 d) DES
7. Dans Docker, quel composant permet d'isoler les processus des conteneurs ? a) Hyperviseur
   b) Namespace Linux c) BIOS d) JVM
8. Quelle vulnérabilité permet principalement d'exécuter du JavaScript malveillant dans le
   navigateur d'un utilisateur ? a) SQL Injection b) Buffer Overflow c) Cross Site Scripting
   d) DNS Spoofing
9. Quel est le rôle d'un Reverse Proxy comme Nginx ? a) Héberger les bases Oracle b) Distribuer
   les requêtes entre plusieurs serveurs c) Créer les tables SQL d) Gérer uniquement le DNS
10. Dans HTTP/2, quel mécanisme améliore principalement les performances ? a) Compression ZIP
    b) Multiplexage c) DHCP d) SMTP

## Dossier 2 : Architecture et technologies des ordinateurs — ATO (QCM)

1. Dans un processeur superscalaire, plusieurs instructions peuvent être exécutées simultanément
   grâce : a) au cache L1 b) aux unités d'exécution multiples c) au BIOS d) au chipset
2. Quel est le principal avantage d'une mémoire cache associative complète ? a) Réduction des
   conflits b) Faible coût c) Grande capacité d) Simplicité
3. Lors d'une interruption matérielle (IRQ), quel composant décide du traitement de
   l'interruption ? a) ALU b) Contrôleur d'interruptions c) RAM d) SSD
4. Quelle technologie améliore principalement les performances des SSD modernes ? a) FAT32
   b) NVMe c) IDE d) BIOS
5. Lequel des éléments suivants est volatile ? a) SSD b) ROM c) RAM d) Flash
6. Le rôle principal de la MMU est : a) gérer les interruptions b) traduire les adresses
   virtuelles c) contrôler le disque d) gérer le BIOS
7. Dans une architecture multicœur, quel mécanisme garantit la cohérence du cache ? a) RAID
   b) MESI c) DHCP d) SMTP
8. Quelle est la fonction principale du pipeline ? a) Réduire le nombre d'instructions
   b) Augmenter le parallélisme c) Diminuer la fréquence d) Supprimer le cache
9. Le mode DMA permet principalement : a) d'augmenter la RAM b) aux périphériques d'accéder
   directement à la mémoire c) de compresser les données d) de chiffrer les fichiers
10. Quel bus offre actuellement les meilleures performances pour les GPU ? a) PCI b) AGP
    c) PCIe Gen5 x16 d) ISA

## Dossier 3 : Microsoft Excel

Une entreprise possède le tableau suivant (colonnes A: *Produit*, B: *Qté*, C: *Prix*,
D: *Remise*, E: *TVA* ; données à partir de la ligne 2) :

| Produit | Qté | Prix | Remise | TVA |
|---|---|---|---|---|
| SSD | 15 | 75 000 | 5% | 18% |
| RAM | 25 | 45 000 | 8% | 18% |
| CPU | 8 | 180 000 | 10% | 18% |
| Carte mère | 12 | 125 000 | 6% | 18% |

**Travail demandé**

1. Calculer le montant brut.
2. Calculer le montant après remise.
3. Calculer la TVA.
4. Calculer le montant TTC.
5. Déterminer le produit ayant le montant TTC le plus élevé.
6. Utiliser `RECHERCHEX()` pour retrouver le prix d'un produit.
7. Écrire une formule utilisant `SI()` pour afficher :
   - « ÉLEVÉ » si TTC ≥ 500 000 FCFA ;
   - « MOYEN » si TTC ≥ 200 000 FCFA ;
   - « FAIBLE » sinon.
8. Réaliser un graphique en colonnes comparant les montants TTC.
9. Créer un tableau croisé dynamique présentant le chiffre d'affaires par produit.
10. Utiliser une mise en forme conditionnelle pour colorer les montants supérieurs à 1 000 000 FCFA.

## Dossier 4 : Réseaux informatiques

Une entreprise possède le réseau `192.168.100.0/24`. Elle souhaite créer les sous-réseaux
suivants :
- Administration : 60 postes
- Comptabilité : 28 postes
- Informatique : 18 postes
- Direction : 10 postes
- Serveurs : 6 postes

**Questions**

1. Déterminer le masque optimal de chaque sous-réseau (VLSM).
2. Donner l'adresse réseau de chaque sous-réseau.
3. Donner la première et la dernière adresse utilisable.
4. Donner l'adresse de diffusion.
5. Calculer le nombre d'adresses perdues.
6. Expliquer pourquoi un switch ne remplace pas un routeur.
7. Différencier NAT, PAT et Proxy.
8. Expliquer le fonctionnement d'un VPN IPSec.
9. Décrire le rôle d'un pare-feu de nouvelle génération (NGFW).
10. Proposer une architecture réseau sécurisée comprenant une DMZ, un serveur Web, un serveur
    DNS, un serveur DHCP, un contrôleur de domaine et un pare-feu.
