# Cours Linux

## 1. Kernel, Shell et système de fichiers

Un système Linux repose sur trois briques :

- **Noyau (kernel)** : le cœur du système. Il gère les ressources (mémoire, CPU, périphériques,
  fichiers) et décide qui les utilise, pendant combien de temps. Il fait l'intermédiaire entre le
  matériel et les programmes.
- **Shell** : l'interface entre l'utilisateur et le noyau — interpréteur de commandes, avec sa
  propre capacité de script. Plusieurs shells existent : `sh` (Bourne, historique), `csh`, `ksh`,
  `bash` (Bourne Again SHell, le plus courant sur Linux — complétion par tabulation, historique
  des commandes).
- **Système de fichiers** : sous Linux, **tout est fichier**, y compris les périphériques
  matériels. Organisé en hiérarchie, avec `/` (racine) au sommet.

## 2. Arborescence du système de fichiers

| Répertoire | Contenu |
|---|---|
| `/` | racine de l'arborescence |
| `/bin`, `/sbin` | binaires nécessaires au fonctionnement du système |
| `/boot` | fichiers de démarrage (boot) |
| `/dev` | fichiers représentant les périphériques |
| `/etc` | fichiers de configuration (ex. mots de passe) — à ne modifier qu'en connaissance de cause |
| `/home` | répertoire personnel de chaque utilisateur (équivalent "Mes Documents") |
| `/lib` | bibliothèques partagées nécessaires aux programmes système |
| `/lost+found` | fichiers endommagés / non reliés à un répertoire (suite à un arrêt incorrect) |
| `/mnt` | point de montage pour des périphériques ou systèmes de fichiers externes |
| `/opt` | logiciels optionnels installés manuellement |
| `/proc` | fichiers virtuels représentant l'état du noyau et des processus |
| `/root` | répertoire personnel de l'utilisateur `root` (super-utilisateur) |
| `/tmp` | données temporaires |
| `/usr` | programmes et données des utilisateurs |
| `/var` | données variables que le système modifie pendant son fonctionnement (logs, etc.) |

## 3. Fichiers et processus

Sous Linux, tout est soit un **fichier** (données créées par un utilisateur ou un programme), soit
un **processus** (programme en cours d'exécution, identifié par un **PID** unique).

## 4. Commandes de base

**Navigation et gestion de fichiers**

| Commande | Rôle |
|---|---|
| `pwd` | affiche le répertoire courant |
| `cd DOSSIER` / `cd ..` / `cd -` | se déplacer / remonter d'un niveau / revenir au répertoire précédent |
| `ls`, `ls -l`, `ls -a`, `ls -al` | lister le contenu ; `-l` détaillé, `-a` fichiers cachés inclus, `-al` les deux |
| `mkdir DOSSIER` | créer un dossier |
| `rmdir DOSSIER` | supprimer un dossier vide |
| `touch FICHIER` | créer un fichier vide |
| `cat FICHIER` | afficher le contenu d'un fichier |
| `cp SOURCE DEST` | copier |
| `mv SOURCE DEST` | déplacer ou renommer |
| `rm FICHIER` / `rm -rf DOSSIER` | supprimer (récursif + forcé pour un dossier) |
| `find CHEMIN -name MOTIF` | rechercher des fichiers |
| `history` | historique des commandes tapées |

**Motifs (wildcards)** : `*` remplace n'importe quelle suite de caractères — `ls *.txt` liste tous
les fichiers `.txt`, `rm *.obj` supprime tous les fichiers `.obj`.

**Traitement de texte**

| Commande | Rôle |
|---|---|
| `echo TEXTE` | afficher du texte (ex. `echo $HOME` affiche une variable) |
| `grep MOTIF FICHIER` | chercher les lignes correspondant à un motif |
| `wc FICHIER` | compter lignes / mots / caractères |
| `sort FICHIER` | trier les lignes |

**Alias et variables d'environnement**

- `alias nom=commande` crée un raccourci (ex. `alias ll='ls -l | more'`), stocké dans `~/.bashrc`.
- Variables courantes : `$HOME` (répertoire personnel), `$PWD` (répertoire courant), `$PATH`
  (dossiers où chercher les exécutables), `$USER`, `$SHELL`.
- `echo $VARNAME` ou `printenv VARNAME` affiche une variable ; `source ~/.bashrc` recharge un
  fichier d'initialisation sans se reconnecter.

## 5. Permissions

Chaque fichier a 3 catégories de droits (**r**ead, **w**rite, e**x**ecute) pour 3 catégories
d'utilisateurs : **u**ser (propriétaire), **g**roup (groupe), **o**ther (tout le monde).

`ls -l` affiche ces droits sous forme de 10 caractères, ex. `drwxrw-r--` :
- 1er caractère : type (`d` = dossier, `-` = fichier).
- 3 blocs de 3 : droits `u`/`g`/`o` — ici, propriétaire a tout (`rwx`), groupe a lecture+écriture
  (`rw-`), les autres ont seulement la lecture (`r--`).

**Notation octale** : `r=4`, `w=2`, `x=1` ; on additionne par catégorie. `rwxrw-r--` devient donc
`764` (7 = 4+2+1, 6 = 4+2, 4 = 4).

```bash
chmod 744 script.sh      # propriétaire : rwx, groupe : r, autres : r
chown utilisateur:groupe fichier.txt   # change le propriétaire et le groupe
```

## 6. Administration et processus

| Commande | Rôle |
|---|---|
| `su UTILISATEUR` | changer d'utilisateur (`su` seul → devient root) |
| `passwd` | changer le mot de passe |
| `who` | qui est connecté |
| `ps` | photo des processus en cours (`ps -el` détaillé) |
| `kill -9 PID` | terminer un processus par son PID |
| `tar -cvf archive.tar dossier/` / `tar -xvf archive.tar` | archiver / extraire |
| `zip archive.zip fichier` / `unzip archive.zip` | compresser / décompresser |
| `ssh user@hote` | connexion distante sécurisée |
| `scp fichier user@hote:chemin` | copie de fichier sécurisée entre machines |
| `mount` / `umount` | monter / démonter un système de fichiers |
| `du`, `df` | espace disque utilisé (par fichier/dossier) / espace disque du système |

## 7. Services (systemd)

Sur les distributions modernes (dont Kali), les services (serveur web, base de données, SSH…)
sont gérés par **systemd**, via la commande `systemctl` :

| Commande | Rôle |
|---|---|
| `systemctl status SERVICE` | état actuel du service (actif, arrêté, en échec…) |
| `systemctl start SERVICE` | démarrer immédiatement |
| `systemctl stop SERVICE` | arrêter immédiatement |
| `systemctl restart SERVICE` | arrêter puis redémarrer |
| `systemctl enable SERVICE` | démarrage automatique au boot |
| `systemctl disable SERVICE` | ne plus démarrer automatiquement au boot |

> ⚠️ `enable`/`disable` ne change pas l'état **actuel** du service — seulement s'il démarre au
> prochain redémarrage de la machine. `enable` seul ne démarre pas un service arrêté ; il faut
> aussi `start` pour un effet immédiat.

## 8. Aide

- `man COMMANDE` — manuel complet d'une commande.
- `COMMANDE --help` — options disponibles, en résumé.

## Ressources
- `CoursEcole/LINUX KALI/Introduction_to_Linux_Operating_Sysytem_final.pdf` — support de cours
  complet, source principale de cette fiche.
- `CoursEcole/LINUX KALI/note linux.txt` — notes personnelles, recoupent l'arborescence et les
  permissions ci-dessus.
