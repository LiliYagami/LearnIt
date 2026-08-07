# Corrigé — Spécialité HOREB, TD 1 (5 juillet 2026) — « Loisirs & Compagnie »

## Dossier 1 : UML

### 1. Diagramme de classes

```
Propriétaire(Nom_pro, Pre_pro)
        △ 0..1
        |  (une salle a au plus un propriétaire externe ;
        |   la plupart des salles appartiennent en propre à la société)
Salle(NumSalle, Capacité, TypeSalle, #Propriétaire 0..1)
        ◆ 1        (composition : l'indisponibilité de la Salle entraîne
        |            celle de TOUTES ses Pièces — pas une simple agrégation)
        1..*
Pièce(Num_pièce, Lib_pièce, #Salle)

Spectacle(NumSpectacle, NomSpectacle)
   1 ────────────── artistePrincipal ────────────── 0..*
   |                                                    |
Représentation(NumReprésentation, DateReprésentation,   Artiste(NumArtiste, NomArtiste)
                HdeReprésentation, HfinReprésentation,      |
                #Spectacle, #Salle)                         |
   0..* ─────────── artisteSecondaire ─────────────── 0..*  |
        (association N:N Représentation ↔ Artiste)   ───────┘

TypeTicket(CodeTicket, Libellé)
   1..* ────────────────────────────────── 1..*
   Représentation                          TypeTicket
             \                            /
              DetailVente(Montant, Nbticket)
              (classe-association : le prix ET le nombre vendu
               dépendent du COUPLE représentation × type de ticket)
```

**Points de modélisation clés :**
- **`Salle`/`Pièce` = composition, pas agrégation** : l'énoncé dit explicitement que
  l'indisponibilité d'une salle entraîne celle de toutes ses pièces — une pièce n'a de sens que
  rattachée à sa salle (losange plein côté `Salle`).
- **Deux associations distinctes entre `Artiste` et le reste du modèle**, à ne pas confondre :
  un artiste **principal** est attaché au **Spectacle** entier (il joue à toutes les
  représentations de ce spectacle, cardinalité 1 côté Spectacle) ; les artistes **secondaires**
  sont attachés individuellement à des **Représentations** (association N:N, un artiste
  secondaire peut être programmé sur certaines représentations seulement).
- **`DetailVente` est une classe-association**, pas une classe autonome : elle porte les deux
  attributs `Montant` et `Nbticket`, qui n'ont de sens que pour un couple
  (Représentation, TypeTicket) précis — c'est exactement l'association que le TAF n°3 demande
  d'illustrer par un diagramme d'objet.
- **`Client` n'apparaît pas comme classe persistante** : l'annexe de propriétés fournie ne donne
  aucun attribut pour un client (ni pour la réservation de salle par un client). Le client
  n'intervient donc dans ce corrigé que comme **acteur** du diagramme de cas d'utilisation
  (ci-dessous), pas comme classe du diagramme de classes — signalé plutôt que d'inventer des
  attributs non fournis par l'énoncé.

### 2. Diagramme de cas d'utilisation

**Acteurs** : `Client`, `Agent du service commercial`, `Chef service production`,
`Chef service commercial`, `Service de paiement en ligne` (acteur secondaire, système externe).

| Cas d'utilisation | Acteur principal | Relation |
|---|---|---|
| Demander une salle | Client | — |
| Éditer la liste des salles disponibles | Agent commercial | — |
| Enregistrer une réservation de salle | Agent commercial | — |
| Modifier une réservation de salle | Chef service production | `<<include>>` Vérifier la disponibilité des salles |
| Vendre un billet (guichet) | Chef service commercial | — |
| Acheter un ticket en ligne | Client | `<<include>>` Rechercher une représentation ; `<<include>>` Effectuer un paiement électronique |
| Effectuer un paiement électronique | Client | Interagit avec l'acteur secondaire `Service de paiement en ligne` |
| Enregistrer le nombre de tickets vendus par type | Système (automatique, fin de représentation) | — |

`<<include>>` est utilisé partout ici (pas `<<extend>>`) car ces sous-cas sont **systématiquement
exécutés** dans le déroulement normal du cas englobant (une réservation modifiée vérifie toujours
la disponibilité ; un achat en ligne recherche toujours une représentation et paie toujours) —
aucun de ces sous-cas n'est optionnel/conditionnel, ce qui exclurait `<<extend>>`.

