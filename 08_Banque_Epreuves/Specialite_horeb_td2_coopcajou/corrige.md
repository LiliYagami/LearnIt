# Corrigé — Spécialité HOREB, TD 2 (12 juillet 2026) — « COOPCAJOU »

## Dossier 1 : Distribution de noix

### 1. Dictionnaire des données (épuré)

*Format Code | Désignation | Type (A/N/AN/D/B) | Longueur | Nature | Règle, cf.
`01_Fondamentaux/MERISE/cours.md` §9. Aucune donnée calculée ou concaténée identifiée dans le
texte source — le dictionnaire est donc déjà épuré des synonymes explicites.*

| Code | Désignation | Type | Long. | Nature |
|---|---|---|---|---|
| CodeProd | Code producteur | AN | 6 | élémentaire |
| NomSociete | Nom de la société du producteur | AN | 30 | élémentaire |
| AdresseSociete | Adresse de la société du producteur | AN | 50 | élémentaire |
| NomRespProd | Nom du responsable de production | AN | 30 | élémentaire |
| PrenomRespProd | Prénom du responsable de production | AN | 30 | élémentaire |
| EstAdherent | Producteur adhérent ou non | B | 1 | élémentaire |
| DateAdhesion | Date d'adhésion (adhérents uniquement) | D | 8 | élémentaire |
| CodeCertif | Code d'un type de certification | AN | 4 | élémentaire |
| LibCertif | Libellé de la certification (ISO, COP 21, AGROECOLO…) | AN | 30 | élémentaire |
| DateObtention | Date d'obtention d'une certification | D | 8 | élémentaire |
| CodeVerger | Code du verger | AN | 6 | élémentaire |
| VarieteNoix | Variété de la noix (Apache, Wichita, Sioux…) | AN | 20 | élémentaire |
| Superficie | Superficie plantée du verger | N | 6,2 | élémentaire |
| NbArbresHa | Nombre d'arbres à l'hectare | N | 5 | élémentaire |
| CodeCommune | Code de la commune (référencée par la réglementation AOC) | AN | 4 | élémentaire |
| NomCommune | Nom de la commune | AN | 30 | élémentaire |
| CodeLivraison | Code de la livraison | AN | 8 | élémentaire |
| DateLivraison | Date de la livraison | D | 8 | élémentaire |
| TypeProduit | Type de produit livré (frais / sec) | AN | 4 | élémentaire |
| QteLivree | Quantité livrée (kg) | N | 8,2 | élémentaire |
| NumLot | Numéro du lot de production | N | 3 | élémentaire |
| QteLot | Quantité du lot (kg) | N | 8,2 | élémentaire |
| CodeCalibre | Code du calibre (annexe 1A, 1 à 6) | N | 1 | élémentaire |
| LibCalibre | Libellé du calibre en mm | AN | 10 | élémentaire |
| CodeClient | Code client | AN | 6 | élémentaire |
| NomClient | Nom du client | AN | 30 | élémentaire |
| AdresseClient | Adresse du client | AN | 50 | élémentaire |
| NomRespAchats | Nom du responsable des achats du client | AN | 30 | élémentaire |
| PrenomRespAchats | Prénom du responsable des achats du client | AN | 30 | élémentaire |
| NumCommande | Numéro de la commande | N | 6 | élémentaire |
| DateCommande | Date de la commande | D | 8 | élémentaire |
| CodeConditionnement | Code du type de conditionnement | AN | 4 | élémentaire |
| LibConditionnement | Libellé du conditionnement (sachet 250 g, filet 10 kg…) | AN | 20 | élémentaire |
| QteCommandee | Quantité commandée pour un conditionnement donné | N | 6 | élémentaire |

**Règles de gestion identifiées** :
- RG1 : un producteur adhérent possède une date d'adhésion ; un producteur non adhérent n'en a pas.
- RG2 : seuls les producteurs adhérents peuvent posséder des certifications.
- RG3 : une production a droit à l'appellation d'origine contrôlée si son verger est situé dans
  une commune référencée du département **et** si sa variété fait partie des variétés autorisées
  (Apache, Wichita, Sioux…).
- RG4 : un lot de production regroupe les noix d'une même livraison partageant un même calibre.
- RG5 : une commande porte sur un seul lot de production, mais peut combiner plusieurs types de
  conditionnement, chacun avec sa propre quantité commandée.

