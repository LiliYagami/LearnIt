# Corrigé — Cas « Billetterie de spectacles »

## Dossier 1 : Modélisation UML

**1. Diagramme de classes (synthèse)**

| Classe | Attributs | Associations |
|---|---|---|
| `Spectacle` | NumSpectacle, NomSpectacle | `(1,1)—(0,n)` avec `Artiste` (rôle « artiste principal ») ; `(1,1)—(1,n)` avec `Representation` |
| `Representation` | NumRepresentation, DateRepresentation, HdebRepresentation, HfinRepresentation | `#Spectacle` ; `(1,1)—(0,n)` avec `Salle` ; `(0,n)—(0,n)` avec `Artiste` (rôle « artistes secondaires ») ; `(0,n)—(0,n)` avec `TypeTicket` (association-classe `Vendre`) |
| `Artiste` | NumArtiste, NomArtiste | — |
| `Salle` | NumSalle, Capacite, TypeSalle | `(0,1)—(1,1)` avec `Proprietaire` (si salle non propriété de la société) ; composition `(1,n)` avec `Piece` |
| `Piece` | Num_piece, Lib_piece | `#Salle` (composition) |
| `Proprietaire` | Nom_pro, Pre_pro | — |
| `TypeTicket` | CodeTicket, Libelle | — |
| `Vendre` *(classe-association Representation ↔ TypeTicket)* | Montant, NbTicket | `#Representation`, `#TypeTicket` |

**Points clés** :
- L'artiste **principal** est une association `(1,1)` entre `Spectacle` et `Artiste` (un seul
  par spectacle, présent à toutes les représentations) — à distinguer de l'association
  `(0,n)—(0,n)` `Representation`↔`Artiste` pour les artistes **secondaires** (certaines
  représentations seulement).
- `Salle`↔`Piece` est une **composition** (losange plein) : la destruction/indisponibilité de la
  salle entraîne celle de toutes ses pièces.
- Le prix et le nombre de tickets vendus dépendent à la fois de la représentation **et** du type
  de ticket ⟹ ce sont des attributs portés par l'**association** `Vendre`, pas par l'une des deux
  classes seules (classe-association).

**2. Diagramme de cas d'utilisation (synthèse)**

Acteurs : `Client`, `Agent (service commercial)`, `Chef service commercial`,
`Chef service production`, `Service de paiement en ligne` (acteur secondaire/système externe).

| Cas d'utilisation | Acteur principal | Relation |
|---|---|---|
| Demander des salles | Client | — |
| Éditer la liste des salles disponibles | Agent service commercial | — |
| Enregistrer une réservation de salle | Agent service commercial | — |
| Modifier une réservation de salle | Chef service production | `<<include>>` Vérifier disponibilité des salles |
| Vendre des billets (guichet) | Chef service commercial | — |
| Acheter un ticket en ligne | Client | `<<include>>` Rechercher une représentation ; `<<include>>` Effectuer un paiement électronique |
| Effectuer un paiement électronique | Client | communique avec l'acteur `Service de paiement en ligne` |

**3. Diagramme d'objet — association « nombre de tickets vendus par type »**

Instance de l'association `Vendre` entre une `Representation` et un `TypeTicket` :

