# Exercice — Polymorphisme

*Suite de l'exercice `02_heritage` : on exploite la hiérarchie `Agent` / `Caissier` / `Technicien`
pour calculer la prime de toute une équipe sans savoir, au moment d'écrire la boucle, de quel
type concret est chaque agent.*

## Énoncé

Écrivez une fonction `primeEquipe(vector<Agent*> equipe, int heuresup)` qui calcule et affiche la
prime de chaque agent de l'équipe pour `heuresup` heures supplémentaires, en n'utilisant que
l'interface `Agent` (pas de test explicite sur le type réel de chaque agent).

## Corrigé

```cpp
void primeEquipe(vector<Agent*> equipe, int heuresup) {
    for (Agent* a : equipe) {
        float tx1 = a->tauxMajoreTranche1(); // appel polymorphique
        float prime = (heuresup <= 4) ? heuresup * tx1 : 4 * tx1; // simplifié à la tranche 1
        cout << a->getNom() << " : prime = " << prime << endl;
    }
}
```

**Explication :** `a->tauxMajoreTranche1()` déclenche, à l'exécution, la version **réellement
implémentée par l'objet pointé** (celle de `Caissier` ou de `Technicien`), grâce au mot-clé
`virtual` posé dans `Agent` (voir `02_heritage`). C'est le principe même du polymorphisme :
le code appelant (`primeEquipe`) ignore totalement s'il manipule un caissier ou un technicien —
contrairement au corrigé officiel de `01_classes`, qui doit tester `fonction == "caissier"`
explicitement à chaque appel.

⚠️ Sans `virtual` sur `tauxMajoreTranche1()` dans `Agent`, l'appel via un pointeur `Agent*`
exécuterait toujours la version de la classe de base (ou une erreur de compilation ici, puisque
la méthode y est pure) : c'est l'erreur la plus fréquente sur ce type de question.
