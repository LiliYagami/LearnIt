# Corrigé — Spécialité HOREB, TD 3 (19 juillet 2026)

## Dossier 1 : Modélisation UML

| # | Réponse | Justification |
|---|---|---|
| 1 | a — Une opération | En UML, « opération » désigne la spécification abstraite (ce qu'un objet sait faire, telle que déclarée dans la classe) ; « méthode » désigne son implémentation concrète. |
| 2 | b — Découvrir les acteurs et les fonctionnalités du futur logiciel | C'est l'objet même de l'analyse des besoins (phase amont, avant la conception détaillée). |
| 3 | a — Une variable d'instance | Une association de classe se traduit par un champ (référence à l'autre objet) dans la classe Java. |
| 4 | a — Un nom de variable | Le nom de rôle d'une association devient le nom du champ/variable qui porte la référence. |
| 5 | d — Agrégation | Test décisif = indépendance de cycle de vie (voir `01_Fondamentaux/UML/cours.md` §2) : une roue peut exister, être stockée, vendue ou réutilisée indépendamment d'un véhicule précis → agrégation, pas composition. |
| 6 | c — Héritage | Un Bateau est un type particulier de Véhicule (généralisation/spécialisation), pas une relation tout/partie. |
| 7 | b — 0..* | Un client peut n'avoir passé aucune commande, ou en avoir passé plusieurs. |
| 8 | c — Le cas d'utilisation A peut éventuellement avoir besoin du cas d'utilisation B | `extend` va du cas d'utilisation optionnel (B, l'extension) vers le cas de base (A) : à un point d'extension de A, B est déclenché **sous condition**. |
| 9 | b — Le cas d'utilisation A a toujours besoin du cas d'utilisation B | `include` relie systématiquement (sans condition) le cas de base (A) vers le sous-comportement obligatoire (B). |
| 10 | a, c, e | Les 3 familles réelles de diagrammes UML 2 : **structure/statiques** (a), **comportement** (c), dont une sous-famille est les **diagrammes d'interaction/dynamiques** (e). « Diagrammes d'implémentation » (b) est une appellation UML 1.x obsolète (fusionnée dans « structure » en UML 2), et « diagrammes de déploiement » (d) est un **type** de diagramme structurel précis, pas une catégorie. |
| 11 | c — Object Management Group | L'OMG maintient et publie les spécifications UML depuis son adoption en 1997. |
| 12 | c — Héritage | `Peintre` et `Chanteur` sont deux spécialisations de l'acteur générique `Artiste` (généralisation d'acteurs, cas classique en diagramme de cas d'utilisation). |

## Dossier 2 : Base de données

| # | Réponse | Justification |
|---|---|---|
| 1 | c — Recense les règles de gestion | Niveau conceptuel (MCD) = règles de gestion ; niveau organisationnel = règles d'organisation ; niveau physique = architecture/SGBD. |
| 2 | a | **Fausse** : en MERISE, une propriété doit apparaître **une seule fois** dans le modèle (règle de non-redondance) — la retrouver à plusieurs endroits est justement l'erreur classique à corriger lors de l'épuration du dictionnaire des données. (b), (c) et (d) sont vraies : une relation peut bien être n-aire, un identifiant identifie bien un objet de façon unique, et la dimension/degré d'une relation est bien son nombre d'objets participants. |
| 3 | c — `select * from PRODUITS` | Sélectionne toutes les colonnes et toutes les lignes, sans filtre ni restriction — exactement ce qui est demandé. |
| 4 | c — Permet d'avoir le nombre d'agents par tranche d'âge *(avec réserve)* | `GROUP BY age` regroupe les agents de plus de 10 ans par valeur d'âge, `count(*)` compte chaque groupe. **Réserve technique** : `nom` apparaît dans le `SELECT` sans être dans le `GROUP BY` ni agrégé — en SQL strict (`ONLY_FULL_GROUP_BY` sous MySQL, PostgreSQL...) cette requête est rejetée ; elle ne « fonctionne » telle quelle que sous un mode SQL permissif. |
| 5 | b — Des appels réseau | Le client MySQL communique avec le serveur via le protocole fil MySQL, au-dessus de sockets réseau (TCP/IP ou socket Unix) ; SQL est le langage véhiculé, pas le mécanisme de transport. |
| 6 | a — USE | `USE nom_base;` sélectionne la base par défaut de la session. |
| 7 | a — SHOW TABLES | Commande standard MySQL pour lister les tables de la base courante. |
| 8 | d — `1994-12-08` | Format ISO 8601 (`AAAA-MM-JJ`), format de date standard/portable en SQL. |