### 2. Diagramme de classes

| Classe | Attributs | Associations |
|---|---|---|
| `Producteur` | CodeProd, NomSociete, AdresseSociete, NomRespProd, PrenomRespProd, EstAdherent, DateAdhesion (0..1) | 1 Producteur → 1..* `Verger` |
| `Certification` *(classe-association)* | DateObtention | relie `Producteur` (0..* — adhérents seulement) et `TypeCertification` (0..*) |
| `TypeCertification` | CodeCertif, LibCertif | 1 TypeCertification → 0..* `Certification` |
| `Commune` | CodeCommune, NomCommune | 1 Commune → 0..* `Verger` |
| `Verger` | CodeVerger, VarieteNoix, Superficie, NbArbresHa, #Producteur, #Commune | 1 Verger → 1..* `Livraison` |
| `Livraison` | CodeLivraison, DateLivraison, TypeProduit, QteLivree, #Verger | 1 Livraison → 1..* `LotProduction` |
| `Calibre` | CodeCalibre, LibCalibre | 1 Calibre → 0..* `LotProduction` |
| `LotProduction` | NumLot, QteLot, #Livraison, #Calibre | 1 LotProduction → 0..* `Commande` |
| `Client` | CodeClient, NomClient, AdresseClient, NomRespAchats, PrenomRespAchats | 1 Client → 0..* `Commande` |
| `Commande` | NumCommande, DateCommande, #Client, #LotProduction | 1 Commande → 1..* `TypeConditionnement` (via `LigneCommande`) |
| `TypeConditionnement` | CodeConditionnement, LibConditionnement | 1..* `Commande` (via `LigneCommande`) |
| `LigneCommande` *(classe-association)* | QteCommandee | relie `Commande` et `TypeConditionnement` |

**Points de modélisation clés :**
- `Certification` est une **classe-association** (pas une simple association N:N) car elle porte
  l'attribut `DateObtention`, propre au couple (Producteur, TypeCertification).
- `LigneCommande` est également une **classe-association** entre `Commande` et
  `TypeConditionnement`, portant `QteCommandee` — c'est ce qui permet à une même commande de
  comporter « 800 sachets de 1 kg et 300 filets de 10 kg » (deux lignes distinctes pour une même
  commande).
- `Commande` référence un **seul** `LotProduction` (contrainte explicite de l'énoncé : « une
  commande client... porte sur un seul lot de production »), alors qu'elle peut avoir plusieurs
  lignes de conditionnement.

## Dossier 2 : Bases de Données

**1. Création des tables `VariétéArbre` et `Vente`**

```sql
CREATE TABLE VarieteArbre (
    CodVar      INT PRIMARY KEY,
    nomVar      VARCHAR(50) NOT NULL,
    Codtype     INT NOT NULL,
    Codeespece  INT NOT NULL,
    FOREIGN KEY (Codtype) REFERENCES TypeUsageArbre(Codtype),
    FOREIGN KEY (Codeespece) REFERENCES EspeceArbre(Codeespece)
);

CREATE TABLE Vente (
    CodVar  INT NOT NULL,
    Codhaut INT NOT NULL,
    age     INT NOT NULL,
    prix    DECIMAL(10,2) NOT NULL CHECK (prix >= 1000),
    PRIMARY KEY (CodVar, Codhaut),
    FOREIGN KEY (CodVar) REFERENCES VarieteArbre(CodVar),
    FOREIGN KEY (Codhaut) REFERENCES HauteurArbre(Codhaut)
);
```

**2. Enregistrer le type d'usage « fruitier », code T1**

```sql
INSERT INTO TypeUsageArbre (Codtype, libelle) VALUES ('T1', 'fruitier');
```

**3. Augmenter de 3 % le prix des arbres ≥ 3 ans de la variété « Apache »**

```sql
UPDATE Vente
SET prix = prix * 1.03
WHERE age >= 3
  AND CodVar IN (SELECT CodVar FROM VarieteArbre WHERE nomVar = 'Apache');
```

**4. Nombre d'espèces ayant plus de trois variétés**

```sql
SELECT COUNT(*) AS NbEspeces
FROM (
    SELECT Codeespece
    FROM VarieteArbre
    GROUP BY Codeespece
    HAVING COUNT(*) > 3
) AS EspecesPlusDe3Varietes;
```

