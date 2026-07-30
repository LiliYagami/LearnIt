# Exercice — Héritage

*Exercice d'approfondissement (au-delà du corrigé officiel) : le corrigé de `01_classes` gère
`fonction` et `categorie` avec des `if/else` à l'intérieur d'une seule méthode. Ici, on modélise
la même règle métier avec de l'héritage, plus proche de l'esprit orienté objet.*

## Énoncé

Remplacez le champ `fonction` (chaîne `"caissier"` / `"technicien"`) par une hiérarchie de
classes :
- `Agent` (classe de base) : `matricule`, `nom`, `prenom`, `categorie`, `salaireDeBase`.
- `Caissier` (hérite de `Agent`).
- `Technicien` (hérite de `Agent`).

Chaque sous-classe doit exposer une méthode `tauxMajoreTranche1()` qui renvoie le taux applicable
pour les heures supplémentaires ≤ 4h, selon les règles vues en `cours.md`.

## Corrigé

```cpp
class Agent {
protected:
    int matricule;
    string nom, prenom, categorie; // "junior" ou "senior"
    int salaireDeBase;
    const float txreg = 2000.0;
public:
    Agent(int m, string n, string p, string c, int sb)
        : matricule(m), nom(n), prenom(p), categorie(c), salaireDeBase(sb) {}

    virtual float tauxMajoreTranche1() const = 0; // méthode abstraite, cf 03_polymorphisme
};

class Caissier : public Agent {
public:
    Caissier(int m, string n, string p, string c, int sb) : Agent(m, n, p, c, sb) {}

    float tauxMajoreTranche1() const override {
        return txreg * 1.10; // 10% pour tous les caissiers, quelle que soit la catégorie
    }
};

class Technicien : public Agent {
public:
    Technicien(int m, string n, string p, string c, int sb) : Agent(m, n, p, c, sb) {}

    float tauxMajoreTranche1() const override {
        return (categorie == "junior") ? txreg * 1.05 : txreg * 1.08;
    }
};
```

**Explication :** `Agent` factorise les attributs communs (matricule, nom, catégorie…) ; chaque
sous-classe n'implémente que **sa propre règle de calcul**, ce qui évite le `if (fonction ==
"caissier") ... else ...` du corrigé officiel — la responsabilité du calcul est répartie entre
les classes plutôt que centralisée dans un seul `if/else`.
