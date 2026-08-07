# 📚 CLAUDE.md — Guide LearnIt

Ce fichier guide Claude Code pour travailler efficacement sur ce projet.

---

## 🎯 Vue d'ensemble du projet

**LearnIt** est un cahier de révision personnel pour un cursus informatique (BTS SIO / Licence Pro) en **français**.

### Domaines couverts
- **Fondamentaux** : Architecture, MERISE, UML
- **Programmation** : HTML/CSS/Bootstrap, PHP/MySQL, OOP
- **Données** : SQL, Bases de données, Gestion SSI
- **Systèmes** : Linux, Réseaux, Git
- **Outils** : Excel, Génie logiciel, Méthodologies
- **Projets** : 3 projets guidés (Blog PHP, Gestion Stock, API)
- **Examens** : Banque de 46 épreuves (onglet dédié) + Tests QCM auto-corrigés (23 tests / 515 questions, voir §3.4 du `CahierDeCharge.md`)

### Nature du projet
- ✅ **Contenu-d'abord** : 90% Markdown (cours, exercices, corrections)
- ✅ **Petit app web vanilla** : Navigateur + suivi de progression personnalisé
- ✅ **Zéro dépendance** : HTML/CSS/JS pur, aucun framework
- ✅ **À servir en HTTP** : Pas de `file://` (limitations fetch navigateur)

**Ce n'est PAS** un projet logiciel classique — c'est une base de connaissances structurée avec une UI de navigation.

---

## ⚠️ **ÉTAT ACTUEL DU CONTENU** (vérifié, pas supposé)

Le contenu est **très majoritairement à l'état de squelette** :
- Sur 65 fichiers `.md` référencés (hors `Epreuve/`), la **quasi-totalité sont vides** (0 octet)
- Seuls quelques fichiers portent du texte : `ARBRES.txt`, README de `00_Accueil/`. Les README
  vides de `06_Projets/` (3 à 0 octet + 1 réduit à un titre) ont été supprimés le 2026-07-31
  (décision utilisateur, cf `CahierDeCharge.md` §1.5) — la section n'est plus déclarée dans
  `data.js` ; à recréer quand le contenu des 3 projets guidés sera réellement écrit

### ⚡ **Action importante avant toute intervention**

**Ne JAMAIS supposer** qu'un `cours.md` existant contient de la matière. Toujours vérifier sa taille avant de décider s'il faut l'« enrichir » ou l'écrire de zéro.

---

## 🚀 Lancer l'app

### Option 1 : Script Windows (recommandé)
```
Double-cliquez : lancer.bat
```
Lance automatiquement un serveur HTTP et ouvre http://localhost:8000 dans le navigateur.

### Option 2 : Ligne de commande
```bash
python -m http.server 8000
# Puis ouvrez : http://localhost:8000
```

### Vérifier les modifs
- Édition `script.js` / `style.css` / `index.html` → **rechargez la page** dans le navigateur
- Aucun build, aucun transpile → le JS s'exécute tel quel
- Les modifs `.md` ne nécessitent pas de redémarrage (fetch à chaque clic)

---

## 🏗️ Architecture de l'app

### Fichiers clés

