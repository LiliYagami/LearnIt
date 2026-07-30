# Corrigé — Diagramme de classes et cas d'utilisation (cas SNE)

## 1. Diagramme de classes

**Spécialisations {complète, disjointe} :**
- `Captage` → `Pompage` | `Forage`
- `Reservoir` → `Enterre` | `Chateau`

**Attributs par classe :**
- `Captage` : code, nom, débit maximal
  - `Pompage` : nature de la réserve (rivière / lac / fleuve)
  - `Forage` : profondeur, diamètre
- `Reservoir` : code, capacité maximale
  - `Enterre` : équipé de **0..1** `Groupe` (groupe de surpression : code, marque, débit max)
  - `Chateau` : alimenté par **\*** `Pompe` (hauteur min/max, temps de remplissage, débit max)
- `Technicien` : matricule, nom, prénom, téléphone mobile

**Classes d'association :**
- `Secourir(Reservoir *, Captage *)` — attribut `Remarque`, portée par `Technicien (1)`.
- `Observer(Captage 1..*, Mois 1..*)` — attribut `DebitMoyen`.

## 2. Diagramme des cas d'utilisation

**Acteurs** : Opérateur de saisie, Contrôleur, Comptable, Caissier, Client.

**Cas d'utilisation et relations :**
1. `Saisir` (Opérateur de saisie) — enregistrement des relevés.
2. `Vérifier` (Contrôleur) — contrôle de conformité des bordereaux.
3. `Valider` (Contrôleur) — validation finale ; **«Extend»** vers `Vérifier` (ne s'exécute que si
   la vérification a détecté une conformité).
4. `Éditer` (Comptable) — émission mensuelle des factures.
5. `Recouvrer` (Caissier, Client) — encaissement et délivrance de quittance.

## Points de vigilance pour le correcteur
- La contrainte **{complète, disjointe}** doit être écrite explicitement sur les deux
  spécialisations (`Captage`, `Reservoir`) : c'est un point de barème fréquent.
- Une classe d'association (`Secourir`, `Observer`) ne doit pas être confondue avec une simple
  association : elle porte ses propres attributs (`Remarque`, `DebitMoyen`).
- `Valider` en **«Extend»** de `Vérifier` (et non l'inverse) : la validation est une extension
  conditionnelle du contrôle, pas l'inverse.
