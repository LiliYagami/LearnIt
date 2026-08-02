# Exercice — QCM notions Java/C++

*Sujet type QCM (épreuve de Spécialité SIL).*

## Énoncé

1. En Java, quel(s) mode(s) de passage de paramètre existe(nt) ?
2. En C++, quel(s) mode(s) de passage de paramètre existe(nt) ?
3. La clause `catch` peut-elle s'utiliser sans une autre clause ? Laquelle est indispensable ?
4. Quel est l'intrus parmi : `swing`, `awt`, `util`, `iostream` ?
5. Le bytecode Java est un fichier dont l'extension est laquelle parmi : `.byte`, `.class`,
   `.code`, `.cpp` ?
6. Quel est l'intrus parmi ces affirmations sur les classes abstraites ?
   a. Une classe abstraite comporte un constructeur.
   b. Une classe abstraite peut être instanciée.
   c. Une classe abstraite peut hériter d'une classe quelconque.
   d. Une classe abstraite est une interface.

## Corrigé

1. **Passage par valeur uniquement** — y compris pour les objets, où c'est la référence
   (l'adresse) qui est copiée par valeur (voir `cours.md` section 3, piège classique).
2. **Passage par valeur, par adresse (pointeur) et par référence** — les trois modes existent en
   C++, contrairement à Java.
3. **Non** — `catch` ne peut s'utiliser sans `try` (le bloc qu'il surveille).
4. **`iostream`** — c'est une bibliothèque **C++** (flux d'entrée/sortie), les trois autres
   (`swing`, `awt`, `util`) sont des paquets **Java** standard.
5. **`.class`** — le compilateur Java (`javac`) produit un fichier `.class` par classe compilée,
   exécuté ensuite par la JVM.
6. **b. Une classe abstraite peut être instanciée** — c'est l'affirmation fausse (l'intrus) :
   une classe abstraite ne peut **jamais** être instanciée directement, c'est justement ce qui la
   distingue d'une classe concrète.

**Point de vigilance** : la question 6 demande l'**intrus** (l'affirmation fausse), pas
l'affirmation correcte — piège de lecture fréquent sous pression d'examen. Relire systématiquement
l'énoncé d'un QCM pour vérifier s'il demande la réponse vraie ou la réponse fausse.
