/* ============================================================
   LearnIt — qcm.js
   Tests QCM auto-corrigés localement (aucune IA, aucune clé
   d'API : uniquement les bonnes réponses déjà connues via les
   corrigés retranscrits de 08_Banque_Epreuves/).

   Champs d'une question : text, options[], correct[] (indices dans
   options, toujours un tableau même pour une seule bonne réponse),
   note optionnelle (justification), section optionnelle (sous-titre
   affiché avant la question, pour les tests qui couvrent plusieurs
   dossiers). Transcription fidèle des enonce.md/corrige.md déjà
   vérifiés — pas de nouvelle lecture des PDF sources.

   PILOTE (2026-07-31) : 3 épreuves sur les 15 intitulées "QCM"
   dans la Banque d'épreuves (une par bloc officiel), pour valider
   le mécanisme de bout en bout avant d'étendre aux 12 restantes
   (voir CahierDeCharge.md §3.4).
   ============================================================ */

const QCM_TESTS = [
  {
    id: "g13_reseaux_serie_a",
    label: "Réseaux — Série A (QCM)",
    bloc: "tronc_commun",
    epreuveRef: "g13",
    questions: [
      {
        text: "Parmi ces typologies de réseau, laquelle n'existe pas ?",
        options: ["Mixte", "Maillé", "Fixe", "Anneau", "Bus"],
        correct: [2],
        note: "Mixte, maillé, anneau, bus sont de vraies topologies ; « fixe » n'en est pas une."
      },
      {
        text: "Quelle version de l'IP est la plus répandue aujourd'hui ?",
        options: ["IPv4", "IPv7", "IPv6", "IPv32"],
        correct: [0],
        note: "Encore la version dominante en usage mondial malgré la progression d'IPv6."
      },
      {
        text: "Nom officiel de la norme Ethernet :",
        options: ["803.2", "802.3", "801.3", "802.11"],
        correct: [1],
        note: "Norme IEEE de l'Ethernet filaire."
      },
      {
        text: "Dans lequel de ces cas doit-on utiliser un câble croisé ?",
        options: ["Routeur à routeur", "PC à PC", "PC à switch", "Switch à routeur"],
        correct: [1],
        note: "Câble croisé pour relier deux équipements de même type ; câble droit entre types différents (PC-switch, switch-routeur)."
      },
      {
        text: "Parmi les couches du modèle OSI, trouve l'intrus :",
        options: ["Physique", "Application", "Transport", "Liaison de données", "Liaison de transmission", "Présentation"],
        correct: [4],
        note: "N'existe pas dans le modèle OSI (les 7 couches réelles : Physique, Liaison de données, Réseau, Transport, Session, Présentation, Application)."
      },
      {
        text: "Dans quelle topologie utilise-t-on un commutateur ?",
        options: ["Bus", "Étoile", "Anneau", "Maillée"],
        correct: [1],
        note: "Le switch est le nœud central d'une topologie en étoile."
      },
      {
        text: "Le paquet est l'unité de mesure de quelle couche OSI ?",
        options: ["Physique", "Réseau", "Liaison de données", "Transport", "Session", "Présentation"],
        correct: [1],
        note: "Le paquet est l'unité de la couche 3 (IP)."
      },
      {
        text: "L'adresse 190.24.12.8 fait partie de quel réseau ?",
        options: ["190.0.0.0", "190.255.255.255", "190.24.0.0", "190.24.12.0", "0.12.24.190"],
        correct: [2],
        note: "190.x = classe B, masque par défaut /16 ⟹ réseau 190.24.0.0."
      },
      {
        text: "Une adresse MAC s'exprime en quelle unité ?",
        options: ["Décimale", "Binaire", "Hexadécimale", "Octale"],
        correct: [2],
        note: "Une adresse MAC (48 bits) s'écrit en hexadécimal (ex. 00:1A:2B:...)."
      },
      {
        text: "UDP est un protocole de quel niveau (couche) ?",
        options: ["1", "2", "3", "4"],
        correct: [3],
        note: "UDP est un protocole de la couche Transport."
      },
      {
        text: "Un poste de la salle A (198.200.30.40) doit communiquer avec un poste de la salle B (121.13.15.90). Quel matériel mettre en place ?",
        options: ["Concentrateur", "Pont", "Routeur", "Passerelle"],
        correct: [2],
        note: "198.200.30.0 et 121.0.0.0 sont deux réseaux distincts ⟹ il faut router entre eux."
      },
      {
        text: "Un poste de la salle A (198.200.30.40) doit communiquer avec un poste de la salle B (198.200.30.129), masque 255.255.255.0. Quel matériel mettre en place ?",
        options: ["Routeur", "Commutateur", "Passerelle"],
        correct: [1],
        note: "Avec /24, 198.200.30.40 et 198.200.30.129 sont dans le même réseau 198.200.30.0/24 ⟹ communication locale, un switch suffit."
      },
      {
        text: "Nom des connecteurs réseau :",
        options: ["RJ11", "RJ45", "RJ21", "VGA"],
        correct: [1],
        note: "Connecteur standard des câbles réseau Ethernet."
      },
      {
        text: "Combien de broches peuvent être câblées dans un câble réseau ?",
        options: ["4", "6", "8", "32"],
        correct: [2],
        note: "Un câble réseau UTP (RJ45) câble 8 broches (4 paires torsadées)."
      },
      {
        text: "Qu'est-ce qu'un commutateur ?",
        options: ["Un Hub", "Un Switch", "Un Routeur", "Un Modem"],
        correct: [1],
        note: "Commutateur = Switch."
      },
      {
        text: "Pour faire communiquer 2 PC d'adresses 192.168.0.1 et 172.10.0.23, il faut :",
        options: ["un modem", "un routeur", "un switch", "Internet"],
        correct: [1],
        note: "192.168.0.1 et 172.10.0.23 sont sur des réseaux différents ⟹ routage nécessaire."
      },
      {
        text: "Pour relier 2 PC en passant par un switch, j'utilise :",
        options: ["des câbles droits", "des câbles croisés", "des câbles électriques", "des câbles VGA"],
        correct: [0],
        note: "PC-switch = équipements différents ⟹ câble droit."
      },
      {
        text: "Qu'est-ce qu'une adresse MAC ?",
        options: ["Un identifiant attribué à la connexion", "Un identifiant attribué à la fabrication d'une carte réseau", "Une adresse IP compatible Mac OS", "Un protocole réseau"],
        correct: [1],
        note: "L'adresse MAC est gravée par le fabricant de la carte réseau (adresse physique)."
      },
      {
        text: "Quel type d'adresse est réservé aux réseaux locaux ?",
        options: ["Adresse privée", "Adresse publique", "Adresse de boucle locale", "Adresse de diffusion"],
        correct: [0],
        note: "Plages RFC 1918 réservées aux réseaux locaux."
      },
      {
        text: "Trouve l'adresse de diffusion de 192.168.10.134/26.",
        options: ["192.168.10.63", "192.168.10.127", "192.168.10.191", "192.168.10.255"],
        correct: [2],
        note: "/26 = blocs de 64 ; .134 est dans le bloc 128–191 ⟹ broadcast = .191."
      }
    ]
  },
  {
    id: "g15_specialite_qcm_uml",
    label: "QCM — Modélisation UML",
    bloc: "specialite",
    epreuveRef: "g15",
    questions: [
      {
        text: "Que signifie UML ?",
        options: ["Uniform Modeling Language", "Universal Modeling Language", "Unified Modeling Language", "Unique Modeling Language"],
        correct: [2],
        note: "Nom officiel du langage."
      },
      {
        text: "Un acteur est :",
        options: ["un utilisateur d'un système", "un rôle joué par un utilisateur d'un système", "une personne", "une représentation d'une personne"],
        correct: [1],
        note: "Un acteur est un rôle, pas une personne physique — la même personne peut jouer plusieurs acteurs, et un acteur peut être joué par un système externe."
      },
      {
        text: "Un cas d'utilisation est :",
        options: ["la fonction d'un système", "une fonctionnalité offerte par un système", "la fonction d'un acteur", "le fonctionnement du système"],
        correct: [1],
        note: "Un cas d'utilisation décrit une fonctionnalité offerte par le système à un acteur."
      },
      {
        text: "Qu'implique une inclusion entre deux cas A et B ?",
        options: ["A est obligatoirement réalisé avant B", "A peut être réalisé avant B", "A est une partie de B", "A a besoin de B"],
        correct: [3],
        note: "Le cas de base (A) ne peut s'exécuter complètement sans exécuter obligatoirement le cas inclus (B). Le document source comporte une coquille probable sur cette option (« B a besoin de B ») ; la sémantique UML standard de l'inclusion reste celle décrite ici."
      },
      {
        text: "Qu'implique une extension entre deux cas A et B ?",
        options: ["A est obligatoirement réalisé avant B", "A peut être réalisé avant B", "A a besoin de B", "A peut éventuellement avoir besoin de B"],
        correct: [3],
        note: "L'extension est optionnelle et conditionnelle (contrairement à l'inclusion qui est obligatoire) : le cas de base peut éventuellement déclencher le cas d'extension selon un point d'extension et une condition."
      },
      {
        text: "Que faire lors de l'analyse des besoins d'un projet logiciel ?",
        options: ["définir toutes les informations nécessaires au futur logiciel", "découvrir les acteurs et les fonctionnalités du futur logiciel", "décrire la fonction du futur logiciel", "définir les grandes parties du logiciel à créer"],
        correct: [1],
        note: "La phase d'analyse des besoins vise à identifier acteurs et fonctionnalités (base du diagramme de cas d'utilisation), pas encore à détailler l'implémentation."
      },
      {
        text: "Dans un diagramme de classes UML, la généralisation est :",
        options: ["une relation symétrique", "une relation réflexive", "une relation non symétrique où une extrémité a un rôle prédominant", "une relation transitive"],
        correct: [2],
        note: "La généralisation est asymétrique : la sur-classe généralise, la sous-classe spécialise — ce n'est ni symétrique, ni réflexif."
      },
      {
        text: "Quelle relation ne peut pas exister entre deux cas d'utilisation ?",
        options: ["Généralisation", "Inclusion", "Extension", "Association"],
        correct: [3],
        note: "Entre deux cas d'utilisation, seules généralisation, inclusion et extension sont valides ; l'association relie acteur et cas d'utilisation, pas deux cas entre eux."
      },
      {
        text: "Quelle est la seule relation pouvant exister entre un acteur et un cas d'utilisation ?",
        options: ["Généralisation", "Inclusion", "Extension", "Association"],
        correct: [3],
        note: "C'est la seule relation valide entre un acteur et un cas d'utilisation."
      },
      {
        text: "Lequel de ces modificateurs est le plus contraignant ?",
        options: ["Protected", "Private", "Public", "Aucune des réponses précédentes"],
        correct: [1],
        note: "Accessible uniquement depuis la classe elle-même : le modificateur le plus restrictif."
      },
      {
        text: "Relation la plus adéquate entre les acteurs Peintre et Artiste ?",
        options: ["Inclusion", "Extension", "Généralisation", "Composition"],
        correct: [2],
        note: "Un Peintre est un Artiste (spécialisation)."
      },
      {
        text: "Relation la plus adéquate entre les classes Véhicule et Propriétaire ?",
        options: ["Héritage", "Association", "Appartenance", "Composition"],
        correct: [1],
        note: "Relation simple sans dépendance d'existence forte entre les deux classes."
      },
      {
        text: "Relation la plus adéquate entre les cas Acheter Produit et Vérifier Disponibilité ?",
        options: ["Inclusion", "Extension", "Généralisation", "Agrégation"],
        correct: [0],
        note: "Vérifier la disponibilité est une étape obligatoire de l'achat."
      },
      {
        text: "Relation la plus adéquate entre les cas Lire e-mail et S'authentifier ?",
        options: ["Inclusion", "Extension", "Généralisation", "Composition"],
        correct: [0],
        note: "S'authentifier est un préalable obligatoire à la lecture d'un e-mail (pas optionnel, donc pas une extension)."
      },
      {
        text: "Relation la plus adéquate entre les classes Document et Feuille ?",
        options: ["Composition", "Inclusion", "Généralisation", "Agrégation"],
        correct: [0],
        note: "Une feuille n'a pas de sens sans le document qui la contient (existence dépendante, relation forte)."
      },
      {
        text: "Relation la plus adéquate entre les classes Formation et Cours ?",
        options: ["Composition", "Agrégation", "Généralisation", "Association"],
        correct: [1],
        note: "Un cours peut exister/être proposé indépendamment d'une formation donnée (relation faible, contrairement à la composition)."
      },
      {
        text: "Relation la plus adéquate entre les classes Ordinateur et Système d'exploitation ?",
        options: ["Composition", "Agrégation", "Généralisation"],
        correct: [0],
        note: "Le système d'exploitation est fortement lié à l'ordinateur dans ce contexte simplifié. Le sujet source listait « Composition » deux fois parmi les options (probable erreur de saisie) — fusionnées ici."
      },
      {
        text: "Relation la plus adéquate entre les classes Outils et Marteau ?",
        options: ["Composition", "Agrégation", "Généralisation", "Inclusion"],
        correct: [2],
        note: "Un Marteau est un Outil (spécialisation)."
      },
      {
        text: "Que signifie la multiplicité 0..* ?",
        options: ["Plusieurs", "Plus d'un", "Exactement un", "Au plus un"],
        correct: [0],
        note: "0..* autorise zéro ou un nombre illimité d'occurrences ; « Plus d'un » serait faux (exclurait 0 et 1)."
      },
      {
        text: "Quelle multiplicité est la plus adéquate côté Commande, pour une association entre les classes Commande et Client ?",
        options: ["0..1", "0..*", "1..*", "1..1"],
        correct: [1],
        note: "Un client peut passer zéro, une ou plusieurs commandes au fil du temps."
      },
      {
        section: "Dossier II — Bases de données",
        text: "Que signifie SGBD ?",
        options: ["Système de Gestionnaire de Bases de Données", "Système de Gestionnaire en Bases de Données", "Système Gérant les Bases de Données", "Système de Gestion de Bases de Données"],
        correct: [3]
      },
      {
        text: "MySQL est un SGBD :",
        options: ["Réseau", "Objet", "Relationnel", "Hiérarchique"],
        correct: [2]
      },
      {
        text: "La communication entre MySQL et le serveur s'effectue grâce au langage :",
        options: ["C++", "SQL", "QUEL", "PYTHON"],
        correct: [1]
      }
    ]
  },
  {
    id: "g3_qcm_dev_web_entrainement",
    label: "Entraînement Développement Web (QCM)",
    bloc: "epp",
    epreuveRef: "g3",
    questions: [
      {
        text: "Attribut de <form> déterminant l'URL de traitement des données :",
        options: ["process", "data-process", "action", "react"],
        correct: [2],
        note: "Attribut définissant l'URL de traitement du formulaire."
      },
      {
        text: "Que signifie la valeur POST de l'attribut method ?",
        options: ["données envoyées par mail", "données en liste clé-valeur dans la query string de l'URL", "données signées", "données en liste clé-valeur dans le corps de la requête HTTP"],
        correct: [3],
        note: "POST transmet les données dans le corps de la requête HTTP (invisibles dans l'URL)."
      },
      {
        text: "Variable PHP reprenant les données postées d'un formulaire :",
        options: ["$_SERVER", "$_POST", "$_FORM", "$_QUERY"],
        correct: [1],
        note: "Superglobale PHP dédiée aux données postées."
      },
      {
        text: "Principales fonctions PHP pour exécuter une requête MySQL :",
        options: ["db_mysql_connect, db_mysql_query, db_mysql_close", "mysql_connect, mysql_query, mysql_fetch, mysql_close", "php_mysql_query, php_mysql_fetch_array"],
        correct: [1],
        note: "API historique mysql_* — supprimée de PHP depuis PHP 7, voir 02_Programmation/PHP_MySQL pour l'équivalent moderne mysqli_*."
      },
      {
        text: "Selon le standard REST, verbe HTTP pour un appel de service web avec paramètres retournant des données :",
        options: ["GET", "POST", "GETLIST", "HEAD"],
        correct: [0],
        note: "Verbe REST standard pour une lecture de ressource (idempotent, sans effet de bord)."
      },
      {
        text: "Formats de sortie généralement produits par un service web REST (2 réponses attendues) :",
        options: ["XML", "JSON", "PHP", "HTML"],
        correct: [0, 1],
        note: "Les deux formats d'échange standards d'une API REST."
      },
      {
        text: "Utilitaire de base de données pour MySQL écrit en PHP :",
        options: ["MySQLMyPHP", "Maria Admin", "PhpMyAdmin", "MyPHPAdmin"],
        correct: [2],
        note: "Interface web d'administration MySQL écrite en PHP."
      },
      {
        text: "Logiciel permettant d'accéder aux ressources sur Internet :",
        options: ["un navigateur", "un progiciel", "un texteur", "un tableur"],
        correct: [0],
        note: "Logiciel client HTTP pour accéder aux ressources web."
      },
      {
        text: "Langage de base de la programmation web :",
        options: ["HTTP", "la balise", "JavaScript", "HTML"],
        correct: [3],
        note: "Langage de structuration de base de toute page web."
      },
      {
        text: "Que fait la balise <ol> ?",
        options: ["insérer un élément d'une liste", "faire une liste à choix", "liste ordonnée"],
        correct: [2],
        note: "Question de correspondance du sujet source (<ol>/<li>/<select>), restructurée ici en 3 questions distinctes."
      },
      {
        text: "Que fait la balise <li> ?",
        options: ["insérer un élément d'une liste", "faire une liste à choix", "liste ordonnée"],
        correct: [0]
      },
      {
        text: "Que fait la balise <select> ?",
        options: ["insérer un élément d'une liste", "faire une liste à choix", "liste ordonnée"],
        correct: [1]
      },
      {
        section: "Activité 2",
        text: "Symbole séparant les variables passées par une URL :",
        options: ["point-virgule ;", "&", "%"],
        correct: [1],
        note: "Sépare les paires clé=valeur dans une query string (?a=1&b=2)."
      },
      {
        text: "Comment récupérer les variables passées par l'URL ?",
        options: ["$_GET['nom_de_variable']", "$_GET[$nom_de_variable]", "$_GET('nom_de_variable')"],
        correct: [0],
        note: "Syntaxe correcte d'accès à une superglobale PHP (clé entre guillemets)."
      },
      {
        text: "Différence essentielle entre method=\"POST\" et method=\"GET\" ?",
        options: ["GET est plus rapide", "POST passe par le système de courrier du serveur", "avec GET les données passent par l'URL, avec POST en interne"],
        correct: [2],
        note: "GET expose les données dans l'URL (visibles, taille limitée) ; POST les transmet dans le corps de la requête."
      },
      {
        text: "Pour choisir une seule case parmi plusieurs, on utilise :",
        options: ["les boutons radio", "les cases à cocher normales", "des boîtes de dialogue spéciales"],
        correct: [0],
        note: "Sélection exclusive parmi plusieurs options."
      },
      {
        text: "Dans quelle variable HTML récupère-t-on les valeurs ?",
        options: ["type=", "name=", "value="],
        correct: [1],
        note: "L'attribut name détermine la clé sous laquelle la valeur du champ est transmise et récupérée côté serveur."
      },
      {
        text: "Particularité du HTML pour une liste à choix multiple :",
        options: ["le nom de variable en majuscules", "le nom de variable suivi de crochets []", "suivi de parenthèses ()"],
        correct: [1],
        note: "Un <select multiple> ou un groupe de cases à cocher partageant un nom doit utiliser nom[] pour recevoir un tableau de valeurs côté PHP."
      },
      {
        text: "Nom donné aux cases à cocher à choix unique :",
        options: ["boutons radio", "cases à cocher simples", "cases à cocher boutons"],
        correct: [0]
      },
      {
        text: "Mot-clé HTML pour les listes de choix :",
        options: ["CHOICE", "SELECTED", "SELECT"],
        correct: [2],
        note: "Balise HTML de liste déroulante."
      },
      {
        text: "Variable stockant le nom du fichier du script en cours :",
        options: ["$SERVER[PHP_SELF]", "$_SERVER[PHP_SELF]", "$_SERVER[$PHP_SELF]"],
        correct: [1],
        note: "Syntaxe correcte avec l'underscore de la superglobale $_SERVER (l'option a, sans underscore, n'existe pas en PHP)."
      },
      {
        text: "Comment conserver les retours à la ligne dans une boîte de dialogue ?",
        options: ["nl2br() dans la page émettrice", "nl2br() dans la page réceptrice", "nlobr() dans la page réceptrice"],
        correct: [1],
        note: "nl2br() doit s'appliquer au moment de l'affichage (page réceptrice), pour convertir les retours à la ligne du texte stocké en balises <br> visibles en HTML."
      }
    ]
  }
];
