# Exercice services

## Énoncé

Vous venez d'installer le service `apache2` (serveur web). Vous voulez :
1. Vérifier son état actuel.
2. Le démarrer immédiatement.
3. Faire en sorte qu'il démarre automatiquement à chaque redémarrage de la machine.

## Corrigé

```bash
systemctl status apache2
systemctl start apache2
systemctl enable apache2
```

**Point de vigilance** : si vous inversez l'ordre — `enable` seul, sans `start` — le service ne
tournera **pas** avant le prochain redémarrage. Les deux commandes répondent à deux questions
différentes : `start` = maintenant, `enable` = au prochain démarrage.