```
r15 : Representation                    t01 : TypeTicket
  NumRepresentation = 15                  CodeTicket = "T01"
  DateRepresentation = 15/12/2020         Libelle = "Place assise"
        │                                        │
        └──────────── Vendre ───────────────────┘
                Montant = 5000
                NbTicket = 120

r15 : Representation                    t02 : TypeTicket
  (idem ci-dessus)                        CodeTicket = "T02"
                                           Libelle = "Place debout"
        │                                        │
        └──────────── Vendre ───────────────────┘
                Montant = 3000
                NbTicket = 80
```
*(Une même représentation peut être liée à plusieurs types de tickets, chaque lien portant son
propre couple `Montant`/`NbTicket` — ce qui confirme que ces deux attributs appartiennent bien à
l'association, pas à `Representation` ni à `TypeTicket` seuls.)*

**4. Diagramme d'activité — « Vente de tickets en ligne »**

```
[Client]                          [Système]                        [Service de paiement]
Ouvrir la page de demande
de ticket
      │
      ▼
                              Demander les infos du
                              spectacle recherché
      │◄──────────────────────────┘
      ▼
Saisir les critères
de recherche
      │
      ▼
                              Rechercher les représentations
                              correspondantes
                              Afficher la liste
      │◄──────────────────────────┘
      ▼
   ◇ Représentation trouvée ? ─── non ──► Modifier les critères (retour) OU Abandonner (fin)
      │ oui
      ▼
Sélectionner la
représentation
      │
      ▼
                              Afficher les infos de la
                              représentation
                              Demander les infos de paiement
      │◄──────────────────────────┘
      ▼
Saisir les infos de
paiement et valider
      │
      ▼
                              Transmettre le formulaire ──────────► Traiter l'opération
                                                                            │
      │◄───────────────────────── Recevoir le résultat ◄──────────────────┘
      ▼
   ◇ Paiement réussi ? ─── non ──► Renvoyer un message d'erreur → Fin (opération abandonnée)
      │ oui
      ▼
                              Éditer le ticket électronique
      │◄──────────────────────────┘
      ▼
Imprimer le ticket
      │
      ▼
     Fin
```

## Dossier 2 : Manipulation des données

```sql
-- 1. Créer la table PARTICIPER (nombre d'heure toujours > 1)
CREATE TABLE PARTICIPER (
    Num_Artiste          INT NOT NULL,
    Num_representation   INT NOT NULL,
    Nb_heure             INT NOT NULL CHECK (Nb_heure > 1),
    PRIMARY KEY (Num_Artiste, Num_representation),
    FOREIGN KEY (Num_Artiste) REFERENCES ARTISTE(Num_artiste),
    FOREIGN KEY (Num_representation) REFERENCES REPRESENTATION(Num_representation)
);

-- 2. Nom et rémunération de chaque artiste pour la représentation n°15
SELECT A.Nom_Artiste, V.Taux * P.Nb_heure AS Remuneration
FROM ARTISTE A
JOIN PARTICIPER P      ON A.Num_artiste = P.Num_Artiste
JOIN REPRESENTATION R  ON P.Num_representation = R.Num_representation
JOIN VILLE V           ON R.ville = V.Ville
WHERE R.Num_representation = 15;

-- 3. Artistes rémunérés > 500 000 à Parakou au 4e trimestre 2020, ordre alphabétique
SELECT A.Nom_Artiste
FROM ARTISTE A
JOIN PARTICIPER P      ON A.Num_artiste = P.Num_Artiste
JOIN REPRESENTATION R  ON P.Num_representation = R.Num_representation
JOIN VILLE V           ON R.ville = V.Ville
WHERE V.Ville = 'Parakou'
  AND R.Date_Representation BETWEEN '2020-10-01' AND '2020-12-31'
GROUP BY A.Num_artiste, A.Nom_Artiste
HAVING SUM(V.Taux * P.Nb_heure) > 500000
ORDER BY A.Nom_Artiste;

-- 4. Table REMUNERATION + rémunérations annuelles 2018-2020
CREATE TABLE REMUNERATION (
    Num_artiste  INT NOT NULL,
    Annee        INT NOT NULL,
    Montant      DECIMAL(12,2) NOT NULL,
    PRIMARY KEY (Num_artiste, Annee),
    FOREIGN KEY (Num_artiste) REFERENCES ARTISTE(Num_artiste)
);

INSERT INTO REMUNERATION (Num_artiste, Annee, Montant)
SELECT P.Num_Artiste, YEAR(R.Date_Representation), SUM(V.Taux * P.Nb_heure)
FROM PARTICIPER P
JOIN REPRESENTATION R ON P.Num_representation = R.Num_representation
JOIN VILLE V           ON R.ville = V.Ville
WHERE YEAR(R.Date_Representation) IN (2018, 2019, 2020)
GROUP BY P.Num_Artiste, YEAR(R.Date_Representation);

-- 5. Artistes ayant participé à TOUTES les représentations (division relationnelle)
SELECT A.Nom_Artiste
FROM ARTISTE A
WHERE NOT EXISTS (
    SELECT R.Num_representation
    FROM REPRESENTATION R
    WHERE NOT EXISTS (
        SELECT 1 FROM PARTICIPER P
        WHERE P.Num_Artiste = A.Num_artiste
          AND P.Num_representation = R.Num_representation
    )
);
```
**Point clé (requête 5)** : « à toutes les représentations » est une **division relationnelle** —
elle se traduit par un double `NOT EXISTS` : « il n'existe **aucune** représentation pour laquelle
il n'existe **pas** de ligne `PARTICIPER` reliant cet artiste à cette représentation ».

## Dossier 3 : Réseaux

1. **Classe C** — le premier octet (192) est compris entre 192 et 223.
2. Masque `/27` = **`255.255.255.224`**.
3. Un `/24` divisé en blocs `/27` emprunte `27-24 = 3` bits ⟹ `2³` = **8 sous-réseaux**
   distincts possibles au total sur ce réseau de classe C.
4. Chaque bloc `/27` contient `2⁵-2 = 30` adresses hôtes utilisables. En retranchant les
   adresses déjà attribuées aux interfaces des routeurs :

| Sous-réseau | Plage utilisable | Adresses déjà utilisées | Adresses restantes |
|---|---|---|---|
| Marketing (`.128/27`) | `.129`–`.158` | `.129` (A1) | `30 - 1 = ` **29** |
| RH (`.32/27`) | `.33`–`.62` | `.33` (A2), `.62` (B1) | `30 - 2 = ` **28** |
| Comptabilité (`.64/27`) | `.65`–`.94` | `.65` (B2), `.94` (C2) | `30 - 2 = ` **28** |
| Technique (`.192/27`) | `.193`–`.222` | `.193` (C1) | `30 - 1 = ` **29** |