**Exercice — chaîne hôtelière**

| # | Réponse | Justification |
|---|---|---|
| 9 | a et b | Deux écritures valides et équivalentes : (a) contrainte `FOREIGN KEY` déclarée séparément au niveau table, (b) raccourci `REFERENCES CLIENT` au niveau colonne. (c) utilise `integer(5)`/`Datetime(10)`, syntaxe non standard (dépendante du SGBD, et `Datetime(10)` dépasse la précision maximale usuelle). (d) est un **véritable** erreur de syntaxe : `FOREIGN KEY` ne peut pas être utilisé comme mot-clé au niveau colonne devant `REFERENCES` (seul `REFERENCES` seul y est valide). |
| 10 | d | Version sans ambiguïté : `HOTEL.Hotel_ID` est qualifié explicitement. (a) porte la **même logique correcte** (filtrer `Type_Chambre` dans le `WHERE` avant regroupement) mais son `GROUP BY Hotel_ID` **non qualifié** est ambigu puisque `Hotel_ID` existe à la fois dans `CHAMBRE` et `HOTEL` — risque d'erreur selon le SGBD. (b) est invalide : `Count(*)` ne peut pas apparaître dans un `WHERE` (les agrégats ne sont autorisés qu'après le `GROUP BY`, dans `HAVING`/`SELECT`). (c) fonctionne aussi (regroupement plus fin par `Type_Chambre` en plus, filtré ensuite dans `HAVING`) mais est inutilement complexe par rapport à (d). |
| 11 | c | Sous-requête correctement réduite à une seule colonne (`SELECT DISTINCT Client_ID`), compatible avec `NOT IN`. (a) est invalide : `SELECT *` dans un `NOT IN` (qui attend une seule colonne) est une erreur de syntaxe. (b) a une logique fausse : elle renvoie tout client ayant **au moins une** réservation hors Parakou, même s'il a **aussi** réservé à Parakou — ce n'est pas « n'a jamais réservé à Parakou ». |
| 12 | a et d | Deux écritures identiques (seule la notation du paramètre change : `'X'` vs `[Identifiant hôtel]`), correctes et directes. (b) a un défaut : si l'hôtel n'a **aucune** chambre climatisée, `GROUP BY`/`HAVING` ne renvoie **aucune ligne** au lieu d'un `0` explicite (contrairement à `COUNT(*)` simple sur un `WHERE`, qui renvoie toujours une ligne, éventuellement à 0). (c) contient un point-virgule placé au milieu de la requête (`HAVING Type_Chambre='Climatisé'; AND Hotel_ID=...`), ce qui la coupe en deux instructions invalides. |

## Dossier 3 : Programmation Orientée Objet

*Rappel : questions 1 à 6 = C++ malgré l'intitulé « JAVA » du dossier source (incohérence du
document original, non corrigée silencieusement).*

