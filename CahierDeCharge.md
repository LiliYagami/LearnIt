# Cahier des charges — Rééquilibrage du projet LearnIt

Document de cadrage produit à partir d'une analyse complète du dépôt (arborescence de cours,
application web, archive `Epreuve/`) et de la lecture du document officiel
`Epreuve/PDFs/Rapports/document_31.pdf`. Il découpe en étapes et sous-étapes le travail à mener
pour atteindre l'objectif : **un projet équilibré, sans fichiers redondants ni mal placés, dont
le contenu pédagogique s'appuie sur le référentiel officiel du ministère, et dont l'application
permet de présenter des épreuves / faire passer des tests à partir de ce corpus.**

---

## 0. Constat de départ (chiffré, vérifié le 2026-07-30)

### 0.1 Contenu pédagogique (`00_Accueil` … `07_Cheatsheets`)
- 65 fichiers `.md` référencés au total, **quasiment tous vides (0 octet)**.
- Désynchronisation connue entre `data.js` et le disque (5 fichiers déclarés mais inexistants,
  2 fichiers existants mais non déclarés) — déjà documentée dans `CLAUDE.md`.

### 0.2 Archive `Epreuve/`
| Emplacement | Contenu | Volume |
|---|---|---|
| `G1` … `G25` | Scans/photos de copies et sujets d'examens, non triés | 163 fichiers (135 photos `.jpg`, 26 PDF) |
| `PDFs/` (racine) | PDF nommés par établissement/type d'épreuve (ATO, ESSF, ESEP, examens nationaux…) | 20 PDF |
| `PDFs/Rapports/` | Synthèses déjà produites à partir du corpus brut | 4 fichiers |

- **1 doublon exact confirmé** (même empreinte MD5) : `G24/IMG-20260710-WA0051.jpg` ==
  `G5/IMG-20260710-WA0051.jpg`. D'autres quasi-doublons (rescans du même sujet sous un autre nom)
  sont probables entre `G1…G25` et `PDFs/` racine mais n'ont pas pu être vérifiés (PDF scannés,
  pas de contenu textuel comparable automatiquement).
- Sur les 4 fichiers de `PDFs/Rapports/` :
  - `Cours_Complet_SIL_Officiel.pdf`, `Rapport_Revision_SIL.pdf`, `Rapport_Revision_notions_SIL.pdf`
    contiennent déjà du texte exploitable (couche texte présente) — ce sont des synthèses déjà
    rédigées à partir du corpus brut, alignées sur le référentiel officiel.
  - `document_31.pdf` (24 pages) est un **scan image sans couche texte** ; il a fallu le
    rasteriser page par page (PowerShell + API WinRT `Windows.Data.Pdf`, `pdftotext` seul ne
    donnant rien) pour le lire. C'est le document officiel du ministère (voir § 1).
- Pas de dépôt Git : aucune sécurité contre une suppression accidentelle pendant le nettoyage.

---

## 1. Ce que dit le document officiel (`document_31.pdf`)

