# Corrigé — UML, Bases de données, Étude de cas GDIZ

## Partie 1 : Modélisation UML et Programmation Java/C++
| # | Réponse | Justification |
|---|---|---|
| 1 | c — Diagramme de séquence | Représente explicitement l'ordre **temporel** des messages échangés entre objets. |
| 2 | b — Composition | Le losange **plein/noir** désigne une composition (lien fort) ; le losange **vide** désignerait une agrégation. |
| 3 | d — État-transition | Décrit les états successifs d'un objet et les événements qui déclenchent le passage de l'un à l'autre — comportement **interne**. |
| 4 | c | `<<include>>` signifie que le cas de base **contient obligatoirement** l'exécution du cas inclus (contrairement à `<<extend>>`, optionnel). |
| 5 | c | La composition implique que la partie **ne peut exister** sans le tout (dépendance de vie/cycle de vie lié) ; l'agrégation autorise une existence indépendante. |
| 6 | a — Diagramme de séquence | Modélise un scénario précis d'exécution, message par message, dans le temps. |
| 7 | b — Activités | Le diagramme d'activités modélise des enchaînements d'actions/processus, adapté aux processus métier. |
| 8 | d | Une interface définit un **contrat** (ensemble de méthodes à implémenter) sans fournir de code ni d'état — ce n'est pas une classe abstraite au sens strict (qui peut, elle, avoir une implémentation partielle). |
| 9 | a | Un message **synchrone** bloque l'appelant jusqu'à la réponse : flèche pleine à pointe fermée. Un message asynchrone utilise une pointe ouverte. |
| 10 | b — Diagramme de composants | Représente l'architecture logicielle en modules/composants déployables ou compilables et leurs interfaces ; le diagramme de déploiement, lui, place ces composants sur des nœuds matériels. |

## Partie 2 : Base de données et développement
| # | Réponse | Justification |
|---|---|---|
| 1 | b | Un SGBD gère le stockage, la sécurité, l'intégrité/cohérence et la manipulation (requêtes) des données. |
| 2 | d | Définition même de la clé primaire : identifiant unique de chaque ligne (peut être composite, pas seulement numérique). |
| 3 | c | La clé primaire identifie chaque enregistrement de **sa propre table** ; la clé étrangère référence la clé primaire d'une **autre table**, établissant la relation entre elles. |
| 4 | b — 2NF | La 2ᵉ forme normale élimine les dépendances **partielles** (un attribut non-clé dépendant seulement d'une partie d'une clé composite) ; la 3NF élimine les dépendances **transitives**. |
| 5 | c | `JOIN` combine des lignes de plusieurs tables selon une condition de correspondance (typiquement clé primaire/étrangère). |
| 6 | d — GRANT | Commande SQL de contrôle d'accès (DCL) attribuant des privilèges à un utilisateur. |
| 7 | b — 2NF | *(Question identique à la n°4 dans le document source.)* |
| 8 | b — MySQL | SGBD **relationnel** (tables, SQL) ; MongoDB (documents), Neo4j (graphe) et Cassandra (colonnes) sont des bases **NoSQL**. |
| 9 | b | Un index accélère la recherche/le tri en évitant un parcours complet de la table (« full scan »). |
| 10 | d'un état **cohérent** à un autre état **cohérent** | Propriété *Consistency* d'ACID : une transaction fait toujours passer la base d'un état valide/cohérent (respectant toutes les contraintes) à un autre état valide/cohérent — jamais à un état intermédiaire incohérent visible. |

## Partie 3 : Étude de cas — GDIZ

### 1. Diagramme de cas d'utilisation (synthèse)

Acteurs : `Entreprise`, `Employé` *(rattaché à une Entreprise)*, `Agent GDIZ`.

| Cas d'utilisation | Acteur | Relation |
|---|---|---|
| S'inscrire au système | Entreprise | — |
| Enregistrer une entreprise | Entreprise | `<<include>>` S'inscrire au système |
| Gérer les employés (ajouter/modifier/retirer) | Entreprise | — |
| Soumettre une demande de service | Entreprise | — |
| Consulter l'historique des services | Entreprise | — |
| Traiter une demande | Agent GDIZ | `<<extend>>` Valider la demande **ou** `<<extend>>` Rejeter la demande |
| Mettre à jour le statut d'une demande | Agent GDIZ | `<<include>>` (déclenché automatiquement par « Traiter une demande ») |

### 2. Diagramme de classes (synthèse)

| Classe | Attributs | Association |
|---|---|---|
| `Entreprise` | idEntreprise, nom, secteurActivite, dateInstallation, responsableLegal | `(1,1)—(0,n)` avec `Employé` ; `(1,1)—(0,n)` avec `DemandeService` |
| `Employé` | idEmploye, nom, poste, contact | `#Entreprise` |
| `DemandeService` | idDemande, dateDemande, statut | `#Entreprise` ; `(0,n)—(1,1)` avec `Service` ; `(0,n)—(1,1)` avec `AgentGDIZ` |
| `Service` | idService, typeService, description | — |
| `AgentGDIZ` | idAgent, nom, fonction | `(1,1)—(0,n)` avec `DemandeService` |

**Points clés** :
- Une entreprise possède plusieurs employés `(1,1)—(0,n)`.
- Une entreprise peut soumettre plusieurs demandes `(1,1)—(0,n)`, mais chaque demande concerne
  **un seul** service `(0,n)—(1,1)` côté `Service`.
- Chaque demande est traitée par **un seul** agent GDIZ, mais un agent peut traiter plusieurs
  demandes `(1,1)—(0,n)` côté `AgentGDIZ`.

### 3. Diagramme de séquence — « Soumettre une demande de service »

Participants : `Entreprise` (acteur), `Système` (contrôleur), `:DemandeService` (objet créé),
`AgentGDIZ` (acteur/destinataire de la notification).

```
Entreprise                Système                 :DemandeService            AgentGDIZ
    │  choisir "soumettre    │                            │                      │
    │  une demande" ────────►│                            │                      │
    │                        │  new DemandeService() ─────►                      │
    │                        │◄──── instance créée ────────                      │
    │                        │  enregistrer() ────────────►                      │
    │                        │                            │                      │
    │                        │  notifier(nouvelle demande) ───────────────────────►
    │                        │                            │                      │
    │                        │                            │   valider()/rejeter()│
    │                        │◄───────────────────────────────────────────────────
    │                        │  mettreAJourStatut(statut) ►                      │
    │                        │                            │                      │
    │◄── notification de retour (statut) ──│                                     │
```

**Point clé** : la création de l'objet `DemandeService` et la notification de l'agent sont deux
étapes **synchrones et séquentielles** côté système ; en revanche, la décision de l'agent
(`valider`/`rejeter`) est un événement **différé dans le temps** (l'agent peut traiter la
demande bien après sa soumission) — d'où l'intérêt de bien distinguer, dans une version plus
détaillée du diagramme, un message asynchrone à cet endroit précis.
