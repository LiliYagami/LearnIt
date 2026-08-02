# Corrigé — Couverture minimale et passage au MLD

## 1. Couverture minimale

```
NumCand → Nom
NumCand → Prenom
NumCand → DateNais
NumCand → Code_Etabliss
NumCand → CodFil
Code_Etabliss → Libelle
CodFil → NomFil
```

**Point de vigilance** : `NumCand → Libelle` (via `Code_Etabliss`) est une DF **transitive** —
elle se déduit de `NumCand → Code_Etabliss` et `Code_Etabliss → Libelle`, donc elle **ne doit
pas** apparaître dans la couverture minimale (redondante).

## 2. MCD

- `ETABLISSEMENT (Code_Etabliss, Libelle)`
- `CANDIDAT (NumCand, Nom, Prenom, DateNais)`
- `FILIERE (CodFil, NomFil)`
- `SESSION (Annee)`
- `AttribuerBase` : `SESSION (1,n)` —— `FILIERE (1,n)` → association CIM
- `Inscrire` (ternaire, porte `Numtabl`) : `CANDIDAT (1,1)` —— `ETABLISSEMENT (1,n)` ——
  `FILIERE (1,n)`

## 3. MLD

```
ETABLISSEMENT (Code_Etabliss, Libelle)
FILIERE        (CodFil, NomFil)
SESSION        (Annee)
CANDIDAT       (NumCand, Nom, Prenom, DateNais, #Code_Etabliss, #CodFil, Numtabl)
ATTRIBUERBASE  (#Annee, #CodFil)
```

**Justification (règles de passage)** :
- `CANDIDAT (1,1)` du côté `Inscrire` → c'est le candidat qui « détermine » son établissement et
  sa filière (cohérent avec la couverture minimale ci-dessus) → les clés étrangères
  `#Code_Etabliss` et `#CodFil`, ainsi que l'attribut porté `Numtabl`, migrent **dans la table
  CANDIDAT** (règle R2 généralisée à une association ternaire).
- `AttribuerBase` est une association **CIM** (`1,n` des deux côtés) → règle **R3** → nouvelle
  table, clé = concaténation `#Annee, #CodFil`.

## 4. Requêtes SQL

```sql
-- Nombre de candidats inscrits par filière
SELECT f.NomFil, COUNT(c.NumCand) AS nb_candidats
FROM FILIERE f
LEFT JOIN CANDIDAT c ON c.CodFil = f.CodFil
GROUP BY f.CodFil, f.NomFil;

-- Candidats d'un établissement donné
SELECT c.NumCand, c.Nom, c.Prenom
FROM CANDIDAT c
WHERE c.Code_Etabliss = :code;
```

## Points de vigilance pour le correcteur

- `LEFT JOIN` (et non `INNER JOIN`) sur la première requête, pour que les filières **sans aucun
  candidat inscrit** apparaissent quand même avec un total à `0` — un `INNER JOIN` les ferait
  disparaître du résultat.
- Ne pas confondre la couverture minimale (étape d'analyse, sur le **dictionnaire des données**)
  avec le MLD (étape de traduction, sur le **MCD déjà validé**) : ce sont deux livrables
  distincts, souvent demandés successivement mais évalués séparément au barème.
