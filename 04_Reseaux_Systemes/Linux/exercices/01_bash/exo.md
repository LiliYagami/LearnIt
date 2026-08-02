# Exercice bash

## Énoncé

Depuis votre répertoire personnel :
1. Créez un dossier `projet`, puis un fichier `notes.txt` à l'intérieur.
2. Listez le contenu du dossier avec les détails (droits, taille, date).
3. Copiez `notes.txt` en `notes_backup.txt` dans le même dossier.
4. Recherchez, dans tout `projet/`, les lignes du fichier contenant le mot `important`.
5. Comptez le nombre de lignes de `notes.txt`.

## Corrigé

```bash
mkdir projet
touch projet/notes.txt
ls -l projet

cp projet/notes.txt projet/notes_backup.txt

grep "important" projet/notes.txt

wc -l projet/notes.txt
```

**Point de vigilance** : `cp SOURCE DEST` copie **dans l'ordre indiqué** — inverser les deux
arguments écrase la source par la destination (ici vide), erreur fréquente et irréversible sans
sauvegarde.