### 3. Diagramme d'objet — association « nombre de tickets vendus par type »

Instance illustrant l'association-classe `DetailVente` pour une représentation donnée :

```
:Représentation                    :DetailVente                    :TypeTicket
─────────────────                  ─────────────                   ────────────
NumReprésentation = 45   ───────   Montant = 5000        ───────   CodeTicket = "PA"
DateReprésentation = 12/07/2026    Nbticket = 120                  Libellé = "Place assise"
```

*(Un second lien `:DetailVente` pourrait tout aussi bien relier la même `:Représentation` à un
autre `:TypeTicket`, ex. `CodeTicket = "PD"` pour « Place debout », avec son propre `Montant` et
son propre `Nbticket` — c'est précisément ce que permet la classe-association : plusieurs
couples (représentation, type) coexistent avec des valeurs indépendantes.)*

### 4. Diagramme d'activité — « Vente de tickets en ligne »

Deux couloirs (swimlanes) : **Client** et **Système**.

```
[Client] Ouvrir la page de demande de ticket
        │
[Système] Demander les informations sur le spectacle recherché
        │
[Client] Saisir les critères de recherche
        │
[Système] Afficher la liste des représentations correspondantes
        │
       <>  Représentation trouvée ?
      /  \
   non    oui
    │       │
    │  [Client] Sélectionner la représentation
    │       │
    │  [Système] Afficher les informations associées +
    │            demander les informations de paiement électronique
    │       │
    │  [Client] Saisir les informations de paiement
    │       │
    │  [Système] Transmettre le formulaire au service de paiement en ligne
    │       │
    │      <>  Paiement accepté ?
    │      /  \
    │   non    oui
    │    │       │
    │[Système]  [Système] Éditer le ticket électronique
    │ Renvoyer     │
    │ un message [Client] Imprimer le ticket
    │ d'erreur     │
    │    │        (Fin)
    │  (Opération abandonnée)
    │
   <>  Modifier les critères ou abandonner ?
  /  \
modifier   abandonner
  │           │
  └──(retour à « Saisir les critères »)   (Fin)
```

## Dossier 2 : Manipulation des données (SQL)

**1. Créer la table `PARTICIPER` (Nb_heure toujours > 1)**

```sql
CREATE TABLE PARTICIPER (
    NumArtiste        INT NOT NULL,
    NumRepresentation INT NOT NULL,
    Nb_heure          INT NOT NULL CHECK (Nb_heure > 1),
    PRIMARY KEY (NumArtiste, NumRepresentation),
    FOREIGN KEY (NumArtiste) REFERENCES ARTISTE(NumArtiste),
    FOREIGN KEY (NumRepresentation) REFERENCES REPRESENTATION(NumRepresentation)
);
```

**2. Nom et rémunération de chaque artiste pour la représentation n°15**

```sql
SELECT A.NomArtiste, V.Taux * P.Nb_heure AS Remuneration
FROM PARTICIPER P
JOIN ARTISTE A         ON A.NumArtiste = P.NumArtiste
JOIN REPRESENTATION R  ON R.NumRepresentation = P.NumRepresentation
JOIN VILLE V            ON V.Ville = R.ville
WHERE P.NumRepresentation = 15;
```

**3. Artistes dont la rémunération totale à Parakou (dernier trimestre 2020) dépasse 500 000**

```sql
SELECT A.NomArtiste
FROM ARTISTE A
JOIN PARTICIPER P      ON P.NumArtiste = A.NumArtiste
JOIN REPRESENTATION R  ON R.NumRepresentation = P.NumRepresentation
JOIN VILLE V            ON V.Ville = R.ville
WHERE R.ville = 'Parakou'
  AND R.Date_Representation BETWEEN '2020-10-01' AND '2020-12-31'
GROUP BY A.NumArtiste, A.NomArtiste
HAVING SUM(V.Taux * P.Nb_heure) > 500000
ORDER BY A.NomArtiste;
```

*Dernier trimestre 2020 = octobre à décembre 2020, d'où les bornes `2020-10-01`/`2020-12-31`.*

**4. Table `REMUNERATION` + insertion des rémunérations par artiste et par année (2018-2020)**

