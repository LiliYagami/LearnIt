# Bases de données & Systèmes d'Information (SSI 2102)

> Épreuve de Spécialité SIL — Dossier II d'une étude de cas globale, après la modélisation UML
> (voir `01_Fondamentaux/UML`). Ce cours couvre le passage du modèle conceptuel au schéma
> relationnel ; la partie langage de requêtes est traitée dans `03_Donnees/SQL`.

## 1. Du modèle conceptuel au schéma relationnel

Chaque entité du MCD (ou classe du diagramme UML) devient une **table**, chaque attribut une
**colonne**. Une association porteuse de données ou de cardinalité N:N devient elle aussi une
table à part entière, dont la clé primaire est la concaténation des clés des entités reliées
(clé étrangère composite).

## 2. Notation du schéma relationnel

Convention utilisée dans les épreuves : `TABLE (attribut_clé, attribut2, #clé_étrangère)`
- soulignement / gras : **clé primaire**,
- préfixe `#` : **clé étrangère** (référence vers une autre table).

### Étude de cas résolue — « Cas SNE »

```
COMPTEUR   (N°compteur, #codcat)
ABONNE     (N°Abonné, nom, prénom, adresse, téléphone)
CONTRAT    (N°police, datedébut, datedefin, quartier, ville, #N°abonné, #N°compteur)
FACTURE    (N°facture, quantité, dateenvoie, datelimite, datepaie, #N°police)
CATEGORIE  (Codecat, intitulé, prix)
COUPURE    (N°ordre, #N°police, date, datepaiement, dateretablissement)
```

Règle de gestion associée : *la coupure du compteur intervient lorsque l'abonné a trois factures
impayées à la date limite de la dernière facture.*

## 3. Clés et contraintes d'intégrité

- **Clé primaire** : identifie une ligne de façon unique (`N°compteur`, `N°Abonné`, `N°police`…).
- **Clé étrangère** : référence la clé primaire d'une autre table, garantit l'**intégrité
  référentielle** (ex. `CONTRAT.#N°compteur` doit exister dans `COMPTEUR`).
- **Contrainte de gestion** : une règle métier non portée par la structure seule (ex. la règle des
  3 factures impayées ci-dessus) — elle sera implémentée au niveau applicatif ou par trigger, pas
  par une simple clé.

## 4. Transactions

Une transaction regroupe plusieurs opérations SQL qui doivent réussir **ou échouer ensemble**
(propriété d'atomicité). Exemple typique d'épreuve : archiver les factures payées depuis plus de
5 ans (`INSERT INTO FACTUREPAYE SELECT ...`) puis les supprimer de la table principale
(`DELETE FROM FACTURE ...`) — les deux opérations doivent être exécutées comme un tout, sinon on
risque de perdre des factures (supprimées sans avoir été archivées).

## Ressources
- `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` — module 5 (Bases de données).
- `Epreuve/PDFs/retranscription_epreuves_SIL_p13_20.pdf` — énoncé complet du cas SNE (Dossier II).
- `03_Donnees/SQL/` — écriture des requêtes sur ce même schéma.
