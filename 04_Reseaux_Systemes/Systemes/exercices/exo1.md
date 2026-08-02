# Exercice 1 Systemes

*Sujet type QCM/vrai-faux (révisions de spécialité SIL).*

## Énoncé

**1.** Un PC comprend : un disque dur avec Windows 7, un lecteur DVD avec un DVD bootable
contenant Windows 10, une clé USB bootable contenant OpenSuse, et il est configuré pour démarrer
via le réseau (contenant Ubuntu). Avec quel système ce PC va-t-il démarrer ?

**2.** Reliez chaque système à sa description :

| Système | Description |
|---|---|
| a. Linux | 1. est un SE mono-tâche |
| b. DOS | 2. est la partie logicielle nécessaire pour faire fonctionner un PC |
| c. Windows 7 | 3. est un SE qui gère les CPU multi-cœurs |
| d. Le SE (en général) | 4. est un SE open source |

**3.** Vrai ou Faux ?
   a. Ms DOS est un SE multitâches.
   b. La mise en veille prolongée sauvegarde une image du contenu de la RAM dans le disque dur.
   c. La réinstallation du système Windows supprime vos données sauvegardées.
   d. Dans Windows, chaque utilisateur a son propre bureau.

## Corrigé

**1.** Le PC démarre avec le système désigné **en premier dans l'ordre de démarrage configuré
au BIOS** — l'énoncé seul (sans préciser cet ordre) ne permet pas de désigner un système en
particulier : ni la présence d'un disque interne, ni celle d'un support "plus récent" (DVD/USB)
ne l'emporte automatiquement. C'est le point à retenir : le démarrage dépend d'une
**configuration explicite**, jamais d'une priorité implicite entre supports.

**2.**
- a → 4 (Linux est open source)
- b → 1 (DOS est mono-tâche)
- c → 3 (Windows 7 gère les CPU multi-cœurs)
- d → 2 (le SE, en général, est la partie logicielle nécessaire au fonctionnement d'un PC)

**3.**
- a. **Faux** — MS-DOS est mono-tâche (une seule application à la fois).
- b. **Vrai** — c'est le principe de l'hibernation : image de la RAM écrite sur disque.
- c. **Vrai en général** — une réinstallation complète ("propre") efface le disque système ; seule
  une **mise à niveau** (upgrade) préserve les fichiers existants.
- d. **Vrai** — chaque session utilisateur Windows a son propre bureau et son propre dossier
  "Mes Documents", même sur une machine partagée entre plusieurs comptes.

**Point de vigilance** : ne pas confondre **réinstallation** (efface tout, système "propre") et
**mise à niveau/réparation** (préserve les fichiers utilisateur) — question récurrente aux
épreuves de spécialité.