```sql
CREATE TABLE REMUNERATION (
    Num_artiste INT NOT NULL,
    Annee       INT NOT NULL,
    Montant     DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (Num_artiste, Annee),
    FOREIGN KEY (Num_artiste) REFERENCES ARTISTE(NumArtiste)
);

INSERT INTO REMUNERATION (Num_artiste, Annee, Montant)
SELECT P.NumArtiste, YEAR(R.Date_Representation) AS Annee,
       SUM(V.Taux * P.Nb_heure) AS Montant
FROM PARTICIPER P
JOIN REPRESENTATION R  ON R.NumRepresentation = P.NumRepresentation
JOIN VILLE V            ON V.Ville = R.ville
WHERE YEAR(R.Date_Representation) IN (2018, 2019, 2020)
GROUP BY P.NumArtiste, YEAR(R.Date_Representation);
```

**5. Artistes ayant participé à TOUTES les représentations (division relationnelle)**

```sql
SELECT A.NomArtiste
FROM ARTISTE A
WHERE NOT EXISTS (
    SELECT R.NumRepresentation
    FROM REPRESENTATION R
    WHERE NOT EXISTS (
        SELECT 1 FROM PARTICIPER P
        WHERE P.NumArtiste = A.NumArtiste
          AND P.NumRepresentation = R.NumRepresentation
    )
);
```

*Double négation classique (division relationnelle) : « il n'existe pas de représentation à
laquelle l'artiste n'a PAS participé » ⟺ « l'artiste a participé à toutes les représentations ».*

## Dossier 3 : C++ / Java — classe `Propriétaire`

Seuls `Nom_pro` et `Pre_pro` figurent dans l'annexe de propriétés du dossier 1 ; ce sont donc les
deux seuls attributs déclarés ci-dessous.

**Java**

```java
public class Proprietaire {
    private String nomPro;
    private String prePro;

    public Proprietaire(String nomPro, String prePro) {
        this.nomPro = nomPro;
        this.prePro = prePro;
    }

    public String getNomPro() { return nomPro; }
    public void setNomPro(String nomPro) { this.nomPro = nomPro; }

    public String getPrePro() { return prePro; }
    public void setPrePro(String prePro) { this.prePro = prePro; }
}
```

**C++**

```cpp
class Proprietaire {
private:
    std::string nomPro;
    std::string prePro;

public:
    Proprietaire(std::string nomPro, std::string prePro)
        : nomPro(nomPro), prePro(prePro) {}

    std::string getNomPro() const { return nomPro; }
    void setNomPro(std::string n) { nomPro = n; }

    std::string getPrePro() const { return prePro; }
    void setPrePro(std::string p) { prePro = p; }
};
```

## Dossier 4 : Réseaux

**1. Classe des adresses IP** : les adresses commencent par `192` (plage 192-223) → **classe C**.

**2. Masque de sous-réseau** : `/27` → `255.255.255.224`.

**3. Nombre de sous-réseaux distincts** : le réseau de base est un `/24` (192.168.10.0/24),
découpé en sous-réseaux `/27` → 3 bits empruntés à la partie hôte (27 − 24 = 3) →
2³ = **8 sous-réseaux possibles** (dont les 4 nommés sur le schéma : Marketing, RH,
Comptabilité, Technique — les 4 autres blocs `/27` restent disponibles pour une extension future).

**4. Adresses d'hôtes restantes par sous-réseau**

Chaque sous-réseau `/27` a 32 adresses, dont 30 utilisables (2⁵−2). Les adresses déjà occupées
sont celles des interfaces des routeurs connectées à ce sous-réseau (données dans le tableau du
schéma) :

| Sous-réseau | Plage | Adresses utilisables | Interfaces déjà utilisées | Hôtes restants |
|---|---|---|---|---|
| Marketing (192.168.10.128/27) | .129 – .158 | 30 | A1 = .129 (1 adresse) | 30 − 1 = **29** |
| RH (192.168.10.32/27) | .33 – .62 | 30 | A2 = .33, B1 = .62 (2 adresses) | 30 − 2 = **28** |
| Comptabilité (192.168.10.64/27) | .65 – .94 | 30 | B2 = .65, C2 = .94 (2 adresses) | 30 − 2 = **28** |
| Technique (192.168.10.192/27) | .193 – .222 | 30 | C1 = .193 (1 adresse) | 30 − 1 = **29** |

*Marketing et Technique n'ont qu'un seul routeur connecté (respectivement RA et RC) donc une
seule adresse consommée par une interface de routeur ; RH et Comptabilité relient chacun deux
routeurs (RA↔RB et RB↔RC) donc deux adresses d'interface y sont consommées.*