**5. Variétés d'arbres sans aucun prix de vente**

```sql
SELECT V.nomVar
FROM VarieteArbre V
WHERE NOT EXISTS (
    SELECT 1 FROM Vente Ve WHERE Ve.CodVar = V.CodVar
);
```

**6. Nombre de variétés d'arbres proposées par type d'usage**

```sql
SELECT T.libelle, COUNT(V.CodVar) AS NbVarietes
FROM TypeUsageArbre T
LEFT JOIN VarieteArbre V ON V.Codtype = T.Codtype
GROUP BY T.Codtype, T.libelle;
```

*Le `LEFT JOIN` (plutôt qu'un `JOIN` simple) garantit qu'un type d'usage sans aucune variété
associée apparaît quand même dans le résultat, avec `NbVarietes = 0`.*

## Dossier 3 : Programmation Orientée Objet — classe `VENTE`

D'après le diagramme de l'annexe 3, une `Vente` relie une `Variete`, un `Age` et une
`HauteurArbre`, et porte son propre attribut `prix`.

```java
public class Vente {
    private double prix;
    private Variete variete;
    private Age age;
    private HauteurArbre hauteur;

    // 2. Constructeur
    public Vente(double prix, Variete variete, Age age, HauteurArbre hauteur) {
        this.prix = prix;
        this.variete = variete;
        this.age = age;
        this.hauteur = hauteur;
    }

    public double getPrix() { return prix; }
    public Age getAge() { return age; }
    public Variete getVariete() { return variete; }

    // 3. Convient() : vrai si cette offre de vente correspond à une variété et
    // un âge recherchés (ex. pour retrouver l'offre correspondant à une commande d'un adhérent).
    public boolean convient(Variete varieteRecherchee, int ageRecherche) {
        return this.variete.getCode().equals(varieteRecherchee.getCode())
            && this.age.getAge() == ageRecherche;
    }

    // 4. GetInfos() : résumé lisible de l'offre de vente.
    public String getInfos() {
        return variete.getNom() + " - " + age.getAge() + " an(s) - "
             + hauteur.getHautMin() + " à " + hauteur.getHautMax() + " cm - "
             + prix + " FCFA";
    }
}
```

*Équivalent C++ : mêmes membres (`double prix ; Variete* variete ; Age* age ; HauteurArbre*
hauteur ;`), constructeur en liste d'initialisation, `bool convient(...)` et
`std::string getInfos() const`, structurellement identiques à la version Java ci-dessus.*

## Dossier 4 : Sécurisation du réseau local

**1. Configuration IP proposée pour un poste du réseau local du CE**

| Paramètre | Valeur proposée |
|---|---|
| Adresse IP | `192.168.200.10` |
| Masque | `255.255.255.0` |
| Passerelle | `192.168.200.254` |

*La passerelle est l'interface locale de R1 (`192.168.200.254`), seul point de sortie du réseau
local du CE vers le reste de l'infrastructure.*

**2. Passerelle de la route par défaut de R1**

R1 doit envoyer tout trafic non local vers **R2**, seul chemin vers Internet. R1 atteint R2 via
le segment DMZ (`192.168.86.0/24`), sur lequel R2 possède l'interface `192.168.86.254`.

→ Route par défaut de R1 : `0.0.0.0/0` via **`192.168.86.254`** (interface DMZ de R2).

**3. Table de routage de R2**

| Réseau destination | Masque | Passerelle | Interface |
|---|---|---|---|
| 192.168.86.0 | 255.255.255.0 | Connecté directement | Interface DMZ (`192.168.86.254`) |
| 192.168.200.0 | 255.255.255.0 | 192.168.86.253 (R1) | Interface DMZ (`192.168.86.254`) |
| 0.0.0.0 | 0.0.0.0 | Fournisseur d'accès (au-delà de `82.103.104.105`) | Interface publique (`82.103.104.105`) |

*R2 ne connaît le réseau local du CE (`192.168.200.0/24`) qu'indirectement : il n'y est pas
directement connecté, il doit donc router ce trafic vers R1 (`192.168.86.253`) qui, lui, connaît
ce réseau. La route par défaut (`0.0.0.0/0`) écoule tout le reste du trafic vers le fournisseur
d'accès via l'interface publique.*
