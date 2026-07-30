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
- **Examens** : Banque de 25 épreuves + PDFs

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
- Seuls quelques fichiers portent du texte : `ARBRES.txt`, README de `00_Accueil/` et `06_Projets/`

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
| **`data.js`** | **Source de vérité** — Array `CURRICULUM` qui pilote tout | Tout nouveau fichier cours/exo doit y être déclaré ou il sera invisible |
| **`script.js`** | Logique complète : storage, tree, progression, reader, Markdown, search | Un seul fichier, 6 sections numérotées — **aucune lib externe** |
| **`index.html`** | Structure HTML (sidebar + zone lecture) | Simple : charge script.js et style.css via `<script>` tags |
| **`style.css`** | Thème et mise en page | CSS pur, aucun framework (pas de Bootstrap, Tailwind, etc.) |
| **`lancer.bat`** | Script de démarrage Windows | Lance `python -m http.server 8000` |
| **`ARBRES.txt`** | Notes brutes de travail (mind-map MERISE, etc.) | Non consommé par l'app — archive personnelle uniquement |

### Organisation logique de script.js (6 sections numérotées)

1. **Storage** — `Store` wraps `localStorage` (fallback mémoire pour navigation privée)
   - `learnit.done` — fichiers cochés ✓
   - `learnit.open` — nœuds ouverts dans l'arbre
   - `learnit.last` — dernier fichier consulté
   
2. **Tree** — Construit la sidebar depuis `CURRICULUM`
   - Crée `INDEX` pour lookup O(1) par id
   - Rend les nœuds interactifs
   
3. **Progression** — Gestion des checkbox et badges
   - État par fichier id
   - Rollup par module/section
   - Progress bar globale
   
4. **Reader** — Charge et affiche les fichiers Markdown
   - Fonction `openFile(id)` — fetch + rendu
   
5. **Markdown** — Parseur maison `mdToHtml()`
   - **Syntaxes supportées** : headings, listes, tableaux, code fences, blockquotes, checkboxes, emphasis/links
   - ⚠️ **Pas de lib externe** — étendre veut dire éditer cette fonction directement
   
6. **Search** — Filtre l'arbre en temps réel par label + chemin

---

## 📁 Structure des dossiers

```
LearnIt/
├── index.html, script.js, style.css, data.js    → L'app
├── lancer.bat                                    → Démarrage Windows
├── CLAUDE.md                                     → Ce fichier
├── ARBRES.txt                                    → Notes personnelles (archive)
│
├── 00_Accueil/                                   → Page d'accueil
├── 01_Fondamentaux/
│   ├── cours.md                                  → Cours
│   ├── exercices/
│   │   ├── exo1.md
│   │   ├── exo2.md
│   │   └── corrections/
│   │       ├── exo1_correction.md
│   │       └── exo2_correction.md
│   └── ressources/
│       └── liens.md                              → Liens utiles
│
├── 02_Architecture/  }
├── 03_Programmation/ } même structure
├── 04_Donnees/       } cours.md + exercices/ + ressources/
├── 05_Systemes/      }
├── 06_Projets/       }
├── 07_Cheatsheets/   }
│
└── Epreuve/                                      → Archive d'examens
    ├── G1/, G2/, ... G25/                        → Groupes d'épreuves
    └── PDFs/                                     → Docs de référence
```

---

## 🔗 Désynchronisations connues entre `data.js` et le disque

`data.js` et l'arborescence réelle **divergent déjà** à quelques endroits (vérifié 2026-07-30).

### ⚠️ Référencés dans `data.js` mais absents du disque
(Le dossier existe, le fichier `.md` non — la fiche s'affichera comme « à créer » dans l'app)

- `02_Programmation/HTML_CSS_Bootstrap/exercices/04_bootstrap/exo.md`
- `02_Programmation/PHP_MySQL/exercices/03_auth/exo.md`
- `03_Donnees/BDD_SSI/exercices/03_transactions/exo.md`
- `03_Donnees/SQL/ressources/liens.md`
- `04_Reseaux_Systemes/Reseaux/exercices/02_ip_routage/exo.md`

### ⚠️ Présents sur le disque mais absents de `CURRICULUM`
(Invisibles dans l'app tant qu'ils n'y sont pas ajoutés)

- `03_Donnees/BDD_SSI/exercices/04_sous_requetes/exo.md`
- `06_Projets/README.md` (README racine du dossier projets, distinct des 3 README par projet)

### 🔍 Vérifier avant tout changement

Avant d'ajouter/déplacer/renommer un fichier, comparez les chemins déclarés dans `data.js` avec ceux du disque :

```bash
# Extraire les paths de data.js
grep -o 'path: "[^"]*"' data.js | sed 's/path: "//;s/"$//' | sort > /tmp/data_paths.txt

# Trouver tous les .md réels
find 0[0-7]_* -name "*.md" | sort > /tmp/disk_paths.txt

# Afficher les divergences
comm -23 /tmp/data_paths.txt /tmp/disk_paths.txt   # dans data.js, absent du disque
comm -13 /tmp/data_paths.txt /tmp/disk_paths.txt   # sur le disque, absent de data.js
```

**Un résultat non vide = une fiche invisible ou cassée dans l'app.** Corrigez avant de continuer.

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

**Étape 3** : Vérifier la synchronisation (voir script ci-dessus)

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
| "Synchronise data.js avec le disque" | Utilise le script bash ci-dessus pour identifier les divergences |

### **Erreurs à éviter**

❌ "Enrichis le fichier `03_Donnees/SQL/cours.md`" → Vérifier d'abord s'il n'est pas vide (très probable)  
❌ "Crée un nouveau dossier `Bonus/`" → `data.js` ignorera les fichiers qui n'y sont pas déclarés  
❌ "Ajoute Bootstrap au CSS" → Keep it vanilla — pas de dépendance externe  
❌ "Utilise une lib Markdown" → `mdToHtml()` est fait maison pour une raison — étends-la plutôt que de l'écraser  

---

## ❌ Pas de contrôle de version

⚠️ **Ce dossier n'est PAS un dépôt Git** (pas de `.git`)

**Conséquences** :
- Aucun filet de sécurité — un fichier supprimé ou écrasé par erreur = perte définitive
- Pas d'historique, pas de `git restore`, pas de branches
- `localStorage` sauvegarde la progression de lecture, mais **PAS le contenu**

### Actions destructives à éviter
- ❌ Supprimer un fichier `.md` sans backup
- ❌ Écraser `data.js` en masse (pas de rollback)
- ❌ Modifier `lancer.bat` sans comprendre ce qu'il fait

### Si historique souhaité
Proposer `git init` et créer un `.gitignore` (pour ignorer `.local` ou les fichiers générés).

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
- [ ] Synchronisation data.js ↔ disque vérifiée (script bash lancé)
- [ ] Aucun fichier critique supprimé (pas de rollback)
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
| **Contrôle de version** | Aucun (pas de `.git`) |
| **État du contenu** | Squelette (~99% vide) |
| **Dernière vérif sync** | 2026-07-30 |

---

**Dernière mise à jour** : 30 juillet 2026  
**Version Claude Code** : 2.1.220  
**Auteur** : Light (lightstudy15@gmail.com)