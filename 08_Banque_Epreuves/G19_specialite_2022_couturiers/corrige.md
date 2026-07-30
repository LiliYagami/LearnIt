# Corrigé — SIL Spécialité 2022, Cas Couturiers

## Dossier 1 : Modélisation UML

**1. Diagramme de cas d'utilisation**

Acteurs : **Client**, **Couturier**, et un acteur secondaire **FedaPay** (système externe de
paiement).

Cas d'utilisation : `Se connecter`, `Créer client`, `Prendre mesure`, `Publier modèle`,
`Prendre rendez-vous`, `Créer commande`, `Payer commande`, `Échanger`.

Relations : `Prendre mesure`, `Publier modèle`, `Créer commande`, `Payer commande` et `Échanger`
sont en **`<<include>>`** de `Se connecter` (actions nécessitant d'être connecté, comme précisé
dans l'énoncé) ; `Payer commande` est en **`<<include>>`** de l'interaction avec l'acteur
`FedaPay`.

**2. Description textuelle — « Prendre mesure »**

| Élément | Détail |
|---|---|
| Acteur principal | Couturier |
| Préconditions | Couturier connecté ; client existant (ou créé au préalable) |
| Scénario nominal | 1. Le couturier sélectionne le client. 2. Le couturier saisit les mesures (poignet, tour de hanche, pantalon, colle, bras, main…). 3. Le système enregistre les mesures. 4. Le système confirme l'enregistrement. |
| Postcondition | Les mesures du client sont mises à jour dans le système. |

**3. Diagramme de classes**

| Classe | Attributs | Association |
|---|---|---|
| `Client` | nom, prénom, téléphone | 1 Client → 0..1 `Mesure` ; 1 Client → 0..* `Commande` |
| `Mesure` | poignet, tourHanche, pantalon, colle, bras, main | — |
| `Commande` | numCommande, dateCommande, dateLivraison, montant, avance | 1 Commande → 1..* `Tenue` ; #codeClient |
| `Tenue` | photoPagne | #numCommande, #codeModele |
| `Modele` | nom | 1 Modele → 0..* `Tenue` |
| `RendezVous` | date, heure | #codeClient |
| `Paiement` | montant, datePaiement, référenceFedaPay | #numCommande |

**4. Diagramme d'objets** (instanciation concrète du diagramme ci-dessus) — exemple :
`client1:Client(nom="Dossou", prénom="Marie", téléphone="90000000")` relié à
`commande1:Commande(numCommande=1, montant=25000, avance=10000)`, elle-même reliée à
`tenue1:Tenue(photoPagne="pagne1.jpg")` et `modele1:Modele(nom="Boubou")`.

**5. Diagramme de séquence — « Prendre mesure »**
`Couturier → :Système : sélectionnerClient(idClient)` → `:Système → Couturier : afficherFiche()`
→ `Couturier → :Système : saisirMesures(poignet, tourHanche, …)` →
`:Système → :BaseDeDonnées : enregistrerMesures()` → `:Système → Couturier : confirmer()`.

## Dossier 2 : Base de données

1. **a — ALTER**. `UPDATE` modifie des *données* (lignes), `ALTER` modifie la *structure*
   (colonnes) d'une table — la question porte sur la structure.
2. **a — HAVING**. `WHERE` filtre avant regroupement, `HAVING` filtre après (sur les agrégats).
3.
```sql
-- a. Création de PARAITRE
CREATE TABLE PARAITRE (
    CodeLangue    INT NOT NULL,
    CodeOuvrage   INT NOT NULL,
    Dateparution  DATE NOT NULL DEFAULT (CURRENT_DATE),
    PRIMARY KEY (CodeLangue, CodeOuvrage),
    FOREIGN KEY (CodeLangue) REFERENCES LANGUE(CodeLangue),
    FOREIGN KEY (CodeOuvrage) REFERENCES OUVRAGE(CodeOuvrage),
    CHECK (Dateparution >= CURRENT_DATE)
);

-- b. Auteurs secondaires de plus de 15 ouvrages parus en Russe
SELECT A.NumAuteur, A.NomAuteur
FROM AUTEUR A
JOIN AUTEUR_SECONDAIRE ASEC ON A.NumAuteur = ASEC.NumAuteur
JOIN PARAITRE P ON ASEC.CodeOuvrage = P.CodeOuvrage
JOIN LANGUE L ON P.CodeLangue = L.CodeLangue
WHERE L.NomLangue = 'Russe'
GROUP BY A.NumAuteur, A.NomAuteur
HAVING COUNT(DISTINCT ASEC.CodeOuvrage) > 15;

-- c. Ouvrages parus dans TOUTES les langues (division relationnelle : double NOT EXISTS)
SELECT O.Titre
FROM OUVRAGE O
WHERE NOT EXISTS (
    SELECT L.CodeLangue FROM LANGUE L
    WHERE NOT EXISTS (
        SELECT 1 FROM PARAITRE P
        WHERE P.CodeOuvrage = O.CodeOuvrage AND P.CodeLangue = L.CodeLangue
    )
);
```
**Point clé (requête c)** : « parus dans TOUTES les langues » se traduit systématiquement par
une **division relationnelle** : « il n'existe aucune langue pour laquelle il n'existe pas de
parution de cet ouvrage » (double négation en `NOT EXISTS` imbriqués).

## Dossier 3 : POO Java / C++

| # | Réponse | Justification |
|---|---|---|
| 1 | a — Passage par valeur uniquement | Java n'a pas de pointeurs explicites ; même pour les objets, c'est la **valeur de la référence** qui est copiée, pas l'objet lui-même ni son adresse manipulable directement. |
| 2 | b | C++ supporte les trois mécanismes explicitement : par valeur, par pointeur (adresse), et par référence (`&`). |
| 3 | d *(interprétation pédagogique)* | `&a` désigne l'adresse de `a` ; note qu'en C++ strict, `int b = &a;` ne compile pas sans transtypage (`&a` est un pointeur, pas un `int`) — l'esprit de la question teste la compréhension de l'opérateur `&` comme opérateur d'adresse. |
| 4 | `A:6B:6` | `a++` vaut 4 (a devient 5) ; `++b` vaut 6 (b devient 6) ; `4 < 6` → vrai → branche `if`. `++a` : a passe de 5 à 6, affiche 6. `b++` : affiche 6 (valeur avant incrément), b passe à 7. Sortie concaténée : `A:6B:6`. |
| 5 | *(aucune des options — voir note)* | La règle réelle est que `catch` ne peut s'utiliser sans un bloc **`try`** préalable — absent des options proposées (`catch`/`finally`/`throw`/`throws`). Probable erreur de transcription du document source ; retiens la règle : tout `catch` doit suivre un `try`. |
| 6 | b — `public static void main(String[] v)` | Signature standard exigée par la JVM pour le point d'entrée d'un programme Java. |
| 7 | d — iostream | Bibliothèque **C++** ; `swing`, `awt` et `util` sont des packages Java standards (`javax.swing`, `java.awt`, `java.util`). |
| 8 | b — `.class` | Extension des fichiers bytecode générés par le compilateur Java. |
| 9 | b — « une classe abstraite peut être instanciée » | C'est **faux** : une classe abstraite ne peut jamais être instanciée directement, c'est sa définition même. *(Note : l'affirmation d également fausse — une classe abstraite n'est pas une interface — mais b contredit le plus directement la définition fondamentale.)* |
| 10 | a — byte | Type primitif Java, alors que `super`, `extends` et `implements` sont tous des mots-clés liés à l'héritage/l'implémentation d'interface. |
