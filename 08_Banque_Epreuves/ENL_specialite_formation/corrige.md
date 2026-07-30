# Corrigé — Examen National de Licence, Spécialité

## Dossier 1 : UML

**1. Acteurs** : `Client`, `Téléconseiller`, `Responsable de formation` (spécialisation de
`Téléconseiller` : hérite de toutes ses actions, plus l'édition de statistiques).

**2. Cas d'utilisation (principaux)** : `Consulter le catalogue` (accessible sans connexion),
`Discuter avec un téléconseiller`, `S'inscrire à une session`, `Annuler une inscription`,
`Éditer une facture`, `Confirmer un paiement`, `Éditer des statistiques de relance` (réservé au
Responsable). `Annuler une inscription` n'est possible que si la session n'a pas démarré — à
noter comme contrainte associée au cas d'utilisation.

**3. Cinq règles de gestion (extraites du texte)** :
- RG1 : Un client peut consulter le catalogue sans se connecter.
- RG2 : Une inscription ne peut être annulée que si la session n'a pas encore commencé.
- RG3 : Une inscription peut donner lieu à plusieurs factures (paiements fractionnés).
- RG4 : Un formateur est affecté à une session de formation donnée.
- RG5 : Le responsable de formation réalise toutes les actions d'un téléconseiller, et lui seul
  peut éditer les statistiques de relance.

**4. Diagramme de classes (synthèse)**

| Classe | Attributs clés | Association |
|---|---|---|
| `Client` | id, titre, nom, prénoms, email, téléphone, dateNaissance, sexe | `(0,1) — (1,1)` `Adresse` ; `(0,n) — (1,1)` `Inscription` |
| `Adresse` | id, ville, boîtePostale | partagée par plusieurs clients |
| `Cours` | id, intitulé, domaine, dateCréation, dateArrêt | `(1,1) — (0,n)` `Session` |
| `Session` | id, langue, dateDémarrage, prix, dateCréation, observation | `#salle`, `#formateur`, `#cours` |
| `Formateur` | id, nom, prénom, téléphone, email, niveauÉtude, dateNaissance | `(1,1) — (0,n)` `Session` |
| `Inscription` | id, dateCréation, dateAnnulation, remise, présence | `#client`, `#session` ; `(1,1) — (1,n)` `Facture` |
| `Facture` | id, montantPayé, datePayement | `#inscription` |

## Dossier 2 : Base de données

**1. Modèle relationnel**
```
AVION      (NumeroA, Constructeur, Modele, #NomC)
COMPAGNIE  (NomC)
PERSONNEL  (NumPE, Fonction, #NomC)
VOL        (NumVol, Jour, HeureDepart, HeureArrivee, PlacesLibres,
            #NumeroA, #NomA_depart, #NomA_arrivee)
SOCCUPE    (#NumVol, #NumPE)              -- association N:N Vol/Personnel
PASSAGER   (NumPA)
RESERVER   (#NumVol, #NumPA, DateReservation)
AEROPORT   (NomA, #NomV)
VILLE      (NomV)
```
*(Les deux associations `Part de`/`Arrive à` entre `VOL` et `AEROPORT` deviennent chacune une
clé étrangère distincte dans `VOL`, puisque leur cardinalité est `(1,1)` côté `VOL`.)*

**2. Requêtes SQL**
```sql
-- a. Créer la table VOL
CREATE TABLE VOL (
    NumVol        VARCHAR(10) PRIMARY KEY,
    Jour          DATE,
    HeureDepart   TIME,
    HeureArrivee  TIME,
    PlacesLibres  INT,
    NumeroA       VARCHAR(10) NOT NULL,
    NomA_depart   VARCHAR(50) NOT NULL,
    NomA_arrivee  VARCHAR(50) NOT NULL,
    FOREIGN KEY (NumeroA) REFERENCES AVION(NumeroA),
    FOREIGN KEY (NomA_depart)  REFERENCES AEROPORT(NomA),
    FOREIGN KEY (NomA_arrivee) REFERENCES AEROPORT(NomA)
);

-- b. Passagers du vol AF3487
SELECT PA.NumPA
FROM PASSAGER PA
JOIN RESERVER R ON PA.NumPA = R.NumPA
WHERE R.NumVol = 'AF3487';

-- c. Moyenne du nombre de passagers par avion
SELECT AVG(nb) AS moyenne_passagers
FROM (
    SELECT V.NumeroA, COUNT(*) AS nb
    FROM VOL V JOIN RESERVER R ON V.NumVol = R.NumVol
    GROUP BY V.NumeroA
) AS stats;

-- d. Compagnies ayant volé vers Libreville
SELECT DISTINCT C.NomC
FROM COMPAGNIE C
JOIN AVION A     ON C.NomC = A.NomC
JOIN VOL V       ON A.NumeroA = V.NumeroA
JOIN AEROPORT AR ON V.NomA_arrivee = AR.NomA
JOIN VILLE VI    ON AR.NomV = VI.NomV
WHERE VI.NomV = 'Libreville';
```
**Point clé (requête c)** : la moyenne se calcule en deux temps — d'abord le nombre de
passagers **par avion** (sous-requête avec `GROUP BY`), puis la moyenne de ces totaux (`AVG`
sur le résultat intermédiaire), pas un simple `AVG` direct sur `RESERVER`.

## Dossier 3 : POO Java

### A. Questionnaire
| # | Réponse | Justification |
|---|---|---|
| 1 | a | Une interface Java classique ne peut déclarer que des méthodes abstraites (sans corps) ; b et c sont fausses pour une interface standard. |
| 2 | ⚠️ voir note | Aucune option ne correspond exactement au comportement réel : `System.out.print(tab)` sur un tableau affiche sa **représentation d'objet** (ex. `[I@1b6d3586`), pas des zéros, ni la valeur de `tab[0]`, ni la liste des éléments. Retiens la vraie règle plutôt qu'une des options proposées. |
| 3 | c — `Arrays.sort()` | Méthode statique de la classe utilitaire `java.util.Arrays`. |
| 4 | a | `public` rend la méthode accessible depuis n'importe quelle classe (la formulation « toutes les classes de la hiérarchie » est la plus proche parmi les choix, même si en toute rigueur `public` va au-delà de la seule hiérarchie). |
| 5 | c — `int[] t = new int[5];` | Syntaxe Java valide de déclaration + allocation d'un tableau. |

### B. Exercice — classe `Article`
```java
public class Article {
    private String codeArticle;
    private String marque;
    private double prixHorsTaxe;

    public Article(String codeArticle, String marque, double prixHorsTaxe) {
        this.codeArticle = codeArticle;
        this.marque = marque;
        this.prixHorsTaxe = prixHorsTaxe;
    }

    public double calculerPrixTransport() {
        return prixHorsTaxe * 0.05;
    }

    public double calculerTaxeDouaniere() {
        return prixHorsTaxe * 0.18;
    }

    public double prixMinimumVente() {
        double prixAchat = prixHorsTaxe + calculerPrixTransport() + calculerTaxeDouaniere();
        return prixAchat + prixAchat * 0.75; // le propriétaire gagne 75% du prix d'achat
    }
}
```

## Dossier 4 : Réseaux (192.168.28.0, 3 sous-réseaux)

1. Classe **C** (1ᵉʳ octet 192, dans la plage 192-223).
2. `2ⁿ ≥ 3` ⟹ **n = 2 bits** empruntés (`2²=4≥3`).
3. **4 sous-réseaux** exploitables (`2²`).
4. Bits hôtes restants = `8−2=6` ⟹ **`2⁶−2=62` hôtes** par sous-réseau.
5. Masque : `/24+2 = /26` = **`255.255.255.192`**.
6. Sous-réseaux (blocs de 64) : `.0`, `.64`, `.128`, `.192` — le **4ᵉ** est `192.168.28.192/26`,
   étendue hôtes : **`192.168.28.193` à `192.168.28.254`**.
