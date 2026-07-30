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

## Ressources
- `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` — module 6 (POO).
- `Epreuve/PDFs/retranscription_epreuves_SIL_p13_20.pdf` — énoncé officiel du cas SNE (Dossier III).
