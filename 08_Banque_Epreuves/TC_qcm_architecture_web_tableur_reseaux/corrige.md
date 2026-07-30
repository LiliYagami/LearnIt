# Corrigé — QCM Tronc Commun (Architecture, Web, Tableur, Réseaux)

## Dossier 1 : Architecture et technologie des ordinateurs
| # | Réponse | Justification |
|---|---|---|
| 1 | c | Le bus de données transporte les données échangées entre le CPU, la mémoire et les périphériques (le bus d'adresses et le bus de contrôle ont des rôles distincts). |
| 2 | a — EEPROM | *Electrically Erasable Programmable ROM* : non volatile, et effaçable/reprogrammable électriquement (contrairement à une ROM classique gravée une fois). |
| 3 | d | Principe fondamental de l'architecture de Von Neumann : programme **et** données partagent la même mémoire centrale (contrairement à l'architecture Harvard qui les sépare). |
| 4 | c — Bits par seconde (bps) | Unité standard de débit d'un bus ou d'une liaison de données. |
| 5 | b | Les registres sont intégrés au processeur : accès quasi instantané, mais capacité minime (quelques octets). |
| 6 | b | La RAM perd son contenu dès que l'alimentation électrique est coupée — c'est la définition même de la volatilité. |
| 7 | b | L'horloge interne cadence le rythme d'exécution des instructions (fréquence en Hz/GHz). |
| 8 | d — Disque dur | Une mémoire de masse stocke durablement de grands volumes de données ; clavier/écran/imprimante sont des périphériques d'E/S, pas de stockage. |
| 9 | b | Le pipeline découpe l'exécution des instructions en étages traités en parallèle (chevauchement), augmentant le débit d'instructions sans changer la fréquence. |
| 10 | b — SRAM | La SRAM (mémoire cache) est plus rapide que la DRAM (RAM principale), elle-même plus rapide que les mémoires de masse (SSD, Flash). |

## Dossier 2 : Langages web et développement
| # | Réponse | Justification |
|---|---|---|
| 1 | c — JavaScript | Seul langage de cette liste exécuté directement dans le navigateur (côté client) ; PHP/SQL/Python sont côté serveur. |
| 2 | d — `<img>` | Balise HTML standard d'insertion d'image (auto-fermante, attribut `src`). |
| 3 | b — HTTP | *HyperText Transfer Protocol*, protocole de transfert des pages web. |
| 4 | b | `<head>` contient les métadonnées, liens vers feuilles de style et scripts — le contenu visible se trouve dans `<body>`. |
| 5 | a — `#id` | En CSS, `#` cible un identifiant unique, `.` cible une classe. |
| 6 | d — `href` | *Hypertext REFerence*, définit l'URL de destination du lien. |
| 7 | d — PHP | Langage serveur qui génère dynamiquement le HTML avant envoi au navigateur. |
| 8 | b | `display: flex` active le modèle de mise en page Flexbox, adapté aux interfaces responsives. |
| 9 | b | CSS définit l'apparence (styles, mise en page) ; HTML structure le contenu, JavaScript gère l'interactivité. |

## Dossier 3 : Tableur
| # | Réponse | Justification |
|---|---|---|
| 1 | c | `AVERAGE` (= `MOYENNE` en français) calcule la moyenne arithmétique de la plage. |
| 2 | c | `CONCAT`/`CONCATENER` assemble plusieurs valeurs textuelles en une seule chaîne. |
| 3 | b | Une série de données regroupe l'ensemble des cellules représentant une même catégorie/variable tracée sur le graphique. |
| 4 | a | `VLOOKUP`/`RECHERCHEV` cherche une valeur dans la **première colonne** de la plage et renvoie la valeur de la colonne indiquée (ici la 2ᵉ) sur la même ligne. |
| 5 | b | Description générale de `RECHERCHEV` : recherche verticale dans la première colonne, retour d'une valeur associée. |
| 6 | c | Un tableau croisé dynamique (TCD) synthétise, regroupe et analyse de grands volumes de données selon plusieurs axes. |

## Dossier 4 : Réseaux informatiques
| # | Réponse | Justification |
|---|---|---|
| 1 | b — `ls -l` | Affiche la liste détaillée d'un répertoire, incluant les permissions (droits `rwx`), propriétaire, taille, date. |
| 2 | c — DDoS | *Distributed Denial of Service* : sature un serveur de requêtes pour le rendre indisponible. |
| 3 | c — SMTP | *Simple Mail Transfer Protocol*, protocole d'envoi des e-mails. |
| 4 | c | Un mot de passe robuste combine lettres (majuscules/minuscules), chiffres et symboles pour résister aux attaques par force brute. |
| 5 | b — `/etc/passwd` | Fichier système Linux listant les comptes utilisateurs (le fichier `/etc/shadow` stocke séparément les mots de passe chiffrés). |
| 6 | b — `172.16.5.10` | Appartient à la plage privée `172.16.0.0` – `172.31.255.255` (RFC 1918) ; les trois autres sont des adresses publiques. |