| Fichier | Rôle | À savoir |
|---------|------|----------|
| **`data.js`** | **Source de vérité du cursus** — Array `CURRICULUM` qui pilote l'onglet Cours | Tout nouveau fichier cours/exo doit y être déclaré ou il sera invisible |
| **`epreuves.js`** | Array `EPREUVES` — Banque d'épreuves, regroupée par bloc officiel | Indépendant de `data.js` (deux onglets séparés, décision Phase 4.2) |
| **`qcm.js`** | Array `QCM_TESTS` — Tests QCM auto-corrigés localement | Sous-ensemble structuré (question/options/bonne(s) réponse(s)) de certaines épreuves de `epreuves.js` ; 23 tests/515 questions, voir `CahierDeCharge.md` §3.4 |
| **`script.js`** | Logique complète : storage, tree, progression, reader, Markdown, search, épreuves, QCM | Un seul fichier, 9 sections numérotées — **aucune lib externe** |
| **`index.html`** | Structure HTML (3 onglets : Cours / Banque d'épreuves / Tests QCM) | Simple : charge data.js/epreuves.js/qcm.js puis script.js via `<script>` tags |
| **`style.css`** | Thème et mise en page | CSS pur, aucun framework (pas de Bootstrap, Tailwind, etc.) |
| **`lancer.bat`** | Script de démarrage Windows | Lance `python -m http.server 8000` |
| **`scripts/check-sync.sh`** | Vérif automatique data.js/epreuves.js ↔ disque | Voir section synchronisation plus haut |
| **`ARBRES.txt`** | Notes brutes de travail (mind-map MERISE, etc.) | Non consommé par l'app — archive personnelle uniquement |

### Organisation logique de script.js (9 sections numérotées)

1. **Stockage** — `Store` wraps `localStorage` (fallback mémoire pour navigation privée)
   - `learnit.done` — fichiers cochés ✓ · `learnit.open` — nœuds ouverts · `learnit.last` — dernier
     fichier consulté · `learnit.qcm` — meilleur score + nombre d'essais par test QCM

2. **Arbre** — Construit la sidebar Cours depuis `CURRICULUM`
   - Crée `INDEX` pour lookup O(1) par id
   - Rend les nœuds interactifs

3. **Progression** — Gestion des checkbox et badges (onglet Cours)
   - État par fichier id
   - Rollup par module/section
   - Progress bar globale

4. **Lecteur** — Charge et affiche les fichiers Markdown
   - Fonction `openFile(id)` — fetch + rendu

5. **Markdown** — Parseur maison `mdToHtml()`
   - **Syntaxes supportées** : headings, listes, tableaux, code fences, blockquotes, checkboxes, emphasis/links
   - ⚠️ **Pas de lib externe** — étendre veut dire éditer cette fonction directement

6. **Recherche** — Filtre l'arbre Cours en temps réel par label + chemin (+ code ECUE du module)
   - `clearNoResult()`/`showNoResult()` : helpers partagés avec les recherches Épreuves et QCM

7. **Banque d'épreuves** — Arbre séparé (par bloc officiel), lecteur énoncé → corrigé à la demande

8. **Tests QCM** — Arbre par bloc (sous-ensemble de `QCM_TESTS`), formulaire de réponses
   (radio pour réponse unique, checkbox si `correct.length > 1`), correction locale
   (`gradeQcm()` compare les ensembles de réponses cochées à `correct`), score + badge par test
   sauvegardés dans `Store` (`learnit.qcm`)

9. **Init** — `switchTab()` bascule entre les 3 vues via la table `TAB_VIEWS`, câblage des
   écouteurs d'événements au chargement

---

## 📁 Structure des dossiers

```
LearnIt/
├── index.html, script.js, style.css              → L'app
├── data.js, epreuves.js, qcm.js                  → Les 3 sources de données (Cours / Banque / QCM)
├── lancer.bat                                    → Démarrage Windows
├── scripts/check-sync.sh                         → Vérif automatique data.js/epreuves.js ↔ disque
├── CLAUDE.md                                     → Ce fichier
├── CahierDeCharge.md                             → Feuille de route du rééquilibrage du projet
├── ARBRES.txt                                    → Notes personnelles (archive)
│
├── 00_Accueil/                                   → Page d'accueil
├── 01_Fondamentaux/        → Architecture, MERISE, UML
├── 02_Programmation/       → HTML_CSS_Bootstrap, PHP_MySQL, POO
├── 03_Donnees/             → BDD_SSI, SQL
├── 04_Reseaux_Systemes/    → Reseaux, Systemes, Linux
├── 05_Outils_Methodes/     → Git, Excel, Genie_Logiciel
├── 06_Projets/             → vide (scaffolds supprimés le 2026-07-31, non déclaré dans data.js —
│                              à recréer quand le contenu des 3 projets guidés sera écrit)
├── 07_Cheatsheets/         → Aide-mémoire
│   (chaque sujet ci-dessus suit le même squelette :
│    cours.md + exercices/exoN.md + exercices/corrections/exoN_correction.md + ressources/liens.md)
│
└── Epreuve/                                      → Archive d'examens (PAS wiré dans data.js)
    ├── G1/ … G25/    → 1 dossier par copie/sujet collecté : photos `IMG-*.jpg` + un PDF qui est
    │                   la RETRANSCRIPTION tapée de CES MÊMES photos (paire source/traité, pas
    │                   des doublons — ne pas en supprimer un en pensant que l'autre suffit)
    ├── PDFs/         → Documents scannés originaux, PAS ENCORE retranscrits (vérifié : aucune
    │                   couche texte via `pdftotext`, sauf `retranscription_epreuves_SIL_p13_20.pdf`)
    ├── PDFs/ADITIONALPDFs/ → 7 PDF ajoutés le 2026-08-06 (6 sujets HOREB ACADEMY, déjà retranscrits
    │                   dans `08_Banque_Epreuves/*_horeb_*` + `exo complet excel.pdf`, manuel
    │                   SoftDom 33p scanné, retranscrit dans `05_Outils_Methodes/Excel/exercices/
    │                   exo2.md` à `exo5.md` — voir CahierDeCharge.md §6)
    └── PDFs/Rapports/→ Synthèses déjà rédigées à partir du corpus (Cours_Complet_SIL_Officiel.pdf,
                        Rapport_Revision_SIL.pdf, Rapport_Revision_notions_SIL.pdf) + document_31.pdf
                        (le rapport officiel MESRS/DGES/DEPES, scan 24p sans texte — voir CahierDeCharge.md)
```

---

## 🔗 Synchronisation entre `data.js` et le disque

✅ **Remise à plat effectuée le 2026-07-30** (Phase 1 du `CahierDeCharge.md`) : les 5 fichiers
déclarés dans `data.js` mais absents du disque ont été créés (vides), et les 2 fichiers présents
sur le disque mais absents de `CURRICULUM` (`BDD_SSI/exercices/04_sous_requetes/exo.md` et
`06_Projets/README.md`) ont été ajoutés à `data.js`. Les deux ensembles sont alignés — mais cette
synchronisation est **manuelle et donc fragile** : revérifie-la à chaque ajout/renommage de fiche
avec le script ci-dessous, pour ne pas laisser la dérive revenir.

### 🔍 Vérifier avant tout changement

Avant d'ajouter/déplacer/renommer un fichier, lance le script de synchronisation (compare `data.js`
**et** `epreuves.js` avec les `.md` réellement présents sur le disque, cours comme
`08_Banque_Epreuves/`) :

```bash
bash scripts/check-sync.sh
```

Sort avec un code non-nul et détaille les divergences s'il y en a (déclaré mais absent du disque,
ou présent sur le disque mais non déclaré). **Un résultat non vide = une fiche invisible ou cassée
dans l'app.** Corrigez avant de continuer.

---

## ⚡ Conventions de travail

### ✍️ Ajouter un nouveau cours/exercice

**Étape 1** : Créer le fichier et les dossiers
```
01_Fondamentaux/monsujet/cours.md
01_Fondamentaux/monsujet/exercices/exo1.md
01_Fondamentaux/monsujet/exercices/corrections/exo1_correction.md
```

**Étape 2** : Déclarer dans `data.js` (important !)
```javascript
{
  id: "fondamentaux_monsujet",
  label: "Mon Sujet",
  type: "section",    // ou "file" si c'est une seule fiche
  path: "01_Fondamentaux/monsujet"
}
```

**Étape 3** : Vérifier la synchronisation avec `bash scripts/check-sync.sh` (voir plus haut)

**Étape 4** : Recharger l'app → le fichier apparaît dans le sidebar

### 🇫🇷 Langue et encodage

- **Toutes les UI strings** en **français**
- **Tous les fichiers `.md`** en **français**
- **Commentaires de code** : préférer français pour cohérence
- ⚠️ **Noms de fichiers/dossiers** : ASCII uniquement (pas d'accents), ex. `Corrige.md` pas `Corrigé.md`
- ✅ **Labels dans `data.js`** : accents OK, ex. `label: "Corrigé"`

**Pourquoi ?** Éviter les problèmes d'encodage de chemin sur Windows/Linux.

### 💾 Stockage de progression

- État cochage sauvegardé en `localStorage`
- Survit aux rechargements
- Fallback mémoire automatique en navigation privée (pas d'erreur, juste volatile)

### 🔍 Recherche

Utilise le texte dans le sidebar (label + path + contenu du fichier `.md`). Filtre en direct sans rechargement server-side.

### 📝 Syntaxe Markdown supportée

```markdown
# Heading 1
## Heading 2
### Heading 3

- Listes à puces
  - Imbriquées
    - Niveau 3

1. Listes numérotées
2. Continuer

**gras** / *italique* / `code inline`

[lien](url)

```javascript
Bloc de code (fenced) — tout langage
```

```sql
SELECT * FROM table;
```

| Colonne 1 | Colonne 2 |
|-----------|-----------|
| Ligne 1   | Data      |

> Citation ou blockquote
> Peut s'étendre sur plusieurs lignes

- [ ] Checkbox non cochée
- [x] Checkbox cochée
```

---

## 🛠️ Tâches courantes

| Besoin | Action | Notes |
|--------|--------|-------|
| **Lancer l'app** | `lancer.bat` ou `python -m http.server 8000` | Ouvrir http://localhost:8000 |
| **Ajouter un fichier .md** | 1. Créer le fichier 2. Déclarer dans `data.js` 3. Vérifier sync | Sinon invisible dans l'app |
| **Modifier le style** | Éditer `style.css` → recharger navigateur | CSS pur, pas de build |
| **Modifier la logique UI** | Éditer `script.js` → recharger navigateur | 6 sections numérotées — voir header du fichier |
| **Ajouter une syntaxe Markdown** | Éditer fonction `mdToHtml()` dans `script.js` section 5 | Pas de lib externe — code le rendu soi-même |
| **Tester le Markdown** | Prévisualiser directement dans l'app (aucun outil externe) | La meilleure vérification |
| **Corriger la grammaire** | Éditer le `.md` → recharger la page → la modif apparaît | Fetch à chaque lecture de fiche |

---

## ⚠️ Pièges courants

| Piège | Symptôme | Solution |
|------|----------|----------|
| **Nouveau fichier invisible dans l'app** | Le fichier existe sur disque mais n'apparaît pas dans sidebar | **Déclaré dans `data.js` ?** Vérifier `id`, `type` et `path` |
| **Fetch échoue (`localhost/file.md`)** | Erreur CORS ou fichier non trouvé | **Servir en HTTP** (`python -m http.server`) — `file://` bloque fetch |
| **Progression ne sauvegarde pas** | Checkbox se réinitialise après rechargement | `localStorage` bloqué en nav privée → fallback mémoire (prévu, normal) |
| **Markdown ne rend pas** | Syntaxe affichée textuellement au lieu d'être formattée | Syntaxe non supportée ? Voir liste ci-dessus. Ou éditer `mdToHtml()` section 5 |
| **Chemin relatif dans data.js cassé** | Fichier référencé mais introuvable au chargement | Vérifier orthographe exacte du chemin (`path:`) — majuscules/minuscules comptent |
| **Recherche lente** | Le filtre s'affiche avec délai | Normal si beaucoup de fichiers — déjà optimisé en O(n), mais prévisible |
| **ASCII vs accents dans noms de fichiers** | Chemin cassé sous Windows ou problème sync | **Noms de dossiers/fichiers : ASCII** (`cours.md`, pas `courS.md`). **Labels dans data.js : accents OK** |

---

## 🎓 Stratégie pour Claude Code

Quand vous posez une question à Claude Code sur LearnIt :

### **Avant de demander**
1. **Contexte structure** → Examinez `data.js` (la carte du projet)
2. **Contexte contenu** → Lisez les fichiers `.md` pertinents (vérifiez qu'ils ne sont pas vides!)
3. **Logique UI/UX** → Regardez les sections 1-6 de `script.js`
4. **Styles** → Consultez `style.css`

### **Demandes typiques**

| Demande | Approche |
|---------|----------|
| "Ajoute un nouveau sujet sur [X]" | Déclare dans `data.js`, crée les dossiers, fournis le contenu `.md` |
| "Améliore le style de [Y]" | Modifie `style.css` et recharge. Pas de build. |
| "Rends les exercices interactifs" | Ajoute logique dans `script.js` section Reader ou crée nouvelle section |
| "Corrige la grammaire en [Z]" | Édite le `.md`, recharge. Fetch automatique. |
| "Pourquoi le fichier [X] n'apparaît pas ?" | Vérifier `data.js` (`path` exact et `id` unique) + vérifier que le fichier existe vraiment |
| "Synchronise data.js avec le disque" | Lance `bash scripts/check-sync.sh` pour identifier les divergences |

### **Erreurs à éviter**

❌ "Enrichis le fichier `03_Donnees/SQL/cours.md`" → Vérifier d'abord s'il n'est pas vide (très probable)  
❌ "Crée un nouveau dossier `Bonus/`" → `data.js` ignorera les fichiers qui n'y sont pas déclarés  
❌ "Ajoute Bootstrap au CSS" → Keep it vanilla — pas de dépendance externe  
❌ "Utilise une lib Markdown" → `mdToHtml()` est fait maison pour une raison — étends-la plutôt que de l'écraser  

---

## ✅ Contrôle de version

Dépôt Git **initialisé le 2026-07-30** (identité locale au dépôt : `KA3x3
<lightstudy15@gmail.com>`, pas de config globale touchée). Commit initial `bdb4994` = état complet
du projet avant le début du nettoyage (filet de sécurité, Phase 0 de `CahierDeCharge.md`).

- Pratique adoptée pour la suite : un commit par sous-étape du `CahierDeCharge.md`, pour pouvoir
  revenir en arrière facilement pendant la réorganisation.
- Remote configuré : `origin` → `https://github.com/LiliYagami/LearnIt.git`, diffusé sur
  `https://learnitirgib.netlify.app/`.
- `localStorage` reste le seul mécanisme qui sauvegarde la **progression de lecture** ; Git ne
  couvre que le contenu versionné sur disque.

---

## 📞 Dépannage et support

| Problème | Vérifier | Résoudre |
|----------|----------|----------|
| **L'app ne démarre pas** | Le serveur HTTP tourne-t-il ? (`python -m http.server` en cours) | Relancer `lancer.bat` ou la commande python |
| **Fichier visible mais vide dans l'app** | Le chemin dans `data.js` est-il correct ? | Vérifier `path:` (majuscules/minuscules comptent) |
| **Markdown cassé à l'affichage** | Syntaxe supportée ? Vérifier liste ci-dessus | Simplifier ou ajouter support dans `mdToHtml()` |
| **Aucune sauvegarde de progression** | Navigation privée ? `localStorage` bloqué ? | Normal — fallback mémoire. Utiliser onglet classique pour persister. |
| **Chemin relatif incorrect** | `path:` commence-t-il par un nombre (`01_`, `02_`, etc.) ? | Ne pas utiliser `/chemin/` (slash au début) — utiliser chemins relatifs nus |

---

## 🎯 Checklist avant tout changement structurel

Avant de modifier `data.js`, l'arborescence ou `script.js`, vérifier :

- [ ] État du contenu vérifié (fichiers vraiment vides ?)
- [ ] Synchronisation data.js/epreuves.js ↔ disque vérifiée (`bash scripts/check-sync.sh`)
- [ ] Changement commité (ou committable) — le dépôt Git permet le rollback, encore faut-il committer régulièrement
- [ ] Noms de fichiers en ASCII (accents uniquement dans labels)
- [ ] App relancée et testée après modifs

---

## 📋 Métadonnées du projet

| Info | Valeur |
|------|--------|
| **Nom** | LearnIt |
| **Type** | Cahier de révision personnel + app de navigation |
| **Langue** | Français (100%) |
| **Tech stack** | Vanilla HTML/CSS/JS, aucune dépendance |
| **Déploiement** | HTTP local (`python -m http.server`) |
| **Contrôle de version** | Git, initialisé le 2026-07-30 (commit initial `bdb4994`), remote `origin` sur GitHub |
| **État du contenu** | Squelette pour les fiches de cours (~99% vide) ; Banque d'épreuves (46) et module Excel bien fournis |
| **Dernière vérif sync** | 2026-08-06 (`scripts/check-sync.sh`, data.js + epreuves.js ↔ disque) |

---

**Dernière mise à jour** : 6 août 2026  
**Version Claude Code** : 2.1.220  
**Auteur** : Light (lightstudy15@gmail.com)