Émetteur : **MESRS/DGES/DEPES** (Ministère de l'Enseignement Supérieur — Direction Générale de
l'Enseignement Supérieur — Direction des Examens et Concours), **Sous-commission Système
Informatique et Logiciels (SIL)**. Contenu : rapport de sous-commission, spécimens d'épreuves et
corrigés types, matières à retenir et format.

### 1.1 Table officielle des matières (ECUE) — filière SIL

| Bloc | Code | Intitulé |
|---|---|---|
| Tronc commun (3h) | CE 2101 | Architecture du micro-ordinateur |
| Tronc commun | NEB 2103 | Bureautique (Tableur) |
| Tronc commun | RIM 2144 | Réseaux informatiques et maintenance (TIR1) |
| Spécialité (4h) | ANA 2134 | Analyse informatique (MERISE 2) |
| Spécialité | GLO 2135 | Génie logiciel (UML) |
| Spécialité | SSI 2102 | Systèmes d'information (Bases de données) |
| Spécialité | POO 2135 | Programmation Orientée Objet |
| Spécialité | RSE 2135 | Réseaux et systèmes d'exploitation (Téléinformatique et réseaux) |
| Épreuve Pratique (EPP) | PRF 2142 | Professionnalisation (intro. programmation Web et génie logiciel) |
| EPP | IRX 2134 | Internet et réseaux (Programmation Web 2) |
| EPP | SSI 2134 | Bases de données 2, SQL Serveur |

### 1.2 Format des épreuves
- **Tronc commun** : 3 dossiers indépendants (Architecture / Bureautique / Réseaux).
- **Spécialité** : étude de cas métier globale en 4 dossiers (Modélisation UML → Bases de
  données/SQL → Programmation Orientée Objet → Téléinformatique et Réseaux).
- **EPP** : développement web complet (base MySQL, script `connexion.inc.php`, formulaires
  HTML/PHP en POST, restitution en tableau HTML, navigation par `<frameset>`) — un corrigé type
  complet est fourni dans le document (candidat/inscription/recherche/menu).
- Attentes des correcteurs (reprises dans les rapports de synthèse déjà produits) : rigueur
  syntaxique stricte, double compétence conception/mise en œuvre, précision des calculs réseau.

### 1.3 Correspondance avec l'arborescence LearnIt existante

| Code ministère | Dossier LearnIt actuel |
|---|---|
| CE 2101 | `01_Fondamentaux/Architecture` |
| NEB 2103 | `05_Outils_Methodes/Excel` |
| RIM 2144 | `04_Reseaux_Systemes/Reseaux` |
| ANA 2134 | `01_Fondamentaux/MERISE` |
| GLO 2135 | `01_Fondamentaux/UML` |
| SSI 2102 / SSI 2134 | `03_Donnees/BDD_SSI` + `03_Donnees/SQL` |
| POO 2135 | `02_Programmation/POO` |
| RSE 2135 | `04_Reseaux_Systemes/Systemes` (+ `Linux`) |
| PRF 2142 / IRX 2134 | `02_Programmation/HTML_CSS_Bootstrap` + `02_Programmation/PHP_MySQL` |

→ L'arborescence actuelle est déjà globalement bien alignée sur le référentiel officiel : le
travail est surtout un travail de **remplissage** et de **structuration fine** (dossiers
d'épreuve), pas de refonte de la taxonomie.

---

## 2. Découpage du travail en phases

### Phase 0 — Filet de sécurité (préalable, bloquant) ✅ terminée le 2026-07-30
- [x] 0.1 Initialiser un dépôt Git local (`git init`) et committer l'état actuel tel quel, avant
      toute suppression ou réorganisation. → commit initial `bdb4994`.
- [x] 0.2 Convenir d'une règle simple : un commit par sous-étape ci-dessous, pour pouvoir revenir
      en arrière facilement.

### Phase 1 — Nettoyage et rééquilibrage du dépôt ✅ terminée le 2026-07-31
- [x] 1.1 Corriger les 5 fichiers déclarés dans `data.js` mais absents du disque (créés vides) et
      intégrer les 2 fichiers orphelins (`BDD_SSI/exercices/04_sous_requetes/exo.md` ajouté comme
      `bdd.sub`, `06_Projets/README.md` ajouté comme `proj.readme`) — `data.js` et le disque sont
      de nouveau alignés (vérifié).
- [x] 1.2 Supprimer le doublon confirmé : `G24/IMG-20260710-WA0051.jpg` retiré (numérotation
      cohérente avec la séquence WA0048-52 de `G5`, où le fichier est conservé).
- [x] **Précision utilisateur intégrée** : chaque PDF d'un dossier `G*` est la retranscription
      tapée des photos **de ce même dossier**, pas une source externe — ce n'est donc pas une
      redondance mais une paire source/traité à conserver telle quelle. Revue ligne 1.3
      (ci-dessous) simplifiée en conséquence.
- [x] 1.3 ~~Revue manuelle 20 PDF racine vs 26 PDF de `G1…G25`~~ — sans objet : les PDF de
      `G1…G25` ne sont pas des candidats doublons des PDF racine (ce sont les transcriptions de
      leurs propres photos, confirmé par `pdftotext` : chaque PDF de `G*` contient plusieurs
      milliers d'octets de texte). Seul reste à vérifier : nettoyage des formats intermédiaires
      redondants au sein d'un même dossier — fait pour `G14` (`.html` supprimé, doublon du `.pdf`
      du même dossier). `G21/MANQUE UNE IMAGE.txt` supprimé sur confirmation utilisateur (simple
      note, pas du contenu d'épreuve).
- [x] 1.4 Rôle de chaque sous-dossier de `Epreuve/` clarifié et documenté dans `CLAUDE.md` :
      - `G1…G25` = paires photo(s) + retranscription PDF **de ces mêmes photos** (déjà « traité »).
      - `PDFs/` racine = 19 documents scannés **encore bruts**, sans couche texte (vérifié via
        `pdftotext` : ~0 octet extrait sur chacun) — c'est le vrai reliquat à transcrire.
      - `PDFs/Rapports/` = synthèses déjà rédigées + `document_31.pdf` (rapport officiel
        MESRS/DGES/DEPES, cf §1).
- [x] 1.5 **Tranché le 2026-07-31, décision utilisateur** : suppression directe (pas de remplissage)
      des 4 README scaffold de `06_Projets` (3 à 0 octet, 1 réduit à un titre `# Projet 3 API` sans
      contenu). Section retirée de `data.js` (elle n'avait plus aucun fichier à référencer) et du
      README de synthèse dans `CLAUDE.md`. Les dossiers `Projet_1_Blog_PHP/`, `Projet_2_Gestion_Stock/`,
      `Projet_3_API/` restent sur le disque (vides, non trackés par Git tant que rien n'y est écrit)
      pour accueillir le contenu réel des 3 projets guidés le jour où il sera rédigé.
- [x] 1.6 Mettre à jour `CLAUDE.md` avec les décisions prises (nomenclature `Epreuve/`, état
      post-nettoyage, désync résolue, Git en place).

### Phase 2 — Exploitation du corpus ministériel pour remplir les fiches de cours ✅ terminée le 2026-07-31
- [x] 2.1 Traiter en priorité les 4 fichiers déjà exploitables texte/synthèse
      (`Cours_Complet_SIL_Officiel.pdf`, `Rapport_Revision_SIL.pdf`,
      `Rapport_Revision_notions_SIL.pdf`, `retranscription_epreuves_SIL_p13_20.pdf`) : répartir
      leur contenu déjà rédigé dans les `cours.md` / `exercices/exoN.md` /
      `corrections/exoN_correction.md` correspondants, selon la table de correspondance du § 1.3.
      → **Fait le 2026-07-30** : 8 modules remplis (Architecture, MERISE, UML, BDD_SSI, SQL,
      POO, Réseaux, Excel), tous construits sur le cas d'étude officiel « SNE » du corpus.
- [x] 2.2 Intégrer `document_31.pdf` comme référence normative : la table ECUE (§1.1) et le
      format des épreuves (§1.2) servent de plan-type pour chaque module ; le corrigé EPP fourni
      (inscription/recherche/menu en PHP) peut devenir l'exercice de référence du module
      PHP/MySQL.
      → **Fait le 2026-07-30** : modules `PHP_MySQL` (connexion, inscription, recherche,
      authentification — API modernisée en `mysqli_*`, l'original utilisant `mysql_*` supprimé
      de PHP 7) et `HTML_CSS_Bootstrap` (navigation par cadres) remplis à partir de ce corrigé.
      **Limite assumée** : `HTML_CSS_Bootstrap/exercices/{02_css_flexbox,03_css_grid,04_bootstrap}`
      restent vides — aucun sujet du corpus ne couvre ces techniques (corpus 2017-2022, orienté
      frameset) ; à traiter dans une passe de contenu séparée, hors exploitation du corpus.
- [x] 2.3 Portée revue à la baisse (précision utilisateur, Phase 1) : **les 163 fichiers de
      `G1…G25` sont déjà transcrits** (chaque PDF de groupe = retranscription texte de ses
      propres photos, vérifié). Le vrai reliquat d'OCR ne concernait que les **19 PDF scannés de
      `Epreuve/PDFs/` racine** (confirmé sans couche texte).
      - Outils manquants dans l'environnement actuel : `pdftoppm`/`tesseract`/ImageMagick absents ;
        seul `pdftotext` (mingw64) est disponible et ne fonctionne que sur les PDF qui ont déjà
        une couche texte.
      - Solution de contournement validée dans cette session : rasterisation via PowerShell
        + API WinRT `Windows.Data.Pdf` (fonctionne sans dépendance externe sur Windows), puis
        lecture visuelle page par page — utilisée avec succès pour `document_31.pdf` (24 pages)
        puis pour les 19 PDF restants.
      → **Fait le 2026-07-30** : les 19 PDF (dont 3 bundlant chacun 2 dossiers d'épreuve distincts
      scannés ensemble) ont produit **20 nouveaux dossiers** dans `08_Banque_Epreuves/`,
      enregistrés dans `epreuves.js`. Deux PDF se sont révélés être des doublons d'un contenu déjà
      transcrit (`ESSFtechweb.pdf` ≈ premières pages de `ESSF3.pdf` ; `EXAMEN NATIONAL DE LICENCE
      (SIL) - 4.pdf` = même sujet que `G22`) — ignorés sans nouvelle transcription. Un document
      (`ÉCOLE SUPÉRIEURE SAINTE FÉLICITÉ (ESSF)2.pdf`, questions de conversion de bases 4/5) avait
      un corrigé manuscrit déjà annoté sur le scan ; la méthode a été vérifiée indépendamment et
      6 des 18 questions ne se recoupaient pas avec les options imprimées (numérisation dégradée
      sur les chiffres en indice) — flagué explicitement dans le corrigé plutôt que forcé.
      **Bilan Banque d'épreuves : 20 → 40 sujets** (Tronc Commun 14, Spécialité 14, EPP 12),
      vérifié sans erreur console dans l'app.
- [x] 2.4 Structurer chaque extraction selon le squelette de dossier déjà en place (`cours.md`,
      `exercices/exoN.md`, `exercices/corrections/exoN_correction.md`, `ressources/liens.md`) —
      pas de nouveau format inventé ; `ressources/liens.md` pointe vers les fichiers du dépôt
      (pas de lien externe inventé).

### Phase 3 — Refonte de la couche de données de l'application (le « BDD » applicatif) ✅ pour 3.1-3.4 volet 1 (terminé le 31/07), 3.4 volet 2 en attente

*(Portée clarifiée avec l'utilisateur : il s'agit de la structure de données technique de l'app,
pas du contenu pédagogique SQL/BDD, qui relève de la Phase 2.)*

- [x] 3.1 Limites actuelles de `data.js` identifiées, toutes traitées ci-dessous (3.2/3.3) sauf le
      suivi des résultats de tests, sciemment reporté (3.4) :
      - tableau JS statique édité à la main, sans validation automatique de cohérence avec le
        disque → **fait**, voir 3.3.
      - aucun champ pour rattacher une fiche au référentiel ministère (code ECUE, durée
        d'épreuve, numéro de dossier) → **fait**, voir 3.2.
      - aucun schéma pour un futur type de contenu « épreuve » → **sans objet**, la Phase 4.2 avait
        déjà tranché pour deux arbres séparés plutôt qu'un type fusionné dans `CURRICULUM`.
- [x] 3.2 Étendre le schéma d'entrée — **révisé le 2026-07-31, décision utilisateur** : pas de
      type `epreuve` fusionné dans `CURRICULUM` (ça reviendrait sur le choix de la Phase 4.2 de
      garder deux onglets séparés). À la place : champ optionnel `ecue` sur les **modules** de
      `data.js` qui ont une correspondance officielle vérifiée en §1.3 (11 modules sur 16 —
      `accueil`, `git`, `gl`, `projets`, `cheat` n'ont pas d'équivalent ECUE, laissés tels quels,
      rien d'inventé), affiché en tag à côté du badge module et indexé dans la recherche. Côté
      `epreuves.js`, le numéro de dossier déjà présent en texte libre dans `source` pour les 5
      entrées `essf5_*` (un même PDF ESSF couvrant 5 dossiers/blocs différents) a été structuré en
      champ `dossier`. Pas de champ `ecue` ajouté aux épreuves individuelles : contrairement aux
      modules de cours, assigner un code précis à chacune des 40 épreuves aurait été une
      supposition non vérifiée.
- [x] 3.3 Script de vérification data ↔ disque rendu systématique — **fait le 2026-07-31** :
      `scripts/check-sync.sh` (étend le snippet bash de la Phase 1.1 à `epreuves.js` en plus de
      `data.js`, compare aussi `08_Banque_Epreuves/`, sort avec code non-nul si divergence).
      `CLAUDE.md` mis à jour partout où l'ancien snippet copié-collé était référencé.
- 3.4 (partiel — voir volets ci-dessous) Étendre `Store` pour les résultats de tests — un vrai statut "réussi" ne peut pas
      reposer sur une auto-déclaration de l'utilisateur en regardant le corrigé (pas fiable), il
      faut une composition + correction automatique. Décomposé en deux volets, décision utilisateur
      le 2026-07-31 :
      - [x] **Volet 1 — QCM, correction 100% locale (sans IA ni backend)** — ✅ **terminé le
        2026-07-31** (pilote + 3 lots de suite dans la même session). `Store.get('learnit.qcm')`
        stocke `{ [testId]: { attempts, best: {correct, total, date} } }` dans un 3ᵉ onglet dédié
        **« 🧪 Tests QCM »** (`qcm.js` + section 8 de `script.js`, cohérent avec le choix de la
        Phase 4.2 de garder des vues séparées). Le schéma supporte les réponses multiples
        (`correct` toujours un tableau) — nécessaire, cas rencontrés dans plusieurs sujets sources
        (ex. G3 "XML, JSON", ESSF2025 "4 réponses"). Seuil de réussite par défaut : 50%.
        **Bilan final : 19 tests / 362 questions**, les 15 fichiers QCM de la Banque d'épreuves
        tous structurés (pilote : G13 20Q, G15 23Q, G3 22Q — puis G4 18Q, G10 23Q, G20 20Q,
        TC_architecture_excel_reseaux 12Q/14 (2 questions exclues, options illisibles/coquille du
        scan source), TC_qcm_web_tableur_reseaux 31Q, G7 10Q, Specialite_qcm_uml_bdd_poo_reseaux
        20Q, les 5 dossiers d'ESSF_5_qcm_uml_sql_web_reseaux_ato (85Q au total, répartis sur leurs
        3 blocs officiels comme les entrées correspondantes d'`epreuves.js`), G11 25Q, G16 35Q,
        ESSF_epp_qcm_2025 23Q, et le questionnaire QCM (25Q) d'EPP_qcm_web_php_etudecas_marches_kouande
        — son étude de cas associée reste un exercice ouvert non auto-corrigeable, toujours
        consultable via la Banque d'épreuves). Testé en navigateur à chaque lot : score exact,
        surlignage bonne/mauvaise réponse, badge par test, persistance après rechargement,
        recherche, aucune erreur console.
      - [ ] **Volet 2 — sujets ouverts (UML, SQL, code, calculs réseau)** : toujours en attente.
        Une correction fiable demande un jugement sémantique (IA tierce), donc une clé d'API — qui
        ne peut jamais être posée côté client dans une appli 100% statique sans backend (visible par
        quiconque ouvre les DevTools). Implique un vrai backend/proxy, donc une rupture du principe
        "zéro dépendance" actuel. À trancher consciemment comme une phase à part entière.

### Phase 4 — Module « Épreuves » et amélioration de l'interface ✅ pour l'essentiel, le 2026-07-30

- [x] 4.1 Contenu d'une épreuve défini : `enonce.md` + `corrige.md` par dossier sous
      `08_Banque_Epreuves/`, retranscrits en Markdown à partir des scans (pas de lien PDF brut).
- [x] 4.2 *(révisé pendant la Phase 4, décision utilisateur)* — au lieu d'un type `epreuve` dans
      l'arbre existant, un **second onglet séparé** (« 📝 Banque d'épreuves ») a été créé, avec
      son propre fichier de données (`epreuves.js`, structure `EPREUVES` indépendante de
      `CURRICULUM`) et son propre arbre, regroupé par bloc officiel (Tronc Commun / Spécialité /
      EPP). Voir § 5 pour le détail du choix et les bugs latents corrigés au passage.
- [x] 4.3 Mode « passer un test » implémenté : l'énoncé s'affiche d'abord, un bouton « Afficher
      le corrigé » réverle le corrigé à la demande (pas de minuterie — cf points ouverts, tranché
      en faveur de la simplicité pour ce premier jet).
- [ ] 4.4 Toujours **pas fait** : le lecteur (cours et épreuves) ne sait afficher que du Markdown
      via `fetch()` — les PDF/images bruts de `Epreuve/G*` restent non consultables depuis l'app.
      Sans objet pour les 20 épreuves déjà retranscrites (elles sont en Markdown), mais reste une
      limite si on veut un jour montrer un scan/schéma d'origine directement dans l'app.
- [x] 4.5 Recherche sur l'onglet Épreuves implémentée le 2026-07-30 (devenue utile une fois la
      Banque passée à 40 sujets) : champ `#searchEp` + `filterEpreuves()` dans `script.js`,
      calquée sur `filterTree()` mais simplifiée (un seul niveau bloc → épreuve, pas de
      sous-modules). A révélé un bug CSS latent plus large en le corrigeant : `.leaf{display:flex}`
      écrasait le comportement natif de `[hidden]` (spécificité égale, mais règle d'auteur qui
      l'emporte sur la feuille de style du navigateur), donc masquer une fiche individuelle sans
      masquer tout son module parent ne produisait aucun effet visuel — touchait potentiellement
      aussi la recherche Cours pour un module à correspondance partielle. Corrigé par l'ajout de
      `.leaf[hidden]{display:none}` dans `style.css`. Vérifié en navigateur sur les deux onglets,
      sans erreur console.

---

## 3. Ordre d'exécution recommandé

```
Phase 0 (sécurité git)
   └─▶ Phase 1 (nettoyage dépôt)
          └─▶ Phase 2.1 + 2.2 (exploiter ce qui est déjà lisible/déjà lu)
                 └─▶ Phase 3 (schéma de données étendu)
                        └─▶ Phase 4 (module épreuves + UI, consomme le nouveau schéma)
                               └─▶ Phase 2.3 (OCR du reste du corpus brut, gros volume,
                                    peut avancer en tâche de fond / par lots successifs)
```

## 4. Points ouverts (à trancher avant ou pendant la Phase 4)

- ~~Faut-il conserver les scans bruts de `G1…G25` ?~~ Tranché : oui, ce sont des paires
  source/traité (photo + sa retranscription), pas des brouillons à jeter.
- Pour l'OCR du reliquat réel (19 PDF de `PDFs/` racine, Phase 2.3) : la méthode manuelle
  page-par-page déjà utilisée pour `document_31.pdf` reste réaliste à ce volume — à confirmer
  plutôt que d'installer Tesseract, sauf si le corpus s'agrandit encore.
- ~~Le mode « passer un test » doit-il être chronométré/noté ?~~ Tranché pour ce premier jet :
  non, simple révélation du corrigé à la demande (voir Phase 4.3).

## 5. Bilan de la Banque d'épreuves (2026-07-30, mise à jour après Phase 2.3)

### 5.1 Premier passage — dossiers `G1…G25` (26 fichiers → 20 retranscrits)

- **5 fichiers exclus** de la retranscription car doublons de contenu déjà traité ailleurs :
  `G2`/`G5`/`G14` (doublons de `document_31.pdf`/`retranscription_epreuves_SIL_p13_20.pdf`,
  déjà utilisés en Phase 2), `G9` (énoncé officiel exact du corrigé EPP déjà en place — a servi à
  enrichir `PHP_MySQL/exercices/02_CRUD`), `G12` (doublon de `G6`).
- **20 épreuves retranscrites** (`enonce.md` + `corrige.md` sous `08_Banque_Epreuves/`) : 9 en
  Tronc Commun, 6 en Spécialité, 5 en EPP (dont 2 Laravel, inclus par décision utilisateur malgré
  l'absence de module Laravel dans le cursus actuel).
- **Deux bugs latents du CSS/JS existant corrigés** au passage, révélés par l'ajout du second
  arbre (voir commit dédié) : `.leaf`/`.node` utilisés comme *grid items* sans `min-width:0`
  (empêchait l'ellipsis de fonctionner sur les libellés longs), et plusieurs fonctions de
  `script.js` (`refresh`, `setAll`, `filterTree`, `openFile`) qui utilisaient des sélecteurs
  DOM globaux (`.leaf`, `.node`, `.section`, `.children`) au lieu d'être scopées à `#tree` —
  invisible tant qu'il n'existait qu'un seul arbre sur la page.
- **Incohérences des documents sources signalées dans les corrigés plutôt que masquées** :
  option QCM contradictoire sur le XNOR (`G22`), énoncé incomplet sur la capacité disque
  (`G1`), octet IP invalide (`>255`, `G25`), adresse MAC tronquée et adresses réseau
  incohérentes dans un même exercice (`G25`), schémas absents du texte scanné (`G25`, `G10`).

### 5.2 Deuxième passage — Phase 2.3, PDF bruts de `Epreuve/PDFs/` racine (19 fichiers → 20 nouveaux dossiers)

- **2 fichiers exclus** car doublons confirmés d'un contenu déjà transcrit : `ESSFtechweb.pdf`
  (≈ premières pages de `ESSF3.pdf`) et `EXAMEN NATIONAL DE LICENCE (SIL) - 4.pdf` (même sujet
  que `G22`, vérifié par recoupement textuel sur les 3 premières pages).
- **20 nouveaux dossiers** créés (certains PDF bundlant 2 dossiers d'épreuve distincts scannés
  ensemble, ex. `ESSF3.pdf` → EPP Tech Web + Spécialité Réseaux) : au total **5 en Tronc
  Commun, 8 en Spécialité, 7 en EPP** (des sous-questions d'un même fichier ESSF pouvant être
  réparties sur plusieurs blocs officiels — voir `epreuves.js`, id `essf5_*`, qui référence un
  seul couple de fichiers `enonce.md`/`corrige.md` depuis 5 entrées différentes).
- **Ambiguïté explicitement documentée plutôt que masquée** : `ESSF_numeration_bases_binaire_hexa`
  contenait un corrigé manuscrit déjà annoté sur le scan source ; la méthode a été revérifiée de
  façon indépendante (conversion décimale + opération posée directement en base) et 6 des 18
  questions (calculs en base 4/5 avec opérandes à 3-4 chiffres) ne se recoupaient pas avec les
  options imprimées, très probablement à cause d'une dégradation de la numérisation sur les
  chiffres en indice — signalé question par question dans le corrigé plutôt que forcé.
- **Bilan cumulé Banque d'épreuves : 40 sujets** (Tronc Commun 14, Spécialité 14, EPP 12),
  vérifié dans l'app sans erreur console après ajout des 20 nouvelles entrées à `epreuves.js`.

### 5.3 Troisième passage — 2026-08-06, PDF `Epreuve/PDFs/ADITIONALPDFs/` (7 fichiers → 6 nouveaux sujets + module Excel enrichi)

- **6 sujets de préparation HOREB ACADEMY** (TD1-3 Tronc Commun, TD1-3 Spécialité, session
  d'examen national de juillet 2026) : contrairement aux PDF de `G1…G25` et de `PDFs/` racine,
  ces documents sont des sujets **sans aucun corrigé fourni** (vérifié : aucune occurrence de
  « corrig/solution », les documents se terminent sur « Bonne réflexion » ou le numéro de page).
  Les 6 corrigés ont donc été **rédigés intégralement** (pas de retranscription d'un corrigé
  existant), sur la base des connaissances du domaine (réseaux, architecture, UML/MERISE, SQL,
  POO, Excel), avec le même souci de signaler les incohérences du sujet plutôt que de les
  masquer silencieusement (ex. dossier POO de `Specialite_horeb_td3_qcm` intitulé « JAVA » mais
  portant en réalité sur des notions C++ ; libellé « Class.getInstance() » sans équivalent réel
  en Java, probable confusion avec `Class.newInstance()`). Deux nécessitaient de rasteriser une
  page (schémas réseau non capturés par `pdftotext`) via la méthode WinRT déjà validée en
  Phase 2.3, pour lire les adresses IP exactes des schémas plutôt que de les supposer.
  → **Bilan cumulé Banque d'épreuves : 46 sujets** (Tronc Commun 17, Spécialité 17, EPP 12).
- **Portions QCM des 6 sujets structurées dans `qcm.js`** : `tc_horeb_td1` (50 questions, sujet
  entièrement QCM), `tc_horeb_td2` (35 questions QCM sur les 4 dossiers, le dossier Excel restant
  un exercice ouvert), `tc_horeb_td3` (20 questions QCM sur 2 des 4 dossiers, Excel et Réseaux
  restant des exercices ouverts/calculs VLSM), `specialite_horeb_td3` (48 questions, sujet
  entièrement QCM, dont 2 questions à réponses multiples). → **Bilan cumulé Tests QCM : 23
  tests / 515 questions** (+153 questions sur les 362 précédentes).
- **`exo complet excel.pdf`** : contrairement aux 6 PDF ci-dessus, ce fichier n'est pas un sujet
  d'épreuve mais un **extrait scanné (33 pages, sans couche texte) d'un manuel d'exercices**
  « Tableur Excel — Applications » (éditeur SoftDom), contenant 21 exercices indépendants
  (Application 10 à Application 30 — la numérotation du manuel source démarre avant l'extrait
  fourni). Rasterisé page par page (méthode WinRT) puis transcrit en 4 nouveaux fichiers
  `05_Outils_Methodes/Excel/exercices/exo2.md` à `exo5.md` (le module n'avait jusque-là qu'un
  seul exercice, `exo1.md`). Chaque corrigé donne le **dictionnaire des formules** (et non un
  recalcul manuel de chaque cellule), vérifié contre les valeurs déjà calculées dans le classeur
  scanné quand elles étaient lisibles. **Deux points signalés plutôt que forcés** : (1) App20
  (TRANSFINANCE), la dernière ligne de synthèse (« 2 caissières sous 5 000 000 ») ne se recoupe
  pas avec les totaux visibles sur le scan ; (2) App24, la feuille `PAYE` utilise des matricules
  préfixés `E` alors que la feuille `ENSEIGNANT` de la même application utilise des matricules
  préfixés `M` pour la même liste — incohérence du document source, transcrite telle quelle.
  → Module Excel : 1 → 5 fichiers d'exercices, ~21 nouvelles applications couvrant VPM/VAN/TRI,
  recherches à double entrée (INDEX/EQUIV, RECHERCHEH), barèmes progressifs par tranches, et
  recopie de formules (références relatives/absolues/mixtes).
- Les 6 sujets HOREB + le module Excel ont été vérifiés par contrôles automatisés (`node --check`
  sur les 3 fichiers de données, recoupement programmatique `epreuveRef` ↔ `epreuves.js`, absence
  de doublons d'`id`, existence de tous les fichiers `enonce`/`corrige`/`path` référencés,
  validité des indices `correct[]` de `qcm.js`) plutôt qu'en navigateur : l'extension Chrome
  n'était pas connectée dans cette session pour une vérification visuelle directe.
