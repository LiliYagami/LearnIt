/* ============================================================
   LearnIt — data.js
   Structure complète alignée sur ARBRES.txt
   ============================================================ */

const CURRICULUM = [
  // ==================== 00_ACCUEIL ====================
  {
    id: "00_Accueil",
    label: "00_Accueil",
    icon: "🏠",
    modules: [
      {
        id: "accueil",
        label: "Accueil",
        icon: "📌",
        files: [
          { id: "accueil.readme", label: "README.md", type: "cours", path: "00_Accueil/README.md" }
        ]
      }
    ]
  },

  // ==================== 01_FONDAMENTAUX ====================
  {
    id: "01_Fondamentaux",
    label: "01_Fondamentaux",
    icon: "📐",
    modules: [
      {
        id: "architecture",
        label: "Architecture",
        icon: "🏗️",
        ecue: "CE 2101",
        files: [
          { id: "arch.cours", label: "Cours", type: "cours", path: "01_Fondamentaux/Architecture/cours.md" },
          { id: "arch.exo1", label: "Exercices — Tableau composants/périphériques", type: "exo", path: "01_Fondamentaux/Architecture/exercices/exo1.md" },
          { id: "arch.corr1", label: "Corrigé", type: "correction", path: "01_Fondamentaux/Architecture/exercices/corrections/exo1_correction.md" },
          { id: "arch.exo2", label: "Exercices — Vocabulaire matériel", type: "exo", path: "01_Fondamentaux/Architecture/exercices/exo2.md" },
          { id: "arch.corr2", label: "Corrigé", type: "correction", path: "01_Fondamentaux/Architecture/exercices/corrections/exo2_correction.md" },
          { id: "arch.res", label: "Ressources", type: "ressource", path: "01_Fondamentaux/Architecture/ressources/liens.md" }
        ]
      },
      {
        id: "merise",
        label: "MERISE",
        icon: "🗂️",
        ecue: "ANA 2134",
        files: [
          { id: "merise.cours", label: "Cours", type: "cours", path: "01_Fondamentaux/MERISE/cours.md" },
          { id: "merise.exo1", label: "Exercices — MCD (cas SNE)", type: "exo", path: "01_Fondamentaux/MERISE/exercices/exo1.md" },
          { id: "merise.corr1", label: "Corrigé", type: "correction", path: "01_Fondamentaux/MERISE/exercices/corrections/exo1_correction.md" },
          { id: "merise.exo2", label: "Exercices — Couverture minimale et MLD", type: "exo", path: "01_Fondamentaux/MERISE/exercices/exo2.md" },
          { id: "merise.corr2", label: "Corrigé", type: "correction", path: "01_Fondamentaux/MERISE/exercices/corrections/exo2_correction.md" },
          { id: "merise.res", label: "Ressources", type: "ressource", path: "01_Fondamentaux/MERISE/ressources/liens.md" }
        ]
      },
      {
        id: "uml",
        label: "UML",
        icon: "📊",
        ecue: "GLO 2135",
        files: [
          { id: "uml.cours", label: "Cours", type: "cours", path: "01_Fondamentaux/UML/cours.md" },
          { id: "uml.exo1", label: "Exercices — Cas SNE", type: "exo", path: "01_Fondamentaux/UML/exercices/exo1.md" },
          { id: "uml.corr1", label: "Corrigé", type: "correction", path: "01_Fondamentaux/UML/exercices/corrections/exo1_correction.md" },
          { id: "uml.exo2", label: "Exercices — QCM relations", type: "exo", path: "01_Fondamentaux/UML/exercices/exo2.md" },
          { id: "uml.corr2", label: "Corrigé", type: "correction", path: "01_Fondamentaux/UML/exercices/corrections/exo2_correction.md" },
          { id: "uml.res", label: "Ressources", type: "ressource", path: "01_Fondamentaux/UML/ressources/liens.md" }
        ]
      }
    ]
  },

  // ==================== 02_PROGRAMMATION ====================
  {
    id: "02_Programmation",
    label: "02_Programmation",
    icon: "💻",
    modules: [
      {
        id: "web",
        label: "HTML / CSS / Bootstrap",
        icon: "🎨",
        ecue: "PRF 2142 / IRX 2134",
        files: [
          { id: "web.cours", label: "Cours", type: "cours", path: "02_Programmation/HTML_CSS_Bootstrap/cours.md" },
          { id: "web.html", label: "Exos — HTML", type: "exo", path: "02_Programmation/HTML_CSS_Bootstrap/exercices/01_html/exo.md" },
          { id: "web.flex", label: "Exos — Flexbox", type: "exo", path: "02_Programmation/HTML_CSS_Bootstrap/exercices/02_css_flexbox/exo.md" },
          { id: "web.grid", label: "Exos — Grid", type: "exo", path: "02_Programmation/HTML_CSS_Bootstrap/exercices/03_css_grid/exo.md" },
          { id: "web.boot", label: "Exos — Bootstrap", type: "exo", path: "02_Programmation/HTML_CSS_Bootstrap/exercices/04_bootstrap/exo.md" },
          { id: "web.qcm", label: "Exos — QCM bases", type: "exo", path: "02_Programmation/HTML_CSS_Bootstrap/exercices/05_qcm_bases/exo.md" },
          { id: "web.res", label: "Ressources", type: "ressource", path: "02_Programmation/HTML_CSS_Bootstrap/ressources/liens.md" }
        ]
      },
      {
        id: "php",
        label: "PHP / MySQL",
        icon: "🐘",
        ecue: "PRF 2142 / IRX 2134",
        files: [
          { id: "php.cours", label: "Cours", type: "cours", path: "02_Programmation/PHP_MySQL/cours.md" },
          { id: "php.bases", label: "Exos — Bases", type: "exo", path: "02_Programmation/PHP_MySQL/exercices/01_bases/exo.md" },
          { id: "php.crud", label: "Exos — CRUD (table unique)", type: "exo", path: "02_Programmation/PHP_MySQL/exercices/02_CRUD/exo.md" },
          { id: "php.crud2", label: "Exos — CRUD (tables liées)", type: "exo", path: "02_Programmation/PHP_MySQL/exercices/02_CRUD/exo2.md" },
          { id: "php.auth", label: "Exos — Authentification", type: "exo", path: "02_Programmation/PHP_MySQL/exercices/03_auth/exo.md" },
          { id: "php.res", label: "Ressources", type: "ressource", path: "02_Programmation/PHP_MySQL/ressources/liens.md" }
        ]
      },
      {
        id: "poo",
        label: "POO",
        icon: "🧬",
        ecue: "POO 2135",
        files: [
          { id: "poo.cours", label: "Cours", type: "cours", path: "02_Programmation/POO/cours.md" },
          { id: "poo.classes", label: "Exos — Classes", type: "exo", path: "02_Programmation/POO/exercices/01_classes/exo.md" },
          { id: "poo.herit", label: "Exos — Héritage", type: "exo", path: "02_Programmation/POO/exercices/02_heritage/exo.md" },
          { id: "poo.poly", label: "Exos — Polymorphisme", type: "exo", path: "02_Programmation/POO/exercices/03_polymorphisme/exo.md" },
          { id: "poo.java", label: "Exos — Notions Java/C++", type: "exo", path: "02_Programmation/POO/exercices/04_java_notions/exo.md" },
          { id: "poo.res", label: "Ressources", type: "ressource", path: "02_Programmation/POO/ressources/liens.md" }
        ]
      },
      {
        id: "laravel",
        label: "Laravel",
        icon: "🚀",
        files: [
          { id: "laravel.cours", label: "Cours", type: "cours", path: "02_Programmation/Laravel/cours.md" },
          { id: "laravel.qcm", label: "Exos — QCM", type: "exo", path: "02_Programmation/Laravel/exercices/01_qcm/exo.md" },
          { id: "laravel.crud", label: "Exos — Projet CRUD", type: "exo", path: "02_Programmation/Laravel/exercices/02_crud_projet/exo.md" },
          { id: "laravel.res", label: "Ressources", type: "ressource", path: "02_Programmation/Laravel/ressources/liens.md" }
        ]
      }
    ]
  },

  // ==================== 03_DONNEES ====================
  {
    id: "03_Donnees",
    label: "03_Donnees",
    icon: "🗄️",
    modules: [
      {
        id: "bdd",
        label: "BDD / SSI",
        icon: "🏛️",
        ecue: "SSI 2102",
        files: [
          { id: "bdd.cours", label: "Cours", type: "cours", path: "03_Donnees/BDD_SSI/cours.md" },
          { id: "bdd.rel", label: "Exos — Modèle relationnel", type: "exo", path: "03_Donnees/BDD_SSI/exercices/01_modele_relationnel/exo.md" },
          { id: "bdd.cles", label: "Exos — Clés & contraintes", type: "exo", path: "03_Donnees/BDD_SSI/exercices/02_cles_contraintes/exo.md" },
          { id: "bdd.trans", label: "Exos — Transactions", type: "exo", path: "03_Donnees/BDD_SSI/exercices/03_transactions/exo.md" },
          { id: "bdd.sub", label: "Exos — Sous-requêtes", type: "exo", path: "03_Donnees/BDD_SSI/exercices/04_sous_requetes/exo.md" },
          { id: "bdd.res", label: "Ressources", type: "ressource", path: "03_Donnees/BDD_SSI/ressources/liens.md" }
        ]
      },
      {
        id: "sql",
        label: "SQL",
        icon: "⚡",
        ecue: "SSI 2134",
        files: [
          { id: "sql.cours", label: "Cours", type: "cours", path: "03_Donnees/SQL/cours.md" },
          { id: "sql.bases", label: "Exos — Bases", type: "exo", path: "03_Donnees/SQL/exercices/01_bases/exo.md" },
          { id: "sql.joins", label: "Exos — Jointures", type: "exo", path: "03_Donnees/SQL/exercices/02_joins/exo.md" },
          { id: "sql.group", label: "Exos — GROUP BY / HAVING", type: "exo", path: "03_Donnees/SQL/exercices/03_group_by_having/exo.md" },
          { id: "sql.sub", label: "Exos — Sous-requêtes", type: "exo", path: "03_Donnees/SQL/exercices/04_sous_requetes/exo.md" },
          { id: "sql.res", label: "Ressources", type: "ressource", path: "03_Donnees/SQL/ressources/liens.md" }
        ]
      }
    ]
  },

  // ==================== 04_RESEAUX_SYSTEMES ====================
  {
    id: "04_Reseaux_Systemes",
    label: "04_Reseaux_Systemes",
    icon: "🌐",
    modules: [
      {
        id: "reseaux",
        label: "Réseaux",
        icon: "📡",
        ecue: "RIM 2144",
        files: [
          { id: "res.cours", label: "Cours", type: "cours", path: "04_Reseaux_Systemes/Reseaux/cours.md" },
          { id: "res.osi", label: "Exos — OSI / TCP-IP", type: "exo", path: "04_Reseaux_Systemes/Reseaux/exercices/01_osi_tcpip/exo.md" },
          { id: "res.ip", label: "Exos — IP & routage", type: "exo", path: "04_Reseaux_Systemes/Reseaux/exercices/02_ip_routage/exo.md" },
          { id: "res.qcm", label: "Exos — QCM réseaux", type: "exo", path: "04_Reseaux_Systemes/Reseaux/exercices/03_qcm_reseaux/exo.md" },
          { id: "res.telecom", label: "Exos — QCM télécoms", type: "exo", path: "04_Reseaux_Systemes/Reseaux/exercices/04_telecoms/exo.md" },
          { id: "res.res", label: "Ressources", type: "ressource", path: "04_Reseaux_Systemes/Reseaux/ressources/liens.md" }
        ]
      },
      {
        id: "systemes",
        label: "Systèmes",
        icon: "🖥️",
        ecue: "RSE 2135",
        files: [
          { id: "sys.cours", label: "Cours", type: "cours", path: "04_Reseaux_Systemes/Systemes/cours.md" },
          { id: "sys.exo1", label: "Exercices", type: "exo", path: "04_Reseaux_Systemes/Systemes/exercices/exo1.md" },
          { id: "sys.res", label: "Ressources", type: "ressource", path: "04_Reseaux_Systemes/Systemes/ressources/liens.md" }
        ]
      },
      {
        id: "linux",
        label: "Linux",
        icon: "🐧",
        ecue: "RSE 2135",
        files: [
          { id: "lin.cours", label: "Cours", type: "cours", path: "04_Reseaux_Systemes/Linux/cours.md" },
          { id: "lin.bash", label: "Exos — Bash", type: "exo", path: "04_Reseaux_Systemes/Linux/exercices/01_bash/exo.md" },
          { id: "lin.perm", label: "Exos — Permissions", type: "exo", path: "04_Reseaux_Systemes/Linux/exercices/02_permissions/exo.md" },
          { id: "lin.serv", label: "Exos — Services", type: "exo", path: "04_Reseaux_Systemes/Linux/exercices/03_services/exo.md" },
          { id: "lin.res", label: "Ressources", type: "ressource", path: "04_Reseaux_Systemes/Linux/ressources/liens.md" }
        ]
      }
    ]
  },

  // ==================== 05_OUTILS_METHODES ====================
  {
    id: "05_Outils_Methodes",
    label: "05_Outils_Methodes",
    icon: "🛠️",
    modules: [
      {
        id: "git",
        label: "Git",
        icon: "🔧",
        files: [
          { id: "git.cours", label: "Cours", type: "cours", path: "05_Outils_Methodes/Git/cours.md" },
          { id: "git.exo1", label: "Exercices", type: "exo", path: "05_Outils_Methodes/Git/exercices/exo1.md" },
          { id: "git.res", label: "Ressources", type: "ressource", path: "05_Outils_Methodes/Git/ressources/liens.md" }
        ]
      },
      {
        id: "excel",
        label: "Excel",
        icon: "📈",
        ecue: "NEB 2103",
        files: [
          { id: "xl.cours", label: "Cours", type: "cours", path: "05_Outils_Methodes/Excel/cours.md" },
          { id: "xl.exo1", label: "Exercices — Dictionnaire des formules (paie, filières)", type: "exo", path: "05_Outils_Methodes/Excel/exercices/exo1.md" },
          { id: "xl.exo2", label: "Exercices — Facturation, prêts, statistiques", type: "exo", path: "05_Outils_Methodes/Excel/exercices/exo2.md" },
          { id: "xl.exo3", label: "Exercices — Recopie de formules, crédits, primes", type: "exo", path: "05_Outils_Methodes/Excel/exercices/exo3.md" },
          { id: "xl.exo4", label: "Exercices — Récapitulatifs, assurance, livraisons, paie", type: "exo", path: "05_Outils_Methodes/Excel/exercices/exo4.md" },
          { id: "xl.exo5", label: "Exercices — Crédit, ristournes, heures sup, notes, commissions", type: "exo", path: "05_Outils_Methodes/Excel/exercices/exo5.md" },
          { id: "xl.res", label: "Ressources", type: "ressource", path: "05_Outils_Methodes/Excel/ressources/liens.md" }
        ]
      },
      {
        id: "gl",
        label: "Génie Logiciel",
        icon: "📋",
        files: [
          { id: "gl.cours", label: "Cours", type: "cours", path: "05_Outils_Methodes/Genie_Logiciel/cours.md" },
          { id: "gl.exo1", label: "Exercices", type: "exo", path: "05_Outils_Methodes/Genie_Logiciel/exercices/exo1.md" },
          { id: "gl.res", label: "Ressources", type: "ressource", path: "05_Outils_Methodes/Genie_Logiciel/ressources/liens.md" }
        ]
      }
    ]
  },

  // ==================== 07_CHEATSHEETS ====================
  {
    id: "07_Cheatsheets",
    label: "07_Cheatsheets",
    icon: "📝",
    modules: [
      {
        id: "cheat",
        label: "Aide-mémoire",
        icon: "⚡",
        files: [
          { id: "ch.git", label: "Commandes Git", type: "fiche", path: "07_Cheatsheets/git_commands.md" },
          { id: "ch.sql", label: "Commandes SQL", type: "fiche", path: "07_Cheatsheets/sql_commands.md" },
          { id: "ch.linux", label: "Commandes Linux", type: "fiche", path: "07_Cheatsheets/linux_commands.md" },
          { id: "ch.php", label: "Fonctions PHP", type: "fiche", path: "07_Cheatsheets/php_functions.md" }
        ]
      }
    ]
  }
];