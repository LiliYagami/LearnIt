# Systèmes d'exploitation (RSE 2135)

## 1. Définition et rôle

Un **système d'exploitation (SE / OS)** est le logiciel qui fait l'interface entre l'utilisateur,
les programmes et le matériel. Il rend l'ordinateur utilisable et exploite le matériel
efficacement — deux objectifs principaux.

Le système informatique se découpe en 4 parties : **matériel** (puissance de calcul brute),
**système d'exploitation** (organise l'usage de cette puissance), **programmes**
(applicatifs et systèmes), **utilisateurs**. On y accède via un **shell** (interface en ligne de
commande — CLI — ou graphique — GUI), qui interprète les commandes et les transmet au
**noyau**.

Trois responsabilités principales :
1. Tâches de base : clavier, affichage, fichiers/répertoires, pilotage des périphériques.
2. Isoler les programmes/utilisateurs les uns des autres (pas d'interférence).
3. Fournir une plateforme stable pour que les logiciels s'exécutent, avec un contrôle de
   sécurité (empêcher les accès non autorisés).

## 2. Fonctions principales

| Fonction | Rôle |
|---|---|
| **Gestion de la mémoire** | Suivre quelle zone de RAM est utilisée/libre ; allouer/désallouer la mémoire aux processus qui en demandent |
| **Gestion du processeur** (ordonnancement) | Décider quel processus obtient le CPU, quand, pour combien de temps |
| **Gestion des périphériques** | Communiquer avec les périphériques via leurs pilotes ; allouer/désallouer l'accès |
| **Gestion de fichiers** | Organiser les fichiers en répertoires, suivre emplacement/statut/droits |
| **Sécurité** | Empêcher les accès non autorisés (mots de passe, permissions) |
| **Contrôle des performances** | Mesurer les délais entre une demande et la réponse du système |
| **Comptabilité des travaux** | Suivre le temps/ressources utilisés par tâche et par utilisateur |
| **Détection d'erreurs** | Produire messages d'erreur, traces, aides au débogage |

**Mémoire virtuelle** : technique qui sépare les adresses mémoire utilisées par un programme
des adresses physiques réelles — donne l'illusion d'une mémoire plus grande que la RAM
disponible (par pagination/swap vers le disque).

## 3. Types de systèmes d'exploitation

| Type | Principe | Points clés |
|---|---|---|
| **Par lots (batch)** | Travaux regroupés et exécutés sans interaction directe | Pas d'interaction utilisateur/tâche, CPU souvent inactif (E/S plus lentes) |
| **À temps partagé (multitâche)** | Le temps CPU est partagé entre plusieurs utilisateurs/tâches par quantums très courts | Objectif : minimiser le temps de réponse (vs. maximiser l'usage CPU en batch) |
| **Distribué** | Plusieurs processeurs (sites/nœuds) coopèrent, reliés par réseau | Tolérance de panne partielle (les autres sites continuent), partage de ressources |
| **Réseau** | Tourne sur un serveur, gère fichiers/utilisateurs/sécurité partagés sur un LAN | Ex. Windows Server, Linux, Novell NetWare |
| **Temps réel dur** | Contraintes de temps strictes, obligatoires | Peu/pas de mémoire virtuelle ; ex. systèmes de contrôle industriel, armement |
| **Temps réel souple** | Contraintes de temps prioritaires mais non bloquantes | Ex. multimédia, réalité virtuelle |

## 4. Services rendus par le système d'exploitation

- **Exécution de programme** : charger un programme en mémoire, l'exécuter, gérer sa
  synchronisation avec d'autres processus.
- **Opérations d'E/S** : lecture/écriture sur fichiers ou périphériques, via les pilotes.
- **Manipulation du système de fichiers** : créer/lire/écrire/supprimer fichiers et
  répertoires, gérer les droits d'accès.
- **Communication** : entre processus, sur une même machine (mémoire partagée) ou entre
  machines (réseau, transmission de messages).
- **Détection et gestion des erreurs** : surveillance continue, réaction appropriée.
- **Allocation des ressources** : répartir CPU/mémoire/fichiers entre utilisateurs et tâches.
- **Protection** : contrôler l'accès aux ressources, isoler les processus les uns des autres,
  authentifier les utilisateurs.

## 5. Notions pratiques (Windows)

- **Démarrage multiple (dual/multi-boot)** : quand plusieurs systèmes sont disponibles au
  démarrage (disque interne, DVD, clé USB bootable, réseau), c'est l'**ordre de démarrage
  configuré dans le BIOS** qui détermine lequel se lance — pas la présence du système la plus
  "avancée" ou la plus récente.
- **Association de fichiers** : le système reconnaît quel programme ouvrir un fichier grâce à
  son **extension** (`.docx` → Ms Word, `.xlsx` → Ms Excel), retrouvée dans une table
  d'association tenue par le système (modifiable manuellement : "Ouvrir avec...").
- **Bureau Windows** : c'est un **dossier** comme un autre (pas une simple image), qui peut
  contenir aussi bien des raccourcis que des fichiers et des dossiers réels.
- **Compte administrateur** : un utilisateur qui dispose de tous les privilèges système —
  Windows peut avoir plusieurs comptes de ce type, et plusieurs sessions utilisateurs en
  parallèle, chacune avec son propre bureau et son propre dossier "Mes Documents".
- **Mise en veille prolongée (hibernation)** : sauvegarde une image du contenu de la RAM sur le
  disque dur avant extinction, pour restaurer l'état exact au redémarrage.

## Ressources
- `CoursEcole/OPERATING SYSTEM/COURS PDF/Operating system2.en.fr.pdf` — support de cours complet
  (fonctions, types, services) : source principale des sections 1 à 4.
- `Epreuve/G23/REVISIONS_ATO_SIL3_2023.pdf` — Partie 2 (SE) : source de la section 5.
