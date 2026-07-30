# Corrigé — ESSF, 5 QCM courts

## Dossier 1 — UML
| # | Réponse | Justification |
|---|---|---|
| 1 | C | Le diagramme de séquence montre explicitement l'ordre temporel des messages entre objets. |
| 2 | C | Le diagramme de cas d'utilisation décrit le système du point de vue des attentes de l'utilisateur (acteurs, fonctionnalités). |
| 3 | B | L'héritage/généralisation UML se note par une ligne pleine terminée par un triangle **blanc** (creux), pointant vers la classe parente. |
| 4 | B | Le diagramme d'activités modélise des enchaînements d'actions (flux de contrôle/données), proche d'un algorigramme. |
| 5 | B | UML est une notation de modélisation indépendante du langage de programmation cible. |
| 6 | C | UML sert avant tout à modéliser (structure et comportement) des systèmes logiciels. |
| 7 | C | Le diagramme de classes fige la structure statique (classes, attributs, relations) du système. |
| 8 | C | Un acteur représente toute entité externe (humain ou système) interagissant avec le système modélisé. |
| 9 | B | Le diagramme de séquence modélise précisément l'interaction chronologique entre objets. |
| 10 | B | UML a été conçu pour unifier/standardiser les notations de modélisation logicielle (fusion Booch/OMT/OOSE). |

## Dossier 2 — Requêtes SQL

**Partie A**
| Commande | Fonction |
|---|---|
| a. SELECT | 8. Lire des données |
| b. INSERT | 9. Ajouter de nouvelles données |
| c. UPDATE | 10. Modifier des données existantes |
| d. DELETE | 1. Supprimer des données |
| e. CREATE TABLE | 5. Créer une nouvelle table |
| f. DROP TABLE | 6. Supprimer une table |
| g. WHERE | 3. Ajouter une condition |
| h. JOIN | 7. Combiner des données de plusieurs tables |
| i. GROUP BY | 2. Grouper des lignes par une colonne |
| j. ORDER BY | 4. Trier les résultats |

**Partie B**
| # | Réponse | Justification |
|---|---|---|
| 1 | B — SELECT | Instruction SQL standard de lecture/récupération de données. |
| 2 | C | `WHERE id = 5` cible **uniquement** la ligne dont l'ID vaut 5 ; `DELETE` sans `WHERE` supprimerait tout, mais ici la clause restreint la suppression à cette seule ligne. |
| 3 | C | `WHERE` filtre les lignes selon une ou plusieurs conditions. |
| 4 | D — ORDER BY | Trie le résultat final ; `GROUP BY` regroupe (ne trie pas intrinsèquement). |
| 5 | A | `COUNT(*)` compte le nombre de lignes (donc de commandes) retournées par la requête. |

## Dossier 3 — Technologies web
| # | Réponse | Justification |
|---|---|---|
| 1 | C — HTML | Langage de structuration du contenu d'une page. |
| 2 | B | CSS définit l'apparence visuelle (styles) d'une page HTML. |
| 3 | B | JavaScript s'exécute côté client, dans le moteur du navigateur. |
| 4 | C — PHP | Langage serveur classique pour générer du contenu dynamique (HTML/CSS/JS sont côté client, SVG est un format d'image). |
| 5 | A | `typeof` renvoie toujours une chaîne de caractères (`"string"`, `"number"`, `"object"`, etc.). |
| 6 | A — `addEventListener()` | Méthode standard DOM pour attacher un gestionnaire d'événement à un élément. |
| 7 | B — `function myFunction() {}` | Seule syntaxe valide de déclaration de fonction parmi les propositions. |
| 8 | B | `<main>` délimite le contenu principal, unique, de la page (hors en-tête/navigation/pied de page). |
| 9 | ⚠️ A, avec nuance — voir note | La propriété nommément dédiée à l'animation est `animation` (associée à des règles `@keyframes`) : c'est la réponse la plus rigoureuse à la question posée. *(Le document source comportait des annotations peu claires sur les options C et D ; `transition` anime un changement d'état simple et `transform` applique une transformation statique — aucune des deux n'est, à proprement parler, « la propriété pour créer une animation ».)* |
| 10 | C | `scale()` change la taille (facteur d'échelle) de l'élément — un redimensionnement, pas un déplacement ni un changement de couleur. |

## Dossier 4 — Réseaux informatiques
| # | Réponse | Justification |
|---|---|---|
| 1 | B | Le routeur achemine les paquets **entre réseaux différents** (contrairement au switch, qui opère au sein d'un même réseau local). |
| 2 | C — `255.255.224.0` | `/19` = 16 bits (deux premiers octets) + 3 bits supplémentaires dans le 3ᵉ octet (`11100000` = 224) ⟹ `255.255.224.0`. |
| 3 | C | Définition standard : LAN = réseau local restreint, WAN = réseau étendu (multi-sites, longue distance). |
| 4 | C — Couche 3 (Réseau) | La couche Réseau du modèle OSI gère l'adressage logique et le routage entre réseaux. |
| 5 | A — `/8` | Une adresse de classe A réserve le premier octet au réseau ⟹ masque par défaut `255.0.0.0` = `/8`. |
| 6 | A *(avec réserve)* | Le DNS fait correspondre noms de domaine et adresses IP ; la formulation de l'option (IP → nom) correspond en toute rigueur à la résolution **inverse**, la direction la plus courante étant nom → IP. Réponse retenue faute d'alternative plus pertinente parmi les choix proposés. |
| 7 | B | Le chiffrement rend les données illisibles sans la clé de déchiffrement appropriée, protégeant leur confidentialité. |
| 8 | D — Couche 4 (Transport) | La couche Transport (ex. TCP, via son établissement de connexion en 3 temps) gère l'établissement/la fin de connexion entre processus applicatifs ; la couche Session (5) gère plutôt le dialogue une fois la connexion ouverte. |
| 9 | B — 16 777 214 hôtes | `2²⁴ − 2` (24 bits hôtes disponibles sur un `/8`) = 16 777 214 adresses utilisables. |
| 10 | C — 8 | Masque par défaut classe A = `/8` ; passer à `/11` emprunte `11 − 8 = 3` bits ⟹ `2³ = 8` sous-réseaux. |

## Dossier 5 — ATO / Architecture des ordinateurs
| # | Réponse | Justification |
|---|---|---|
| 1 | B | Le CPU exécute les instructions des programmes (unité de traitement). |
| 2 | B | RAM = mémoire de travail volatile à court terme ; ROM = mémoire non volatile contenant des instructions figées (ex. firmware). |
| 3 | B | Le bus d'adresses transporte les adresses mémoire ciblées par une lecture/écriture (le bus de données transporte les données elles-mêmes). |
| 4 | A | Le SSD (mémoire flash, sans pièce mobile) est nettement plus rapide qu'un HDD (disques rotatifs mécaniques). |
| 5 | B | Le GPU (processeur graphique) est spécialisé dans le calcul et l'affichage graphique. |
| 6 | B | La carte mère interconnecte physiquement et électriquement tous les composants matériels. |
| 7 | B | Principe fondateur de Von Neumann : programme et données partagent la même mémoire. |
| 8 | B | L'alimentation convertit et fournit l'énergie électrique nécessaire à tous les composants. |
| 9 | B — ROM | Le BIOS/firmware est stocké dans une mémoire non volatile (ROM/EEPROM), disponible dès la mise sous tension. |
| 10 | B — Le BIOS | Le BIOS exécute le POST (*Power-On Self-Test*) au démarrage, avant même le chargement du système d'exploitation. |
