# Programmation Orientée Objet (POO 2135 — C++/Java)

> Dossier III de l'épreuve de Spécialité SIL : traduction d'un algorithme métier (calcul de
> rémunération) en langage orienté objet, sur le même cas d'entreprise que les dossiers UML et
> SQL.

## 1. Encapsulation

- **Attributs privés** (`private`) : données internes à l'objet, non accessibles directement de
  l'extérieur.
- **Méthodes publiques** (`public`) : seul point d'accès autorisé pour lire ou modifier l'état de
  l'objet — constructeurs, accesseurs, méthodes métier.

## 2. Étude de cas résolue — calcul des heures supplémentaires

*Règle métier (cas SNE) : chaque semaine, la prime d'heures supplémentaires dépend de la
**fonction** de l'agent (caissier / technicien) et de sa **catégorie** (junior / senior) :*

| Fonction | Catégorie | Taux majoré (≤ 4h) | Taux majoré (> 4h, au-delà des 4 premières) |
|---|---|---|---|
| Caissier | — | +10 % | Senior : +10 % / Junior : +8 % |
| Technicien | Junior | +5 % | +5 % |
| Technicien | Senior | +8 % | +10 % |

### Classes du corrigé officiel

```cpp
class Agent {
private:
    int matricule;
    string nom, prenom, fonction, categorie;
    int salaireDeBase;
public:
    void enregistrerAgent(); // ajout d'un agent
};

class Salaire {
private:
    char etat;      // 'd' disponible, 'p' payé
    int mois, annee;
    int heuresup;   // durée des heures supplémentaires
    float salairenet;
public:
    Salaire(int m = 1, int a = 2026, int h = 0)
        : mois(m), annee(a), heuresup(h), etat('d'), salairenet(0) {}

    void changerEtat() { etat = 'p'; }

    float calculerSalaireNet(int sb, string fonction, string categorie) {
        const float txreg = 2000.0;
        float tx_sup1 = 0.0, tx_sup2 = 0.0, prime = 0.0;

        // Taux majoré pour la tranche 1 (<= 4h)
        if (fonction == "caissier") tx_sup1 = txreg * 1.10;
        else tx_sup1 = (categorie == "junior") ? txreg * 1.05 : txreg * 1.08;

        if (heuresup <= 4) {
            prime = heuresup * tx_sup1;
        } else {
            if (fonction == "caissier")
                tx_sup2 = (categorie == "senior") ? txreg * 1.10 : txreg * 1.08;
            else
                tx_sup2 = (categorie == "senior") ? txreg * 1.10 : txreg * 1.05;

            prime = 4 * tx_sup1 + (heuresup - 4) * tx_sup2;
        }
        salairenet = sb + prime;
        return salairenet;
    }
};
```

Ce corrigé officiel reste **procédural à l'intérieur d'une classe** (un `if/else` sur `fonction`
et `categorie`) : c'est suffisant pour l'épreuve, mais ce n'est pas encore de l'héritage ni du
polymorphisme. Les exercices `exercices/02_heritage` et `exercices/03_polymorphisme` proposent le
refactoring orienté objet complet de ce même cas.

## 3. Passage de paramètres

- **Par valeur** : la fonction reçoit une **copie** — la modifier à l'intérieur ne change rien à
  l'original. Disponible en Java et en C++.
- **Par référence** (C++ uniquement, `Type& nom`) : la fonction reçoit un **alias** de la
  variable d'origine — la modifier à l'intérieur modifie directement l'original, sans copie.
- **Par adresse/pointeur** (C++ uniquement, `Type* nom`) : la fonction reçoit l'**adresse
  mémoire** de la variable — il faut déréférencer (`*ptr`) pour lire/écrire la valeur pointée.

> ⚠️ **Piège classique** : en **Java**, il n'existe **que le passage par valeur** — y compris
> pour les objets, où c'est la **valeur de la référence** (l'adresse de l'objet) qui est copiée,
> pas l'objet lui-même. Cela donne l'illusion d'un passage par référence (modifier l'objet à
> l'intérieur de la méthode affecte bien l'original), mais réassigner le paramètre à un nouvel
> objet, à l'intérieur de la méthode, n'affecte pas la variable appelante. Le C++, lui, propose
> explicitement les trois modes (`valeur`, `Type&` référence, `Type*` pointeur).

## 4. Exceptions (Java)

```java
try {
    // code pouvant lever une exception
} catch (TypeException e) {
    // traitement de l'exception
} finally {
    // exécuté dans tous les cas (erreur ou non) — libération de ressources typiquement
}
```

- `catch` **ne peut pas s'utiliser sans `try`** (l'inverse est vrai aussi : un `try` doit être
  suivi d'au moins un `catch` ou d'un `finally`).
- `throws` (dans la signature d'une méthode) déclare qu'une méthode **peut** lever une exception,
  laissant l'appelant la gérer — à ne pas confondre avec `throw`, qui **lève effectivement**
  l'exception à l'intérieur du code.

## 5. Classes abstraites vs interfaces

- Une **classe abstraite** peut avoir des attributs, un **constructeur**, des méthodes concrètes
  ET des méthodes abstraites (sans corps, à implémenter par les sous-classes — voir
  `02_heritage`, où `tauxMajoreTranche1()` est `virtual ... = 0` en C++).
- Une classe abstraite **ne peut pas être instanciée directement** (`new Agent(...)` est
  interdit si `Agent` est abstraite) — seules ses sous-classes concrètes le peuvent.
- Une **interface** ne définit (historiquement) que des signatures de méthodes, sans état ni
  constructeur — une classe abstraite est donc un concept **plus riche** qu'une interface, pas
  interchangeable avec elle.

## 6. Repères Java

- Point d'entrée d'un programme : `public static void main(String[] args)` — signature fixe,
  à ne pas confondre avec des variantes proches (`int main`, ordre des mots-clés).
- Le code source Java (`.java`) est compilé en **bytecode** (fichier `.class`), exécuté ensuite
  par la machine virtuelle (JVM) — c'est ce qui rend un programme Java portable d'une machine à
  l'autre sans recompilation.
- Bibliothèques standard courantes : `java.util` (collections, structures de données),
  `java.awt`/`javax.swing` (interfaces graphiques) — à ne pas confondre avec `iostream`, qui est
  une bibliothèque **C++**, pas Java.

## Ressources
- `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` — module 6 (POO).
- `Epreuve/PDFs/retranscription_epreuves_SIL_p13_20.pdf` — énoncé officiel du cas SNE (Dossier III).
- `Epreuve/G19/Epreuve_SIL_Specialite_2022.pdf` — Dossier 3 (QCM Java/C++ : passage de
  paramètres, exceptions, classes abstraites, bytecode) : source des sections 3 à 6.