| # | Réponse | Justification |
|---|---|---|
| 1 | e — `int & b = a;` | Une référence C++ doit être initialisée avec une **lvalue existante** du bon type. `a` est un `int` existant : valide. `7` et `&7` sont des expressions temporaires/invalides pour ce contexte, `NULL` n'est pas une lvalue `int`, et `*a` ne compile pas (`a` n'est pas un pointeur). |
| 2 | b — Affiche la valeur 5 *(avec réserve)* | `f()` retourne une **référence vers une variable locale** détruite à la sortie de la fonction : c'est un comportement indéfini en C++ (référence pendante). En pratique, sur la plupart des compilateurs sans optimisation agressive, la mémoire de pile n'est pas immédiatement écrasée et `5` s'affiche souvent — mais ce n'est pas garanti par la norme. Aucune des options ne décrit correctement « comportement indéfini », b) est la réponse pédagogique attendue. |
| 3 | a — Un pointeur | `this` est un pointeur constant (`ClasseX* const`) vers l'objet courant — pas une référence. |
| 4 | a — Abstraite | Une classe qui n'implémente pas (au moins) une méthode virtuelle pure héritée reste abstraite : elle ne peut pas être instanciée directement. |
| 5 | *(aucune option rigoureusement correcte — voir note)* | Le comportement standard C++ est l'appel de **`std::terminate()`** (qui appelle `std::abort()` par défaut) lorsqu'une exception n'est capturée par aucun `catch`. L'option (d) mentionne `std::terminate` mais l'associe à une fonction `std::catch` qui n'existe pas — probable erreur de transcription du document source. Retenir la règle réelle plutôt que l'une des options proposées. |
| 6 | c — Attrape n'importe quelle exception | `catch (...)` est le gestionnaire générique qui capture tout type d'exception levée, quel qu'il soit. |
| 7 | b — Non | En Java, seule la dimension la **plus à gauche** peut être laissée non spécifiée dans un `new` de tableau multidimensionnel (`new int[3][]` est valide) ; laisser la première dimension vide alors que la seconde est précisée (`new int[][2]`) est une erreur de compilation. |
| 8 | c — `javax.naming` | Java Naming and Directory Interface : package standard `javax.naming` (et ses sous-packages `javax.naming.directory`, etc.). `javax.jndi` n'existe pas. |
| 9 | c — 4 - 8 - 12 | `++a` : `a` passe de 3 à 4 (pré-incrément, valeur utilisée = 4). `++b` : `b` passe de 7 à 8 (valeur utilisée = 8). `res = 4 + 8 = 12`. |
| 10 | c — 4 octets | `float` = simple précision IEEE 754, 32 bits = 4 octets, aussi bien en Java qu'en C++. |
| 11 | b — Elle a la même fonctionnalité que l'opérateur `new` *(avec réserve de nom)* | `java.lang.Class` n'a pas de méthode `getInstance()` : il s'agit très probablement de `Class.newInstance()` (dépréciée depuis Java 9 au profit de `getDeclaredConstructor().newInstance()`), qui instancie un objet via son constructeur sans argument, exactement comme `new` — décalage de nom probable dans le document source. |
| 12 | a — Classe | `java.lang.Exception` est une classe concrète (instanciable), sous-classe de `Throwable` — ni une interface, ni une classe abstraite. |

## Dossier 4 : Réseaux informatiques

| # | Réponse | Justification |
|---|---|---|
| 1 | e — 172.16.10.17 à 172.16.10.30 | `/28` (masque `.240`) = blocs de 16 ; `.22` est dans le bloc `16–31` ⟹ réseau `.16`, diffusion `.31`, plage utilisable `.17`–`.30` (la diffusion `.31` n'est pas une adresse d'hôte, ce qui élimine l'option d). |
| 2 | d — Physique | Le hub est un simple répéteur électrique multi-ports, sans intelligence de couche 2 (contrairement au switch) : couche 1 (Physique). *(L'option « e. Application », dupliquée avec l'option c dans le document source, est une coquille de transcription.)* |
| 3 | d — `-m conntrack --ctstate RELATED,ESTABLISHED` | Syntaxe réelle du module `conntrack` d'iptables pour n'autoriser que le trafic déjà lié à une connexion établie (pare-feu à états). |
| 4 | d — SNMP | Simple Network Management Protocol : protocole de **supervision** réseau, pas de routage (contrairement à BGP, OSPF, RIP). |
| 5 | d — De localiser géographiquement un ordinateur | Le DNS résout des noms ↔ adresses IP et indique les serveurs de mail (enregistrements MX), mais ne donne aucune information de géolocalisation physique. |
| 6 | b — 180.35.143.255 | `/20` (masque `.240.0`) = blocs de 16 sur le 3ᵉ octet ; `128` est déjà un multiple de 16 ⟹ réseau `180.35.128.0`, diffusion `180.35.143.255`. |
| 7 | c — 150.56.176.0 | `/20` = blocs de 16 sur le 3ᵉ octet ; `188` tombe dans le bloc `176–191` ⟹ réseau `150.56.176.0`. |
| 8 | a — Cyclic Redundancy Check | Contrôle de redondance cyclique, technique de détection d'erreur par calcul polynomial. |
| 9 | d — Toutes les réponses sont vraies | Ethernet, PPP (Point-to-Point Protocol) et HDLC sont chacun des protocoles de couche 2 (liaison de données). |
| 10 | c — CSMA/CD et CSMA/CA | CSMA/CD (détection de collision, Ethernet filaire) et CSMA/CA (évitement de collision, Wi-Fi) sont les deux variantes usuelles d'accès multiple par écoute de porteuse. |
| 11 | c — Packets | Le paquet est l'unité de données de la couche réseau (couche 3, IP) — bits = couche physique, frames = couche liaison de données. |
| 12 | b — Un numéro court de VC | Après établissement du circuit virtuel (ex. Frame Relay, ATM, MPLS), chaque paquet ne porte plus les adresses complètes source/destination mais un identifiant court de circuit (VC), ce qui réduit l'en-tête. |
