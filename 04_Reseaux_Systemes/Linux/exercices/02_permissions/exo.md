# Exercice permissions

## Énoncé

Un script `deploy.sh` doit :
- être lisible, modifiable et exécutable par son propriétaire,
- être seulement lisible et exécutable par le groupe,
- n'être accessible en aucune façon aux autres utilisateurs.

Donnez la commande `chmod` en notation octale, puis vérifiez le résultat.

## Corrigé

```bash
chmod 750 deploy.sh
ls -l deploy.sh
# -rwxr-x--- 1 utilisateur groupe ... deploy.sh
```

**Décomposition** :
- Propriétaire : `rwx` = 4+2+1 = **7**
- Groupe : `r-x` = 4+0+1 = **5**
- Autres : `---` = 0+0+0 = **0**

**Point de vigilance** : un chiffre octal se lit **par catégorie** (u/g/o), pas comme un nombre
global — `750` n'est pas "sept cent cinquante" mais trois droits indépendants côte à côte. Une
erreur fréquente est d'oublier le bit `x` (exécution) sur un script, qui échouera alors avec
`Permission denied` même en lecture/écriture (`644` par exemple).
