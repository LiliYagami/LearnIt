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
  },
  {
    id: "g4_reseaux_serie_b",
    label: "Réseaux et Protocoles — Série B (QCM)",
    bloc: "tronc_commun",
    epreuveRef: "g4",
    questions: [
      {
        text: "Quel est l'avantage de la technologie sans fil ?",
        options: ["Une mobilité plus grande des hôtes", "Une sécurité accrue", "Moins d'interférences", "Signal toujours constant"],
        correct: [0],
        note: "Le sans-fil libère l'hôte de la contrainte du câble → mobilité."
      },
      {
        text: "Quelle couche du modèle OSI permet de gérer les segments de données ?",
        options: ["Application", "Présentation", "Réseau", "Transport"],
        correct: [3],
        note: "Les segments sont l'unité de données de la couche 4 (TCP/UDP)."
      },
      {
        text: "Quel protocole permet l'attribution automatique des adresses IP aux machines qui se connectent au réseau ?",
        options: ["HDLC", "DHCP", "DNS", "SMTP"],
        correct: [1],
        note: "Attribution automatique d'adresses IP."
      },
      {
        text: "Quelle technique de transmission est utilisée dans la norme Ethernet ?",
        options: ["Modulation de fréquence", "Codage NRZ", "Modulation de phase", "Codage Manchester", "Modulation d'amplitude"],
        correct: [3],
        note: "Codage de ligne historique de l'Ethernet (10BASE-T et versions antérieures)."
      },
      {
        text: "Quelles sont les deux caractéristiques de l'ARP ? (2 réponses)",
        options: [
          "Si l'équipement qui reçoit la requête ARP possède l'adresse IPv4 de destination, il envoie une réponse ARP.",
          "Si un hôte est prêt à envoyer un paquet à un équipement local, ayant l'adresse IP mais pas l'adresse MAC de destination, il génère une diffusion ARP.",
          "Une requête ARP est envoyée à tous les périphériques du réseau local et contient l'adresse IP de l'hôte de destination et l'adresse MAC de multidiffusion.",
          "Si aucun appareil ne répond à la requête ARP, le nœud d'origine diffusera le paquet de données à tous les périphériques du réseau local."
        ],
        correct: [0, 1],
        note: "c est fausse (la requête ARP cible l'adresse MAC de diffusion, pas de multidiffusion, et ne connaît pas l'adresse MAC cherchée) ; d est fausse (sans réponse, le paquet est abandonné, pas diffusé)."
      },
      {
        text: "Si la passerelle par défaut est mal configurée sur l'hôte, quel est l'impact sur les communications ?",
        options: [
          "L'hôte est incapable de communiquer sur le réseau local.",
          "Il n'y a aucun impact sur les communications.",
          "L'hôte peut communiquer avec d'autres hôtes sur le réseau local, mais est incapable de communiquer avec les hôtes sur les réseaux éloignés.",
          "L'hôte peut communiquer avec des hôtes distants, mais pas avec le réseau local."
        ],
        correct: [2],
        note: "La passerelle n'est utile que pour sortir du réseau local ; en LAN, la résolution ARP locale suffit."
      },
      {
        text: "Un problème de routage survient sur le réseau. Quel périphérique vérifier pour isoler l'erreur ?",
        options: ["Point d'accès", "Hôte", "Concentrateur", "Routeur", "Commutateur"],
        correct: [3],
        note: "Le routage (inter-réseaux) est une fonction du routeur."
      },
      {
        text: "Parmi ces protocoles, lesquels sont implémentés uniquement sur des équipements terminaux ? (3 réponses)",
        options: ["TCP", "IP", "HTTP", "Ethernet", "UDP"],
        correct: [0, 2, 4],
        note: "IP et Ethernet sont aussi utilisés par les équipements intermédiaires (routeurs, commutateurs) ; TCP/UDP/HTTP ne concernent que les hôtes d'extrémité."
      },
      {
        text: "Quel type de réseau installer dans une école d'ingénieurs où les étudiants apportent leurs propres tablettes/smartphones ?",
        options: ["LAN filaire", "MAN", "LAN sans fil", "WAN"],
        correct: [2],
        note: "Équipements mobiles (tablettes/smartphones) → connexion sans fil."
      },
      {
        text: "Comparé à UDP, quel facteur cause une surcharge réseau supplémentaire pour TCP ?",
        options: ["L'identification des applications par port de destination", "Le trafic causé par les retransmissions", "La somme de contrôle d'erreur", "L'encapsulation dans des paquets IP"],
        correct: [1],
        note: "Les retransmissions liées à la fiabilité de TCP (accusés de réception, renvoi de segments perdus) génèrent le trafic supplémentaire."
      },
      {
        text: "Quelles affirmations sur les adresses MAC sont vraies ? (2 réponses)",
        options: ["Une adresse MAC est une adresse logique.", "Codée sur 48 bits.", "Les 3 premiers octets identifient le fabricant (OUI).", "L'ISO régule les adresses MAC.", "Pas besoin de MAC sur un réseau WAN."],
        correct: [1, 2],
        note: "a est fausse (l'adresse MAC est physique, pas logique) ; d est fausse (c'est l'IEEE, pas l'ISO, qui régule les adresses MAC)."
      },
      {
        text: "Un ordinateur a pour configuration IP : adresse 192.168.34.47, masque 255.255.255.224, passerelle par défaut 192.168.34.1. Quelles affirmations sont vraies ? (3 réponses)",
        options: [
          "L'adresse est une adresse privée.",
          "L'ordinateur ne peut pas communiquer en dehors du réseau local.",
          "Le réseau peut comprendre jusqu'à 126 hôtes.",
          "Le préfixe est /27.",
          "L'adresse est routable sur Internet.",
          "L'adresse est une adresse de diffusion."
        ],
        correct: [0, 1, 3],
        note: "/27 = 255.255.255.224 (d vrai) ; 192.168.x.x = plage privée (a vrai) ; la passerelle 192.168.34.1 est dans le sous-réseau .0/27 alors que l'hôte .47 est dans .32/27 — passerelle hors du sous-réseau de l'hôte, donc injoignable ⟹ pas de communication hors réseau local (b vrai). c est fausse (/27 = 30 hôtes max, pas 126) ; e et f fausses (adresse privée, pas de diffusion)."
      },
      {
        text: "Soit l'adresse 192.168.10.143/26. La position (numéro) de l'hôte est :",
        options: ["143", "256", "254", "15"],
        correct: [3],
        note: "/26 = blocs de 64 ; .143 est dans le bloc 128-191 ; position = 143 − 128 = 15."
      },
      {
        text: "Combien de bits dans une adresse IPv4 ?",
        options: ["32", "64", "128", "256"],
        correct: [0],
        note: "Une adresse IPv4 est codée sur 32 bits."
      },
      {
        text: "Pour découper le réseau 172.30.0.0 en sous-réseaux d'exactement 510 machines chacun, quel masque utiliser ?",
        options: ["255.255.0.0", "255.255.248.0", "255.255.252.0", "255.255.254.0", "255.255.255.0", "255.255.255.128"],
        correct: [3],
        note: "510 machines ⟹ 2⁹−2=510 ⟹ 9 bits d'hôtes ⟹ 23 bits réseau ⟹ /23 = 255.255.254.0."
      },
      {
        text: "Un utilisateur envoie une requête HTTP à un serveur distant. Pendant l'encapsulation, quelle information est ajoutée à la trame pour indiquer la destination ?",
        options: ["L'adresse IP de l'hôte distant", "L'adresse IP de la passerelle", "L'adresse MAC de l'hôte distant", "L'adresse MAC de la passerelle"],
        correct: [3],
        note: "Pour un hôte distant, la trame de couche 2 est adressée à la passerelle (saut suivant), pas à l'hôte final."
      },
      {
        text: "Comment s'appelle le service qui fait le lien entre une adresse IP et un nom de domaine ?",
        options: ["ARP", "HTTP", "DNS", "Internet"],
        correct: [2],
        note: "Résolution nom de domaine ↔ adresse IP."
      },
      {
        text: "Trouve le masque correspondant à l'adresse 10.12.15.78/19.",
        options: ["255.255.0.224", "255.255.248.224", "255.255.224.0", "255.224.0.0"],
        correct: [2],
        note: "/19 = 19 bits réseau = 16 (deux premiers octets) + 3 bits du 3ᵉ octet = 11100000₂ = 224 ⟹ 255.255.224.0."
      }
    ]
  },
  {
    id: "g10_qcm_architecture_web",
    label: "QCM — Architecture, Web, Tableur, Réseaux",
    bloc: "tronc_commun",
    epreuveRef: "g10",
    questions: [
      {
        section: "Dossier 1 — Architecture et Systèmes (suite)",
        text: "Le pipeline dans un processeur permet :",
        options: ["d'augmenter la taille de la mémoire", "d'exécuter plusieurs instructions en parallèle", "de stocker les programmes en ROM", "de réduire la fréquence de l'horloge"],
        correct: [1],
        note: "Le pipeline chevauche les étapes d'exécution de plusieurs instructions."
      },
      {
        text: "Quelle technologie de mémoire est la plus rapide ?",
        options: ["DRAM", "SRAM", "Disque SSD", "Flash"],
        correct: [1],
        note: "Utilisée pour le cache, plus rapide que DRAM, SSD ou Flash (mais plus coûteuse/volumineuse)."
      },
      {
        section: "Dossier 2 — Langages web et développement",
        text: "Langage interprété côté client dans une page web :",
        options: ["PHP", "SQL", "JavaScript", "Python"],
        correct: [2]
      },
      {
        text: "Balise HTML pour insérer une image :",
        options: ["<picture>", "<image>", "<media>", "<img>"],
        correct: [3]
      },
      {
        text: "Protocole standard de transfert des pages web :",
        options: ["FTP", "HTTP", "SMTP", "DNS"],
        correct: [1]
      },
      {
        text: "La balise <head> contient généralement :",
        options: ["le contenu visible", "styles/métadonnées/scripts", "images et vidéos", "le corps principal du site"],
        correct: [1]
      },
      {
        text: "Sélecteur CSS pour cibler un élément par son id :",
        options: ["#id", ".id", "id:", "*id"],
        correct: [0]
      },
      {
        text: "Attribut de <a> définissant le lien de destination :",
        options: ["link", "target", "src", "href"],
        correct: [3]
      },
      {
        text: "Langage exécuté côté serveur pour du contenu dynamique :",
        options: ["HTML", "CSS", "JavaScript", "PHP"],
        correct: [3]
      },
      {
        text: "En CSS, display: flex; sert à :",
        options: ["appliquer une couleur de fond", "créer une mise en page flexible/responsive", "supprimer les marges extérieures", "insérer une image flottante"],
        correct: [1]
      },
      {
        text: "Rôle principal de CSS :",
        options: ["structurer le contenu", "définir le style et la mise en forme", "ajouter de l'interactivité", "gérer les bases de données"],
        correct: [1]
      },
      {
        section: "Dossier 3 — Tableur",
        text: "=AVERAGE(A1:A5) permet de :",
        options: ["sommer A1:A5", "trouver le maximum", "calculer la moyenne", "trier les valeurs"],
        correct: [2]
      },
      {
        text: "=CONCAT(A1;B1) :",
        options: ["additionne A1 et B1", "multiplie A1 et B1", "fusionne en un seul texte", "compare A1 et B1"],
        correct: [2]
      },
      {
        text: "Dans un graphique, une série de données correspond à :",
        options: ["une seule valeur", "un ensemble de cellules représentant une catégorie", "le titre du graphique", "l'axe des abscisses seul"],
        correct: [1]
      },
      {
        text: "=VLOOKUP(25;A1:C10;2;FALSE) permet de :",
        options: ["chercher 25 en 1ʳᵉ colonne et renvoyer la valeur correspondante en 2ᵉ colonne", "sommer la colonne 2", "moyenne des valeurs > 25", "trier A1:C10"],
        correct: [0]
      },
      {
        text: "=RECHERCHEV(valeur;table;col_index;FAUX) :",
        options: ["cherche dans la ligne", "cherche dans la première colonne et retourne une valeur correspondante", "additionne une colonne", "vérifie l'existence d'une valeur"],
        correct: [1]
      },
      {
        text: "Le tableau croisé dynamique permet de :",
        options: ["trier des données", "représenter en graphique", "résumer/analyser de grandes quantités de données", "fusionner des cellules"],
        correct: [2]
      },
      {
        section: "Dossier 4 — Réseaux informatiques",
        text: "Commande listant les fichiers d'un répertoire avec leurs permissions :",
        options: ["cat", "ls -l", "chmod", "ps -aux"],
        correct: [1],
        note: "Format long affichant les permissions, propriétaire, taille, date."
      },
      {
        text: "Type d'attaque consistant à saturer un serveur de requêtes :",
        options: ["Phishing", "Man-in-the-middle", "DDoS", "Injection SQL"],
        correct: [2],
        note: "Saturation volontaire d'un serveur par un afflux massif de requêtes."
      },
      {
        text: "Protocole utilisé pour envoyer des e-mails :",
        options: ["HTTP", "FTP", "SMTP", "DNS"],
        correct: [2],
        note: "Protocole d'envoi des e-mails (POP3/IMAP servent à la réception)."
      },
      {
        text: "Un mot de passe robuste doit contenir :",
        options: ["seulement des chiffres", "seulement des lettres", "lettres, chiffres, symboles", "être le plus court possible"],
        correct: [2],
        note: "Un mot de passe robuste mélange lettres, chiffres et symboles."
      },
      {
        text: "Fichier contenant les comptes utilisateurs sous Linux :",
        options: ["/etc/hosts", "/etc/passwd", "/etc/network", "/etc/shadow"],
        correct: [1],
        note: "Liste les comptes utilisateurs (les hachages de mots de passe sont dans /etc/shadow)."
      },
      {
        text: "Quelle adresse IP est une adresse privée ?",
        options: ["8.8.8.8", "172.16.5.10", "200.10.5.4", "150.10.2.2"],
        correct: [1],
        note: "Plage privée RFC 1918 (172.16.0.0–172.31.255.255) ; les trois autres sont des adresses publiques."
      }
    ]
  },
  {
    id: "g20_reseaux_serie_f",
    label: "QCM Réseaux — Série F (Notions Fondamentales)",
    bloc: "tronc_commun",
    epreuveRef: "g20",
    questions: [
      {
        text: "Commandes Windows affichant la configuration IP actuelle (2 réponses) :",
        options: ["configip", "ifconfig", "ipconfig", "winpcfg", "winipcfg"],
        correct: [2, 4],
        note: "ipconfig (Windows moderne) et winipcfg (anciennes versions) ; ifconfig est la commande Linux/Unix."
      },
      {
        text: "Représentation décimale de 11010011 :",
        options: ["203", "204", "211", "212"],
        correct: [2],
        note: "11010011₂ = 128+64+16+2+1 = 211."
      },
      {
        text: "Représentation binaire de 111 :",
        options: ["01101111", "01111101", "11110111", "11101101"],
        correct: [0],
        note: "111 = 64+32+8+4+2+1 = 01101111₂."
      },
      {
        text: "Protocoles de la couche transport TCP/IP (2 réponses) :",
        options: ["FTP", "UDP", "SMTP", "TFTP", "TCP"],
        correct: [1, 4],
        note: "FTP/SMTP/TFTP sont des protocoles applicatifs, pas transport."
      },
      {
        text: "Technologies WAN (2 réponses) :",
        options: ["Connexion DSL", "Ethernet", "Ethernet sans fil", "Service T1", "Token Ring"],
        correct: [0, 3],
        note: "Ethernet, Ethernet sans fil et Token Ring sont des technologies LAN."
      },
      {
        text: "Qu'est-ce que l'atténuation ?",
        options: ["Opposition au flux du courant", "Mesure des signaux électriques dans le temps", "Dégradation d'un signal traversant un support de transmission", "Volume de trafic dans le support"],
        correct: [2],
        note: "L'atténuation est la perte de puissance d'un signal en traversant un support."
      },
      {
        text: "Éléments nécessaires pour que le courant circule (3 réponses) :",
        options: ["Boucle fermée", "Équipement générateur de bits", "Matériau isolant", "Source de tension", "Charge", "Commutateur"],
        correct: [0, 3, 4],
        note: "Boucle fermée + source de tension + charge sont les 3 conditions physiques minimales d'un circuit électrique. Un isolant empêche le courant ; le reste n'est pas indispensable au principe de base."
      },
      {
        text: "Propositions correctes sur CSMA/CD (3 réponses) :",
        options: ["Méthode d'accès utilisée dans les LAN", "Méthode utilisée dans les WAN FDDI", "Un périphérique vérifie la disponibilité du média avant transmission", "Un équipement transmet sans vérifier le média", "Plusieurs équipements transmettent simultanément", "Un seul équipement à la fois peut transmettre"],
        correct: [0, 2, 5],
        note: "CSMA/CD est une méthode LAN où chaque équipement écoute le média avant d'émettre, et un seul transmet à la fois (sinon collision). FDDI utilise un jeton, pas CSMA/CD."
      },
      {
        text: "(Schéma source : PC — Hub — Routeur, non reproduit ici) Quels équipements doivent disposer d'une adresse MAC ?",
        options: ["Uniquement le PC", "Uniquement le routeur", "Le PC et le routeur", "Le PC, le concentrateur et le routeur", "Le PC, l'imprimante et le routeur"],
        correct: [2],
        note: "Le concentrateur (hub) opère en couche 1 et n'a pas besoin d'adresse MAC, contrairement aux équipements actifs en couche 2/3."
      },
      {
        text: "Nombre de réseaux et d'hôtes utilisables pour 192.168.50.0/27 :",
        options: ["4/62", "6/64", "32/8", "6/30", "8/32", "2/8"],
        correct: [3],
        note: "/27 depuis une base /24 emprunte 3 bits (8 sous-réseaux possibles, 6 utilisables selon la convention classique excluant les sous-réseaux tout-à-zéro/tout-à-un) ; 5 bits d'hôtes restants ⟹ 2⁵−2=30 hôtes utilisables."
      },
      {
        text: "Définition de la latence :",
        options: ["Bruit externe d'un câble", "Dégradation d'un signal dans un média", "Temps pour qu'une carte réseau place une trame sur le média", "Délai entre le départ d'une trame et son arrivée à destination"],
        correct: [3],
        note: "La latence est le délai de transmission entre la source et la destination."
      },
      {
        text: "Équipements pouvant prolonger un domaine de collision (2 réponses) :",
        options: ["Commutateur", "Concentrateur", "Pont", "Routeur", "Répéteur"],
        correct: [1, 4],
        note: "Ces équipements régénèrent le signal sans segmenter le domaine de collision, contrairement au commutateur, au pont ou au routeur."
      },
      {
        text: "Masques de sous-réseau utilisables pour subdiviser un réseau de classe B (2 réponses) :",
        options: ["255.0.0.0", "255.255.0.0", "255.192.255.0", "255.255.224.0", "255.255.252.0", "255.255.255.128"],
        correct: [3, 4],
        note: "255.255.224.0 (/19) et 255.255.252.0 (/22) sont des masques valides et contigus, plus longs que le masque par défaut de classe B (/16). 255.0.0.0 est trop court (invalide) et 255.192.255.0 n'est pas contigu (invalide). NB : 255.255.255.128 serait également valide en toute rigueur — vérifie sur ton propre sujet si les options diffèrent."
      },
      {
        text: "Quelle couche OSI offre des services fiables et orientés connexion ?",
        options: ["Application", "Présentation", "Session", "Transport", "Réseau"],
        correct: [3],
        note: "TCP (couche transport) offre un service fiable et orienté connexion."
      },
      {
        text: "Que vérifie ping 127.0.0.1 ?",
        options: ["La configuration TCP/IP locale (test de bouclage interne)", "La connexion à l'hôte distant 127.0.0.1", "Si le routeur est atteignable", "La route des paquets vers 127.0.0.1"],
        correct: [0],
        note: "127.0.0.1 est l'adresse de bouclage interne (loopback) : le ping teste la pile TCP/IP locale, pas le réseau."
      },
      {
        text: "À quel type d'adresse correspond 192.168.17.111/28 ?",
        options: ["Adresse hôte", "Adresse réseau", "Adresse de broadcast", "Adresse de multicast"],
        correct: [2],
        note: "/28 = blocs de 16 ; .111 est la dernière adresse du bloc 96–111 ⟹ adresse de diffusion de ce sous-réseau."
      },
      {
        text: "Quand utiliser un câble droit ?",
        options: ["Routeur via port console", "Commutateur à commutateur", "Hôte à commutateur", "Routeur à routeur"],
        correct: [2],
        note: "Câble droit entre équipements de types différents."
      },
      {
        text: "Quand utiliser un câble croisé ?",
        options: ["Hôte au routeur via port console", "Hôte à commutateur", "Hôte à un autre hôte", "Commutateur à routeur"],
        correct: [2],
        note: "Câble croisé entre équipements de même type."
      },
      {
        text: "À quel type d'adresse correspond 192.168.17.134/29 ?",
        options: ["Adresse hôte", "Adresse réseau", "Adresse de broadcast", "Adresse de multicast"],
        correct: [0],
        note: "/29 = blocs de 8 ; .134 est dans le bloc 128–135 (réseau .128, broadcast .135) ⟹ .134 est une adresse hôte valide (avant-dernière du bloc)."
      },
      {
        text: "Ordre d'encapsulation des données en descendant le modèle OSI :",
        options: [
          "Données, segments, trames, paquets, bits",
          "Données, paquets, segments, trames, bits",
          "Données, segments, paquets, trames, bits",
          "Données, paquets, trames, segments, bits"
        ],
        correct: [2],
        note: "Encapsulation descendante : Application (données) → Transport (segments) → Réseau (paquets) → Liaison (trames) → Physique (bits)."
      }
    ]
  },
  {
    id: "tc_architecture_excel_reseaux",
    label: "QCM — Architecture, Excel, Réseaux",
    bloc: "tronc_commun",
    epreuveRef: "tc_architecture_excel_reseaux",
    // 2 questions du sujet source exclues (pas de conversion fiable en QCM) :
    // Dossier 1 Q5 (chipset) — options c-f explicitement illisibles dans le scan source ;
    // Dossier 2 Q3 (formule G4) — toutes les options du sujet référencent B4 au lieu de D4
    // (coquille probable du document original), aucune n'est donc réellement correcte.
    // Voir enonce.md/corrige.md du dossier pour le detail.
    questions: [
      {
        section: "Dossier 1 — Architecture et Technologie des Ordinateurs",
        text: "L'ordinateur est doté d'un processeur Core i5 donc :",
        options: ["de 2 processeurs", "de 5 processeurs", "de 2×5 processeurs", "de 2×5 poumons", "de 2 unités de traitement"],
        correct: [4],
        note: "Le tableau précise « 2 cœurs » : un processeur multicœur regroupe plusieurs unités de traitement physiques dans une seule puce (ce n'est pas 2 processeurs séparés)."
      },
      {
        text: "La mémoire cache :",
        options: ["est une partie de la mémoire RAM", "est une mémoire qui cache une partie de la mémoire RAM", "est une mémoire qui accélère le traitement du processeur", "est une mémoire cachée dans la mémoire RAM et qui contient des données confidentielles"],
        correct: [2],
        note: "La mémoire cache est une mémoire très rapide, proche du processeur, qui accélère le traitement en stockant les données/instructions les plus fréquemment utilisées."
      },
      {
        text: "Le sigle SATA se définit comme :",
        options: ["Simple Advanced Technology Adapted", "Simple Adapted Technology Advanced", "Serial Advanced Technology Attachment", "Serial Attachment Technology Advanced", "Serial Advanced Technology Adapted"],
        correct: [2],
        note: "Acronyme officiel de l'interface de stockage SATA."
      },
      {
        text: "Le système d'exploitation FreeDOS 2.0 :",
        options: ["est et se démarque du MS-DOS", "est libre et compatible avec le MS-DOS", "est plus performant que le MS-DOS", "aide le MS-DOS à être libre", "est sensible au MS-DOS"],
        correct: [1],
        note: "FreeDOS est un système d'exploitation libre (open-source) conçu pour être compatible avec les logiciels/commandes du MS-DOS."
      },
      {
        section: "Dossier 2 — Tableur Excel",
        text: "Afin de rendre opérationnelle la feuille stock, les cellules de formules sont :",
        options: ["B4:B16 ; C4:C16 ; G4:G16", "B4:B16 ; E4:E16 ; G4:G16", "E4:E16 ; C4:C16 ; G4:G16", "C4:C16 ; G4:G16", "C4:C16 ; G4:G16 ; D4:D16"],
        correct: [3],
        note: "Seules la Désignation (déduite du CODE par recherche) et la Qté restante (calculée) sont des formules ; Dates, CODE, Qté initiale, Entrées et Sorties sont des données saisies manuellement."
      },
      {
        text: "Choisir la bonne formule à mettre dans la cellule C4 :",
        options: [
          "=RECHERCHEV(stock!B4;stock!B$5:C$9;2)",
          "Aucune formule",
          "=RECHERCHEV(materiel!B4;materiel!B$5:C$9;2)",
          "=RECHERCHEV(stock!B4;materiel!B$5:C$9;2)",
          "=RECHERCHEH(stock!B4;materiel!B$5:C$9;2)"
        ],
        correct: [3],
        note: "RECHERCHEV (recherche verticale) est adapté car les codes matériel sont rangés en colonne dans la feuille materiel ; la valeur cherchée est le code en B4 (feuille stock), et la table de recherche se trouve dans l'autre feuille, materiel (pas stock, ce qui élimine l'option a) — d'où les références absolues B$5:C$9. (Le sujet source liste deux fois la même formule RECHERCHEH en options e/f — fusionnées ici.)"
      },
      {
        text: "La formule dans les cellules C5:C16 :",
        options: ["recopie la formule de la cellule C4", "recopie vers le bas la formule de la cellule C4", "recopie vers la droite la formule de la cellule C4", "recopie vers la gauche la formule de la cellule C4", "recopie vers la droite la formule de la cellule C4 puis vers le bas celle de B4"],
        correct: [1],
        note: "C4:C16 est une recopie verticale (même colonne, lignes différentes) : Excel adapte automatiquement les références relatives ligne par ligne en recopiant la formule de C4 vers le bas."
      },
      {
        section: "Dossier 3 — Réseaux informatiques",
        text: "Afin d'accéder à Internet, l'entreprise a besoin de :",
        options: ["un FAI", "un switch", "un routeur", "un modem", "un hub"],
        correct: [0],
        note: "Sans abonnement auprès d'un Fournisseur d'Accès Internet, aucun équipement (routeur, modem...) ne permet à lui seul de rejoindre Internet ; le FAI est le prérequis fondamental."
      },
      {
        text: "Les ordinateurs des bureaux doivent communiquer. L'adresse d'un ordinateur du réseau est 127.0.0.1. Il s'agit de :",
        options: ["l'adresse IP de l'ordinateur", "l'adresse MAC de l'ordinateur", "l'adresse de bouclage", "l'adresse de sous-réseau", "l'adresse du réseau"],
        correct: [2],
        note: "127.0.0.1 est l'adresse de loopback standard : elle désigne la machine elle-même, quel que soit son adresse IP réelle sur le réseau."
      },
      {
        text: "Pour vérifier l'adresse IP d'une machine, on utilise la commande :",
        options: ["ping", "ping /a", "ping /all", "ipconfig", "ipconfig /p", "ipconfig /all"],
        correct: [3],
        note: "Sous Windows, ipconfig (sans option) affiche déjà l'adresse IP courante de la machine ; ipconfig /all (option f) donne des informations supplémentaires (MAC, DNS, bail DHCP...) mais n'est pas indispensable pour la simple vérification de l'IP."
      },
      {
        text: "Les ordinateurs du réseau se voient assigner automatiquement une adresse IP. Cette attribution est possible grâce :",
        options: ["au routeur", "au switch", "au serveur DNS", "au serveur DHCP", "au serveur FTP"],
        correct: [3],
        note: "Dynamic Host Configuration Protocol : attribue automatiquement une adresse IP (et les paramètres réseau associés) aux machines du réseau."
      },
      {
        text: "Le serveur de nom de domaine :",
        options: ["partage des noms aux ordinateurs", "permet de donner un nom à chaque composant de l'ordinateur", "permet de faire correspondre les adresses IP aux URL", "permet de donner des URL aux sites web", "permet de nommer un site web"],
        correct: [2],
        note: "Le DNS (Domain Name System) traduit les noms de domaine/URL, faciles à retenir pour l'humain, en adresses IP utilisées par les machines pour communiquer."
      }
    ]
  },
  {
    id: "tc_qcm_web_tableur_reseaux",
    label: "QCM — Architecture, Web, Tableur, Réseaux (Tronc Commun)",
    bloc: "tronc_commun",
    epreuveRef: "tc_qcm_web_tableur_reseaux",
    questions: [
      {
        section: "Dossier 1 — Architecture et technologie des ordinateurs",
        text: "Le bus de données d'un ordinateur sert à :",
        options: ["Transporter uniquement des instructions", "Transporter uniquement des adresses", "Transporter des données entre CPU, mémoire et périphériques", "Gérer la synchronisation de l'horloge interne"],
        correct: [2],
        note: "Le bus de données transporte les données échangées entre le CPU, la mémoire et les périphériques (le bus d'adresses et le bus de contrôle ont des rôles distincts)."
      },
      {
        text: "Quelle mémoire est non volatile et programmable électriquement ?",
        options: ["EEPROM", "Cache L2", "RAM", "ROM"],
        correct: [0],
        note: "Electrically Erasable Programmable ROM : non volatile, et effaçable/reprogrammable électriquement (contrairement à une ROM classique gravée une fois)."
      },
      {
        text: "Dans l'architecture de Von Neumann, programme et données sont :",
        options: ["Stockés séparément dans deux mémoires différentes", "Codés en langage naturel", "Inaccessibles au CPU", "Stockés ensemble dans la même mémoire"],
        correct: [3],
        note: "Principe fondamental de l'architecture de Von Neumann : programme et données partagent la même mémoire centrale (contrairement à l'architecture Harvard qui les sépare)."
      },
      {
        text: "Le débit d'un bus est généralement mesuré en :",
        options: ["Hertz (Hz)", "Octets par cycle", "Bits par seconde (bps)", "Instructions par seconde"],
        correct: [2],
        note: "Unité standard de débit d'un bus ou d'une liaison de données."
      },
      {
        text: "Un registre du processeur est :",
        options: ["Une mémoire lente de grande capacité", "Une mémoire très rapide mais de faible capacité", "Une mémoire externe", "Une mémoire morte programmable"],
        correct: [1],
        note: "Les registres sont intégrés au processeur : accès quasi instantané, mais capacité minime (quelques octets)."
      },
      {
        text: "La mémoire vive (RAM) est dite volatile car :",
        options: ["Elle est protégée par mot de passe", "Elle se vide quand l'alimentation est coupée", "Elle ne peut être écrite qu'une seule fois", "Elle est toujours protégée contre l'effacement"],
        correct: [1],
        note: "La RAM perd son contenu dès que l'alimentation électrique est coupée — c'est la définition même de la volatilité."
      },
      {
        text: "Le rôle de l'horloge interne d'un processeur est :",
        options: ["Gérer l'accès disque dur", "Fournir la cadence d'exécution des instructions", "Démarrer le système d'exploitation", "Sauvegarder automatiquement les données"],
        correct: [1],
        note: "L'horloge interne cadence le rythme d'exécution des instructions (fréquence en Hz/GHz)."
      },
      {
        text: "Quel périphérique est considéré comme une mémoire de masse ?",
        options: ["Clavier", "Imprimante", "Écran", "Disque dur"],
        correct: [3],
        note: "Une mémoire de masse stocke durablement de grands volumes de données ; clavier/écran/imprimante sont des périphériques d'E/S, pas de stockage."
      },
      {
        text: "Le pipeline dans un processeur permet :",
        options: ["D'augmenter la taille de la mémoire", "D'exécuter plusieurs instructions en parallèle", "De stocker les programmes en ROM", "De réduire la fréquence de l'horloge"],
        correct: [1],
        note: "Le pipeline découpe l'exécution des instructions en étages traités en parallèle (chevauchement), augmentant le débit d'instructions sans changer la fréquence."
      },
      {
        text: "Quelle technologie de mémoire est la plus rapide ?",
        options: ["DRAM", "SRAM", "Disque SSD", "Mémoire Flash"],
        correct: [1],
        note: "La SRAM (mémoire cache) est plus rapide que la DRAM (RAM principale), elle-même plus rapide que les mémoires de masse (SSD, Flash)."
      },
      {
        section: "Dossier 2 — Langages web et développement",
        text: "Quel langage est interprété côté client dans une page web ?",
        options: ["PHP", "SQL", "JavaScript", "Python"],
        correct: [2],
        note: "Seul langage de cette liste exécuté directement dans le navigateur (côté client) ; PHP/SQL/Python sont côté serveur."
      },
      {
        text: "Quelle balise HTML est utilisée pour insérer une image ?",
        options: ["<picture>", "<image>", "<media>", "<img>"],
        correct: [3],
        note: "Balise HTML standard d'insertion d'image (auto-fermante, attribut src)."
      },
      {
        text: "Le protocole standard utilisé pour le transfert des pages web est :",
        options: ["FTP", "HTTP", "SMTP", "DNS"],
        correct: [1],
        note: "HyperText Transfer Protocol, protocole de transfert des pages web."
      },
      {
        text: "Dans une page HTML, la balise <head> contient généralement :",
        options: ["Le contenu visible de la page", "Les styles, métadonnées et scripts", "Les images et vidéos", "Le corps principal du site"],
        correct: [1],
        note: "<head> contient les métadonnées, liens vers feuilles de style et scripts — le contenu visible se trouve dans <body>."
      },
      {
        text: "Quel sélecteur CSS permet de cibler un élément par son identifiant (id) ?",
        options: ["#id", ".id", "id:", "*id"],
        correct: [0],
        note: "En CSS, # cible un identifiant unique, . cible une classe."
      },
      {
        text: "Quel attribut de la balise <a> définit le lien de destination ?",
        options: ["link", "target", "src", "href"],
        correct: [3],
        note: "Hypertext REFerence, définit l'URL de destination du lien."
      },
      {
        text: "Quel langage est exécuté côté serveur pour générer du contenu dynamique ?",
        options: ["HTML", "CSS", "JavaScript (client)", "PHP"],
        correct: [3],
        note: "Langage serveur qui génère dynamiquement le HTML avant envoi au navigateur."
      },
      {
        text: "En CSS, la propriété display: flex; est utilisée pour :",
        options: ["Appliquer une couleur de fond", "Créer une mise en page flexible et responsive", "Supprimer les marges extérieures", "Insérer une image flottante"],
        correct: [1],
        note: "display: flex active le modèle de mise en page Flexbox, adapté aux interfaces responsives."
      },
      {
        text: "Quel est le rôle principal de CSS dans le développement web ?",
        options: ["Structurer le contenu", "Définir le style et la mise en forme des pages", "Ajouter de l'interactivité", "Gérer les bases de données"],
        correct: [1],
        note: "CSS définit l'apparence (styles, mise en page) ; HTML structure le contenu, JavaScript gère l'interactivité."
      },
      {
        section: "Dossier 3 — Tableur",
        text: "Dans un tableur, la fonction =AVERAGE(A1:A5) permet de :",
        options: ["Trouver la somme des valeurs de A1 à A5", "Trouver le maximum des valeurs de A1 à A5", "Calculer la moyenne des valeurs de A1 à A5", "Trier les valeurs de A1 à A5"],
        correct: [2],
        note: "AVERAGE (= MOYENNE en français) calcule la moyenne arithmétique de la plage."
      },
      {
        text: "Dans Excel, que fait la fonction =CONCAT(A1;B1) ?",
        options: ["Additionne les valeurs numériques de A1 et B1", "Multiplie les valeurs de A1 et B1", "Fusionne le contenu de A1 et B1 en un seul texte", "Compare les contenus de A1 et B1"],
        correct: [2],
        note: "CONCAT/CONCATENER assemble plusieurs valeurs textuelles en une seule chaîne."
      },
      {
        text: "Dans un graphique de tableur, la série de données correspond à :",
        options: ["Une seule valeur numérique", "Un ensemble de cellules représentant une catégorie de données", "Le titre du graphique", "L'axe des abscisses uniquement"],
        correct: [1],
        note: "Une série de données regroupe l'ensemble des cellules représentant une même catégorie/variable tracée sur le graphique."
      },
      {
        text: "La fonction =VLOOKUP(25;A1:C10;2;FALSE) permet de :",
        options: ["Chercher la valeur 25 dans la première colonne du tableau A1:C10 et renvoyer la valeur correspondante de la 2ᵉ colonne", "Calculer la somme de la colonne 2 dans A1:C10", "Trouver la moyenne des valeurs supérieures à 25", "Trier le tableau A1:C10"],
        correct: [0],
        note: "VLOOKUP/RECHERCHEV cherche une valeur dans la première colonne de la plage et renvoie la valeur de la colonne indiquée (ici la 2ᵉ) sur la même ligne."
      },
      {
        text: "Que fait la fonction =RECHERCHEV(valeur;table;col_index;FAUX) ?",
        options: ["Cherche une valeur dans la ligne", "Cherche une valeur dans la première colonne et retourne une valeur correspondante", "Additionne les valeurs d'une colonne", "Vérifie si une valeur existe"],
        correct: [1],
        note: "Description générale de RECHERCHEV : recherche verticale dans la première colonne, retour d'une valeur associée."
      },
      {
        text: "Que permet le « tableau croisé dynamique » ?",
        options: ["Trier des données", "Représenter des données sous forme de graphique", "Résumer et analyser de grandes quantités de données", "Fusionner des cellules"],
        correct: [2],
        note: "Un tableau croisé dynamique (TCD) synthétise, regroupe et analyse de grands volumes de données selon plusieurs axes."
      },
      {
        section: "Dossier 4 — Réseaux informatiques",
        text: "Quelle commande permet de lister les fichiers d'un répertoire en affichant leurs permissions ?",
        options: ["cat", "ls -l", "chmod", "ps -aux"],
        correct: [1],
        note: "Affiche la liste détaillée d'un répertoire, incluant les permissions (droits rwx), propriétaire, taille, date."
      },
      {
        text: "Quel type d'attaque consiste à saturer un serveur de requêtes ?",
        options: ["Phishing", "Man-in-the-middle", "DDoS", "SQL Injection"],
        correct: [2],
        note: "Distributed Denial of Service : sature un serveur de requêtes pour le rendre indisponible."
      },
      {
        text: "Quel protocole est utilisé pour envoyer des e-mails ?",
        options: ["HTTP", "FTP", "SMTP", "DNS"],
        correct: [2],
        note: "Simple Mail Transfer Protocol, protocole d'envoi des e-mails."
      },
      {
        text: "Un mot de passe robuste doit contenir :",
        options: ["Seulement des chiffres", "Seulement des lettres", "Lettres, chiffres, symboles", "Être le plus court possible"],
        correct: [2],
        note: "Un mot de passe robuste combine lettres (majuscules/minuscules), chiffres et symboles pour résister aux attaques par force brute."
      },
      {
        text: "Quel fichier contient les comptes utilisateurs sous Linux ?",
        options: ["/etc/hosts", "/etc/passwd", "/etc/network", "/etc/shadow"],
        correct: [1],
        note: "Fichier système Linux listant les comptes utilisateurs (le fichier /etc/shadow stocke séparément les mots de passe chiffrés)."
      },
      {
        text: "Quelle adresse IP est une adresse privée ?",
        options: ["8.8.8.8", "172.16.5.10", "200.10.5.4", "150.10.2.2"],
        correct: [1],
        note: "Appartient à la plage privée 172.16.0.0 – 172.31.255.255 (RFC 1918) ; les trois autres sont des adresses publiques."
      }
    ]
  },
  {
    id: "g7_telecommunications",
    label: "Télécommunications — synthèse & QCM",
    bloc: "specialite",
    epreuveRef: "g7",
    questions: [
      {
        text: "Rôle principal d'un émetteur :",
        options: ["convertir les signaux en données numériques", "convertir les données en signaux pour la transmission", "recevoir et transformer les signaux", "augmenter la bande passante"],
        correct: [1]
      },
      {
        text: "Signal représenté par des impulsions binaires (0/1) :",
        options: ["analogique", "numérique", "électromagnétique", "radio"],
        correct: [1]
      },
      {
        text: "Technique de modulation qui varie l'amplitude du signal porteur :",
        options: ["PM", "FM", "AM", "PWM"],
        correct: [2]
      },
      {
        text: "Principe du multiplexage TDM :",
        options: ["fréquences différentes sur le même canal", "signaux en alternance à différents intervalles de temps", "plusieurs canaux pour le même signal", "compression avant transmission"],
        correct: [1],
        note: "Ne pas confondre FDM (bandes de fréquence différentes, simultané) et TDM (même bande, alternance dans le temps)."
      },
      {
        text: "Protocole garantissant la livraison fiable des données sur Internet :",
        options: ["HTTP", "FTP", "TCP", "UDP"],
        correct: [2]
      },
      {
        text: "Médium le mieux adapté aux communications très haute vitesse longue distance :",
        options: ["cuivre", "fibre optique", "ondes radio", "micro-ondes"],
        correct: [1]
      },
      {
        text: "Norme définissant les protocoles Wi-Fi :",
        options: ["IEEE 802.3", "IEEE 802.11", "IEEE 802.15", "IEEE 802.16"],
        correct: [1]
      },
      {
        text: "Principal avantage de la modulation numérique sur l'analogique :",
        options: ["moins de bruit et d'interférences", "moins de bande passante requise", "moins de puissance nécessaire", "plus de distance de transmission"],
        correct: [0]
      },
      {
        text: "Terme désignant le temps de trajet d'un signal d'un point à un autre :",
        options: ["bande passante", "latence", "débit", "atténuation"],
        correct: [1]
      },
      {
        text: "Technologie transmettant plusieurs signaux simultanément via des bandes de fréquence différentes :",
        options: ["TDM", "FDM", "WDM", "CDM"],
        correct: [1],
        note: "Multiplexage par Répartition en Fréquence."
      }
    ]
  },
  {
    id: "specialite_qcm_uml_bdd_poo_reseaux",
    label: "QCM — UML, BDD, POO, Réseaux",
    bloc: "specialite",
    epreuveRef: "specialite_qcm_uml_bdd_poo_reseaux",
    questions: [
      {
        section: "Dossier I — Modélisation UML",
        text: "Que signifie une relation « include » entre les cas d'utilisation A et B (A → B) ?",
        options: ["A est réalisé avant B", "A a toujours besoin du cas d'utilisation B", "A peut éventuellement avoir besoin de B", "B peut éventuellement avoir besoin de A"],
        correct: [1],
        note: "A → B en <<include>> signifie que l'exécution de A requiert systématiquement celle de B (contrairement à <<extend>>, qui est conditionnel/optionnel)."
      },
      {
        text: "On considère une association entre la classe Patient et la classe Consultation. Quelle multiplicité mettre du côté Patient ?",
        options: ["0..1", "0..*", "1..*", "1..1"],
        correct: [3],
        note: "La multiplicité indiquée à l'extrémité Patient d'une association exprime combien d'instances de Patient sont liées à une instance de Consultation : une consultation concerne toujours exactement un patient."
      },
      {
        text: "Entre une classe Salle et une classe Table, quelle relation est adéquate ?",
        options: ["Composition", "Association", "Héritage", "Agrégation"],
        correct: [0],
        note: "Une table appartient à une salle donnée et n'a pas de sens en dehors d'elle (lien fort, losange plein)."
      },
      {
        text: "Entre une classe Répertoire et une classe Fichier, quelle relation est adéquate ?",
        options: ["Composition", "Association", "Héritage", "Agrégation"],
        correct: [0],
        note: "Un fichier n'existe pas indépendamment de son répertoire ; supprimer le répertoire supprime ses fichiers — exemple classique de composition."
      },
      {
        text: "Que doit-on faire lors de l'analyse des besoins principaux d'un projet logiciel ?",
        options: ["Définir toutes les informations nécessaires du futur logiciel", "Découvrir les acteurs et les fonctionnalités du futur logiciel", "Décrire une fonctionnalité du futur logiciel", "Définir les grandes parties du logiciel à créer"],
        correct: [1]
      },
      {
        text: "Une association binaire est une association bidirectionnelle.",
        options: ["Vrai", "Faux"],
        correct: [1],
        note: "« Binaire » qualifie l'arité de l'association (elle relie exactement 2 classes), pas sa navigabilité. Une association binaire peut très bien être unidirectionnelle."
      },
      {
        section: "Dossier II — Bases de Données",
        text: "Quelle clause faut-il utiliser pour modifier le champ existant d'une table ?",
        options: ["ALTER", "FROM", "SELECT", "MODIFY"],
        correct: [0],
        note: "ALTER TABLE ... MODIFY/CHANGE ... sert à modifier la structure d'une table existante."
      },
      {
        text: "Quelle clause faut-il utiliser pour filtrer les groupes ?",
        options: ["HAVING", "FROM", "WHERE", "SELECT"],
        correct: [0],
        note: "WHERE filtre les lignes avant regroupement, HAVING filtre les groupes après GROUP BY."
      },
      {
        text: "Pour quel type de données le nombre d'octets utilisés dépend des données d'entrée ?",
        options: ["Varchar", "Char", "les deux Varchar et Char", "Aucune de ces réponses"],
        correct: [0],
        note: "Type à longueur variable : l'espace occupé dépend de la donnée réellement stockée ; Char réserve toujours une longueur fixe."
      },
      {
        text: "Schéma : agent(Numagent, nom, prenom, salaire, qualification, departement). Quelle est la requête pour obtenir le salaire moyen des agents de qualification « programmeur » ?",
        options: [
          "Select Numagent, salaire from agent where qualification=\"programmeur\";",
          "Select Numagent, moyenne(salaire) from agent where qualification=\"programmeur\";",
          "Select moyenne(salaire) from agent where qualification=\"programmeur\";",
          "Select avg(salaire) from agent where qualification=\"programmeur\";"
        ],
        correct: [3],
        note: "AVG() est la fonction d'agrégation SQL standard pour une moyenne (moyenne() n'existe pas en SQL) ; inclure Numagent dans le SELECT sans GROUP BY serait de plus syntaxiquement invalide aux côtés d'un agrégat."
      },
      {
        text: "Quelle est la requête pour obtenir le salaire minimum par département ?",
        options: [
          "Select min(sal), departement from agent;",
          "Select Numagent, min(sal) from agent group by departement;",
          "Select departement, min(sal) from employes group by departement;",
          "Select min(sal) from agent group by departement;"
        ],
        correct: [2],
        note: "Structurellement, seule la forme SELECT departement, MIN(sal) FROM ... GROUP BY departement; est correcte (les options a et d omettent une information ou une clause nécessaire, b regroupe sur un critère incohérent avec la colonne affichée). Cependant l'option c référence une table employes qui n'existe pas dans le schéma donné (agent) — vraisemblablement une coquille du document source pour agent. Réponse attendue : la structure de c, appliquée à la table agent."
      },
      {
        section: "Dossier III — Programmation orientée objet (Java ou C++)",
        text: "Quel est le modificateur d'accès le plus contraignant ?",
        options: ["private", "public", "protected", "package"],
        correct: [0]
      },
      {
        text: "En Java ou C++, une association (dans un diagramme de classes UML) est-elle implémentée par ?",
        options: ["une variable d'instance", "une opération", "une variable de classe", "un constructeur"],
        correct: [0]
      },
      {
        text: "Un rôle (dans un diagramme de classes UML) se traduit-il en Java par ?",
        options: ["un nom de variable", "une association", "un constructeur", "une opération"],
        correct: [0]
      },
      {
        text: "À quoi servent les constructeurs ?",
        options: ["Initialiser les attributs pour obtenir des objets", "Construire les membres de données", "À la fois initialiser les objets et construire les données membres", "Supprimer les objets"],
        correct: [2]
      },
      {
        text: "Quelle est la sortie du code C++ suivant ? class Calculer { int x, y; public: void val(int, int); int somme() { return (x + y); } }; void Calculer::val(int a, int b) { x = ++a; y = b++; } Calculer::Calculer() { x = 0; y = 0; } int main() { Calculer calcul; calcul.val(5, 10); cout << \"La somme = \" << calcul.somme(); return 0; }",
        options: ["La somme = 16", "La somme = 17", "La somme = 15"],
        correct: [0],
        note: "val(5, 10) : x = ++a (pré-incrément : a devient 6 avant l'affectation) ⟹ x = 6 ; y = b++ (post-incrément : y reçoit la valeur avant incrémentation) ⟹ y = 10. somme() = x + y = 16. (Le second argument était partiellement illisible dans le scan source et a été reconstitué à 10 par cohérence avec les options proposées ; le raisonnement — x = argument+1, y = argument — reste valable quelle que soit sa valeur exacte.)"
      },
      {
        section: "Dossier IV — Téléinformatique et Réseaux",
        text: "Laquelle des propositions suivantes correspond à une topologie logique ?",
        options: ["Étoile", "Personal Area Network (PAN)", "Token Ring", "Bus"],
        correct: [2],
        note: "Étoile et Bus décrivent un câblage physique ; Token Ring désigne une méthode d'accès/circulation logique du jeton, exemple classique de topologie logique indépendante du câblage réel."
      },
      {
        text: "Quelle est la plage d'hôtes valide dont l'adresse IP 172.16.10.22 / 255.255.255.240 fait partie ?",
        options: ["172.16.10.20 à 172.16.10.22", "172.16.10.1 à 172.16.10.255", "172.16.10.16 à 172.16.10.23", "172.16.10.17 à 172.16.10.31", "172.16.10.17 à 172.16.10.30"],
        correct: [4],
        note: "Masque /28 (255.255.255.240) ⟹ blocs de 16 adresses. 172.16.10.22 appartient au bloc .16–.31 : réseau .16, diffusion .31, plage hôtes utilisable = .17 à .30."
      },
      {
        text: "Dans le modèle OSI, le switch est un périphérique de la couche :",
        options: ["Réseau", "Liaison de données", "Application", "Physique"],
        correct: [1]
      },
      {
        text: "Quel protocole est utilisé pour trouver l'adresse MAC d'un périphérique local ?",
        options: ["ICMP", "IP", "ARP", "RARP"],
        correct: [2]
      }
    ]
  },
  /* Les 5 tests suivants viennent d'un seul fichier source (ESSF_5_qcm_uml_sql_web_reseaux_ato,
     5 dossiers de révision chronométrés de 15 min) qui couvre 5 blocs officiels différents —
     même découpage que les 5 entrées correspondantes dans epreuves.js (essf5_*). */
  {
    id: "essf5_uml",
    label: "ESSF — Dossier 1 : UML (QCM)",
    bloc: "specialite",
    epreuveRef: "essf5_uml",
    questions: [
      {
        text: "Quel type de diagramme représente les interactions entre objets dans un scénario temporel ?",
        options: ["Diagramme de classes", "Diagramme de cas d'utilisation", "Diagramme de séquence", "Diagramme de composants"],
        correct: [2],
        note: "Le diagramme de séquence montre explicitement l'ordre temporel des messages entre objets."
      },
      {
        text: "Quel diagramme UML permet de modéliser les fonctionnalités du système du point de vue de l'utilisateur ?",
        options: ["Diagramme de séquence", "Diagramme d'activités", "Diagramme de cas d'utilisation", "Diagramme de déploiement"],
        correct: [2],
        note: "Le diagramme de cas d'utilisation décrit le système du point de vue des attentes de l'utilisateur (acteurs, fonctionnalités)."
      },
      {
        text: "Dans un diagramme de classes, quel élément représente une relation d'héritage ?",
        options: ["Une flèche en pointillé", "Une ligne pleine avec un triangle blanc", "Une ligne en zigzag", "Une flèche noire pleine"],
        correct: [1],
        note: "L'héritage/généralisation UML se note par une ligne pleine terminée par un triangle blanc (creux), pointant vers la classe parente."
      },
      {
        text: "Quelle est la principale utilité du diagramme d'activités ?",
        options: ["Représenter la hiérarchie des classes", "Décrire les flux de contrôle ou de données", "Montrer la structure physique du système", "Décrire les interactions entre classes"],
        correct: [1],
        note: "Le diagramme d'activités modélise des enchaînements d'actions (flux de contrôle/données), proche d'un algorigramme."
      },
      {
        text: "UML peut être utilisé dans quels types de projets ?",
        options: ["Uniquement les projets Java", "Tous types de projets logiciels, indépendamment du langage", "Les projets de design graphique", "Uniquement les projets en Python"],
        correct: [1],
        note: "UML est une notation de modélisation indépendante du langage de programmation cible."
      },
      {
        text: "UML est principalement utilisé pour :",
        options: ["Créer des feuilles de style CSS", "Concevoir des interfaces utilisateur", "Modéliser des systèmes logiciels", "Compiler du code"],
        correct: [2],
        note: "UML sert avant tout à modéliser (structure et comportement) des systèmes logiciels."
      },
      {
        text: "Quel diagramme UML est utilisé pour représenter la structure statique d'un système ?",
        options: ["Diagramme d'activités", "Diagramme de cas d'utilisation", "Diagramme de classes", "Diagramme de séquence"],
        correct: [2],
        note: "Le diagramme de classes fige la structure statique (classes, attributs, relations) du système."
      },
      {
        text: "Un « acteur » dans un diagramme de cas d'utilisation représente :",
        options: ["Une fonction du système", "Une table de base de données", "Un utilisateur ou un autre système interagissant avec le système", "Une classe du système"],
        correct: [2],
        note: "Un acteur représente toute entité externe (humain ou système) interagissant avec le système modélisé."
      },
      {
        text: "Le diagramme de séquence est utilisé pour modéliser :",
        options: ["La hiérarchie des classes", "L'interaction entre les objets dans le temps", "Les permissions d'accès", "L'héritage"],
        correct: [1],
        note: "Le diagramme de séquence modélise précisément l'interaction chronologique entre objets."
      },
      {
        text: "UML a été créé pour :",
        options: ["Remplacer les langages de programmation", "Uniformiser la modélisation des systèmes logiciels", "Créer des sites web", "Optimiser les requêtes SQL"],
        correct: [1],
        note: "UML a été conçu pour unifier/standardiser les notations de modélisation logicielle (fusion Booch/OMT/OOSE)."
      }
    ]
  },
  {
    id: "essf5_sql",
    label: "ESSF — Dossier 2 : Requêtes SQL (QCM)",
    bloc: "specialite",
    epreuveRef: "essf5_sql",
    questions: [
      {
        section: "Dossier 2 — Partie A : correspondance commande → fonction",
        text: "Quelle est la fonction de la commande SQL SELECT ?",
        options: ["Supprimer des données", "Grouper des lignes par une colonne", "Ajouter une condition", "Trier les résultats", "Créer une nouvelle table", "Supprimer une table", "Combiner des données de plusieurs tables", "Lire des données", "Ajouter de nouvelles données", "Modifier des données existantes"],
        correct: [7]
      },
      {
        text: "Quelle est la fonction de la commande SQL INSERT ?",
        options: ["Supprimer des données", "Grouper des lignes par une colonne", "Ajouter une condition", "Trier les résultats", "Créer une nouvelle table", "Supprimer une table", "Combiner des données de plusieurs tables", "Lire des données", "Ajouter de nouvelles données", "Modifier des données existantes"],
        correct: [8]
      },
      {
        text: "Quelle est la fonction de la commande SQL UPDATE ?",
        options: ["Supprimer des données", "Grouper des lignes par une colonne", "Ajouter une condition", "Trier les résultats", "Créer une nouvelle table", "Supprimer une table", "Combiner des données de plusieurs tables", "Lire des données", "Ajouter de nouvelles données", "Modifier des données existantes"],
        correct: [9]
      },
      {
        text: "Quelle est la fonction de la commande SQL DELETE ?",
        options: ["Supprimer des données", "Grouper des lignes par une colonne", "Ajouter une condition", "Trier les résultats", "Créer une nouvelle table", "Supprimer une table", "Combiner des données de plusieurs tables", "Lire des données", "Ajouter de nouvelles données", "Modifier des données existantes"],
        correct: [0]
      },
      {
        text: "Quelle est la fonction de la commande SQL CREATE TABLE ?",
        options: ["Supprimer des données", "Grouper des lignes par une colonne", "Ajouter une condition", "Trier les résultats", "Créer une nouvelle table", "Supprimer une table", "Combiner des données de plusieurs tables", "Lire des données", "Ajouter de nouvelles données", "Modifier des données existantes"],
        correct: [4]
      },
      {
        text: "Quelle est la fonction de la commande SQL DROP TABLE ?",
        options: ["Supprimer des données", "Grouper des lignes par une colonne", "Ajouter une condition", "Trier les résultats", "Créer une nouvelle table", "Supprimer une table", "Combiner des données de plusieurs tables", "Lire des données", "Ajouter de nouvelles données", "Modifier des données existantes"],
        correct: [5]
      },
      {
        text: "Quelle est la fonction de la clause SQL WHERE ?",
        options: ["Supprimer des données", "Grouper des lignes par une colonne", "Ajouter une condition", "Trier les résultats", "Créer une nouvelle table", "Supprimer une table", "Combiner des données de plusieurs tables", "Lire des données", "Ajouter de nouvelles données", "Modifier des données existantes"],
        correct: [2]
      },
      {
        text: "Quelle est la fonction de la clause SQL JOIN ?",
        options: ["Supprimer des données", "Grouper des lignes par une colonne", "Ajouter une condition", "Trier les résultats", "Créer une nouvelle table", "Supprimer une table", "Combiner des données de plusieurs tables", "Lire des données", "Ajouter de nouvelles données", "Modifier des données existantes"],
        correct: [6]
      },
      {
        text: "Quelle est la fonction de la clause SQL GROUP BY ?",
        options: ["Supprimer des données", "Grouper des lignes par une colonne", "Ajouter une condition", "Trier les résultats", "Créer une nouvelle table", "Supprimer une table", "Combiner des données de plusieurs tables", "Lire des données", "Ajouter de nouvelles données", "Modifier des données existantes"],
        correct: [1]
      },
      {
        text: "Quelle est la fonction de la clause SQL ORDER BY ?",
        options: ["Supprimer des données", "Grouper des lignes par une colonne", "Ajouter une condition", "Trier les résultats", "Créer une nouvelle table", "Supprimer une table", "Combiner des données de plusieurs tables", "Lire des données", "Ajouter de nouvelles données", "Modifier des données existantes"],
        correct: [3]
      },
      {
        section: "Dossier 2 — Partie B : QCM",
        text: "Quelle commande est utilisée pour récupérer des données dans une table ?",
        options: ["GET", "SELECT", "RETRIEVE", "SHOW"],
        correct: [1]
      },
      {
        text: "Que fait la commande suivante ? DELETE FROM clients WHERE id = 5;",
        options: ["Supprime la table « clients »", "Supprime tous les clients sauf celui avec l'ID 5", "Supprime le client avec l'ID 5", "N'affiche que le client avec l'ID 5"],
        correct: [2]
      },
      {
        text: "Que permet de faire une clause WHERE ?",
        options: ["Définir une nouvelle table", "Choisir une base de données", "Appliquer des conditions à une requête", "Trier les résultats"],
        correct: [2]
      },
      {
        text: "Quel mot-clé permet de trier les résultats d'une requête ?",
        options: ["SORT", "FILTER", "GROUP BY", "ORDER BY"],
        correct: [3]
      },
      {
        text: "Que retourne cette requête ? SELECT COUNT(*) FROM commandes;",
        options: ["Le nombre de commandes", "Toutes les commandes", "Le total des montants de commandes", "Les détails de la commande la plus récente"],
        correct: [0]
      }
    ]
  },
  {
    id: "essf5_techweb",
    label: "ESSF — Dossier 3 : Technologies web (QCM)",
    bloc: "epp",
    epreuveRef: "essf5_techweb",
    questions: [
      {
        text: "Quel langage est utilisé pour structurer une page web ?",
        options: ["CSS", "JavaScript", "HTML", "PHP"],
        correct: [2]
      },
      {
        text: "Quelle est la fonction principale du CSS ?",
        options: ["Créer une base de données", "Appliquer du style à une page web", "Générer des interactions dynamiques", "Envoyer des emails"],
        correct: [1]
      },
      {
        text: "Le JavaScript est exécuté principalement :",
        options: ["Sur le serveur uniquement", "Dans le navigateur de l'utilisateur", "Dans une base de données", "Par un moteur de recherche"],
        correct: [1]
      },
      {
        text: "Quel est un langage couramment utilisé côté serveur (backend) ?",
        options: ["HTML", "CSS", "PHP", "SVG"],
        correct: [2]
      },
      {
        text: "Quel type de données est retourné par la fonction typeof en JavaScript ?",
        options: ["Une chaîne de caractères représentant le type de la variable", "Un objet contenant le type de la variable", "Un booléen indiquant si la variable est un objet", "Un nombre entier représentant le type de la variable"],
        correct: [0]
      },
      {
        text: "Quelle méthode JavaScript permet d'ajouter un écouteur d'événements à un élément ?",
        options: ["addEventListener()", "attachEvent()", "setEvent()", "bindEvent()"],
        correct: [0]
      },
      {
        text: "Quelle syntaxe est correcte pour déclarer une fonction en JavaScript ?",
        options: ["function myFunction[] {}", "function myFunction() {}", "function = myFunction() {}", "myFunction() = function {}"],
        correct: [1]
      },
      {
        text: "Quelle est la fonction principale de la balise <main> en HTML5 ?",
        options: ["Structurer l'en-tête de la page", "Contenir le contenu principal de la page", "Contenir les éléments de navigation", "Structurer le pied de page"],
        correct: [1]
      },
      {
        text: "Quelle propriété CSS3 est utilisée pour animer un élément ?",
        options: ["animation", "animate", "transition", "transform"],
        correct: [0],
        note: "La propriété nommément dédiée à l'animation est animation (associée à des règles @keyframes) : c'est la réponse la plus rigoureuse à la question posée. Le document source comportait des annotations peu claires sur les options C et D ; transition anime un changement d'état simple et transform applique une transformation statique — aucune des deux n'est, à proprement parler, « la propriété pour créer une animation »."
      },
      {
        text: "Que permet la propriété transform: scale() en CSS3 ?",
        options: ["Déplacer un élément dans la page", "Modifier la couleur d'un élément", "Redimensionner un élément", "Appliquer une animation à un élément"],
        correct: [2]
      }
    ]
  },
  {
    id: "essf5_reseaux",
    label: "ESSF — Dossier 4 : Réseaux informatiques (QCM)",
    bloc: "epp",
    epreuveRef: "essf5_reseaux",
    questions: [
      {
        text: "Quel est le rôle principal d'un routeur dans un réseau informatique ?",
        options: ["Connecter des ordinateurs à un réseau local", "Diriger les paquets de données entre différents réseaux", "Fournir des services de stockage de données", "Assurer la sécurité d'un réseau"],
        correct: [1],
        note: "Le routeur achemine les paquets entre réseaux différents (contrairement au switch, qui opère au sein d'un même réseau local)."
      },
      {
        text: "Quel est le masque de 10.35.89.5/19 ?",
        options: ["255.255.255.0", "255.255.255.224", "255.255.224.0", "255.255.192.0"],
        correct: [2],
        note: "/19 = 16 bits (deux premiers octets) + 3 bits supplémentaires dans le 3ᵉ octet (11100000 = 224) ⟹ 255.255.224.0."
      },
      {
        text: "Quelle est la principale différence entre un LAN et un WAN ?",
        options: ["Un LAN couvre une zone géographique plus grande qu'un WAN", "Un WAN est utilisé pour les réseaux domestiques, tandis qu'un LAN est utilisé dans les entreprises", "Un LAN est limité à une petite zone géographique, tandis qu'un WAN couvre une grande zone géographique", "Un WAN est plus rapide qu'un LAN"],
        correct: [2],
        note: "Définition standard : LAN = réseau local restreint, WAN = réseau étendu (multi-sites, longue distance)."
      },
      {
        text: "Quelle couche du modèle OSI est responsable du routage des paquets entre différents réseaux ?",
        options: ["Couche 1", "Couche 2", "Couche 3", "Couche 7"],
        correct: [2],
        note: "La couche Réseau du modèle OSI gère l'adressage logique et le routage entre réseaux."
      },
      {
        text: "Quelle est la notation CIDR d'un masque de sous-réseau de classe A par défaut ?",
        options: ["/8", "/16", "/24", "/32"],
        correct: [0],
        note: "Une adresse de classe A réserve le premier octet au réseau ⟹ masque par défaut 255.0.0.0 = /8."
      },
      {
        text: "Quel est le rôle du DNS dans un réseau informatique ?",
        options: ["Traduire les adresses IP en noms de domaine", "Gérer la sécurité des réseaux", "Diriger les paquets de données entre les réseaux", "Fournir un accès Internet à un réseau"],
        correct: [0],
        note: "Le DNS fait correspondre noms de domaine et adresses IP ; la formulation de l'option (IP → nom) correspond en toute rigueur à la résolution inverse, la direction la plus courante étant nom → IP. Réponse retenue faute d'alternative plus pertinente parmi les choix proposés."
      },
      {
        text: "Quel est l'objectif principal du cryptage dans un réseau informatique ?",
        options: ["Rendre les données accessibles à tout le monde", "Protéger la confidentialité des données en rendant leur lecture impossible sans clé", "Accélérer la transmission des données", "Identifier les adresses IP des utilisateurs"],
        correct: [1]
      },
      {
        text: "Quelle couche du modèle OSI est responsable de l'établissement de la connexion entre les applications ?",
        options: ["Couche 5 (Session)", "Couche 6 (Présentation)", "Couche 7 (Application)", "Couche 4 (Transport)"],
        correct: [3],
        note: "La couche Transport (ex. TCP, via son établissement de connexion en 3 temps) gère l'établissement/la fin de connexion entre processus applicatifs ; la couche Session (5) gère plutôt le dialogue une fois la connexion ouverte."
      },
      {
        text: "Quelle est la capacité maximale d'hôtes dans un réseau de classe A avec le masque par défaut 255.0.0.0 ?",
        options: ["65 536 hôtes", "16 777 214 hôtes", "256 hôtes", "256 000 hôtes"],
        correct: [1],
        note: "2²⁴ − 2 (24 bits hôtes disponibles sur un /8) = 16 777 214 adresses utilisables."
      },
      {
        text: "Si un réseau de classe A avec l'adresse 10.0.0.0 est subdivisé en sous-réseaux avec un masque /11, combien de sous-réseaux peuvent être créés ?",
        options: ["2", "4", "8", "16"],
        correct: [2],
        note: "Masque par défaut classe A = /8 ; passer à /11 emprunte 11 − 8 = 3 bits ⟹ 2³ = 8 sous-réseaux."
      }
    ]
  },
  {
    id: "essf5_ato",
    label: "ESSF — Dossier 5 : ATO / Architecture (QCM)",
    bloc: "tronc_commun",
    epreuveRef: "essf5_ato",
    questions: [
      {
        text: "Quelle est la fonction principale du processeur (CPU) ?",
        options: ["Stocker les données", "Exécuter les instructions des programmes", "Gérer les périphériques externes", "Fournir de l'énergie à l'ordinateur"],
        correct: [1]
      },
      {
        text: "Quelle est la principale différence entre la RAM et la ROM ?",
        options: ["La RAM est permanente, tandis que la ROM est volatile", "La RAM est utilisée pour les données à court terme, tandis que la ROM contient des instructions permanentes", "La RAM est plus lente que la ROM", "La ROM est utilisée pour stocker les programmes en cours d'exécution"],
        correct: [1]
      },
      {
        text: "Quelle est la fonction d'un bus d'adresse dans un ordinateur ?",
        options: ["Transférer les données entre les composants", "Spécifier les adresses mémoire pour les lectures et écritures de données", "Fournir l'alimentation aux composants", "Diriger les flux de données vers les périphériques externes"],
        correct: [1]
      },
      {
        text: "Quelle est la principale différence entre un HDD et un SSD ?",
        options: ["Le SSD est plus rapide que le HDD car il utilise de la mémoire flash", "Le SSD utilise des disques rotatifs, tandis que le HDD utilise de la mémoire flash", "Le HDD est plus cher que le SSD", "Le SSD est plus lent que le HDD"],
        correct: [0]
      },
      {
        text: "Quelle est la fonction d'un GPU dans un ordinateur ?",
        options: ["Gérer les entrées/sorties", "Traiter les graphiques et l'affichage", "Stocker les données", "Fournir de l'énergie aux composants"],
        correct: [1]
      },
      {
        text: "Quel est le rôle de la carte mère dans un ordinateur ?",
        options: ["Fournir de l'énergie à l'ordinateur", "Relier tous les composants matériels entre eux et permettre leur communication", "Exécuter les instructions des programmes", "Gérer les périphériques externes"],
        correct: [1]
      },
      {
        text: "Quel est l'objectif de l'architecture von Neumann dans un ordinateur ?",
        options: ["Séparer les mémoires pour les données et les instructions", "Utiliser la même mémoire pour stocker à la fois les données et les instructions", "Réduire la vitesse du processeur", "Ajouter des périphériques à l'ordinateur"],
        correct: [1]
      },
      {
        text: "Quelle est la principale fonction de l'alimentation d'un ordinateur ?",
        options: ["Stocker les données", "Fournir l'énergie nécessaire pour faire fonctionner les composants", "Gérer les entrées et sorties", "Effectuer les calculs"],
        correct: [1]
      },
      {
        text: "Quel type de mémoire est utilisée pour stocker le BIOS dans un ordinateur ?",
        options: ["RAM", "ROM", "Cache", "SSD"],
        correct: [1],
        note: "Le BIOS/firmware est stocké dans une mémoire non volatile (ROM/EEPROM), disponible dès la mise sous tension."
      },
      {
        text: "Lorsque vous démarrez un ordinateur, qui est responsable du test de démarrage (POST) ?",
        options: ["Le système d'exploitation", "Le BIOS", "La RAM", "Le processeur"],
        correct: [1],
        note: "Le BIOS exécute le POST (Power-On Self-Test) au démarrage, avant même le chargement du système d'exploitation."
      }
    ]
  },
  {
    id: "g11_laravel_qcm",
    label: "Laravel — QCM",
    bloc: "epp",
    epreuveRef: "g11",
    questions: [
      {
        text: "Différence entre Eloquent et Query Builder ?",
        options: ["aucune différence", "Eloquent retourne des objets modèles, Query Builder retourne des tableaux", "Query Builder est plus lent qu'Eloquent", "Eloquent n'utilise pas PDO"],
        correct: [1],
        note: "Eloquent (ORM) hydrate des objets modèles ; Query Builder retourne des tableaux/collections bruts."
      },
      {
        text: "Que fait firstOrFail() ?",
        options: ["retourne tous les résultats", "retourne le premier résultat ou génère une erreur 404", "retourne null si aucun résultat", "supprime le premier résultat"],
        correct: [1],
        note: "Lève une ModelNotFoundException (→ 404) si rien n'est trouvé, contrairement à first() qui renvoie null."
      },
      {
        text: "Commande pour créer un seeder :",
        options: ["php artisan make:seed", "php artisan create:seeder ProductSeeder", "php artisan make:seeder ProductSeeder", "php artisan db:seed ProductSeeder"],
        correct: [2]
      },
      {
        text: "Commande pour exécuter un seeder :",
        options: ["php artisan run:seeder", "php artisan seeder:run", "php artisan db:seed", "php artisan migrate:seed"],
        correct: [2]
      },
      {
        text: "Directive Blade pour étendre un layout :",
        options: ["@use('layouts.app')", "@extends('layouts.app')", "@layout('layouts.app')", "@template('layouts.app')"],
        correct: [1]
      },
      {
        text: "Que retourne pluck() sur un modèle ?",
        options: ["tous les enregistrements en collection de modèles", "une liste de valeurs d'une colonne spécifique", "la première ligne de la table", "un tableau associatif clé-valeur automatique"],
        correct: [1],
        note: "Extrait les valeurs d'une seule colonne sous forme de collection simple."
      },
      {
        text: "Directive Blade qui inclut une autre vue :",
        options: ["@extends", "@section", "@include", "@yield"],
        correct: [2],
        note: "@extends/@yield/@section gèrent l'héritage de layout, pas l'inclusion de sous-vue."
      },
      {
        text: "Que fait with() dans une requête Eloquent ?",
        options: ["ajoute des colonnes au SELECT", "charge une relation pour éviter le N+1", "exécute une requête AJAX", "fait un groupBy automatique"],
        correct: [1],
        note: "with() = eager loading, charge une relation en une requête au lieu d'une par ligne (problème N+1)."
      },
      {
        text: "Commande pour créer un middleware :",
        options: ["php artisan make:provider CheckUser", "php artisan make:middleware CheckUser", "php artisan middleware:make CheckUser", "php artisan create:middleware CheckUser"],
        correct: [1]
      },
      {
        text: "Que fait php artisan storage:link ?",
        options: ["supprime le dossier storage", "crée un lien symbolique entre storage/app/public et public/storage", "télécharge un fichier depuis le storage", "synchronise les assets vers un CDN"],
        correct: [1],
        note: "Rend accessibles publiquement les fichiers stockés dans storage/app/public."
      },
      {
        text: "Que fait la méthode route() dans Blade ?",
        options: ["génère un lien absolu sans nom de route", "génère l'URL d'une route nommée", "déclare une route dans Blade", "exécute une route directement"],
        correct: [1]
      },
      {
        text: "Que signifie RESTful ?",
        options: ["une méthode de cryptage d'API", "un style d'architecture basé sur les verbes HTTP (GET/POST/PUT/DELETE)", "une commande artisan spéciale", "un type de modèle Laravel"],
        correct: [1]
      },
      {
        text: "Commande qui rafraîchit toutes les migrations en les recréant :",
        options: ["migrate:reset", "migrate:rollback", "migrate:refresh", "migrate:fresh"],
        correct: [2],
        note: "Correspond littéralement à « rafraîchir » (rollback puis re-migration) ; migrate:fresh va plus loin en supprimant directement toutes les tables sans exécuter les down()."
      },
      {
        text: "Méthode qui crée un enregistrement et le renvoie :",
        options: ["Product::insert($data)", "Product::create($data)", "Product::update($data)", "Product::save($data)"],
        correct: [1],
        note: "Insère et renvoie l'instance du modèle créé (contrairement à insert(), qui ne renvoie pas de modèle)."
      },
      {
        text: "Que fait hasMany() ?",
        options: ["relation plusieurs-à-plusieurs", "relation un-à-plusieurs", "relation un-à-un", "relation polymorphe uniquement"],
        correct: [1]
      },
      {
        text: "Commande de rollback des migrations :",
        options: ["migrate:rollback", "migrate:reverse", "rollback:migration", "down:migration"],
        correct: [0]
      },
      {
        text: "Que permet nullable() dans une migration ?",
        options: ["ajouter une clé étrangère", "rendre un champ obligatoire", "permettre les valeurs nulles sur la colonne", "supprimer les champs automatiquement"],
        correct: [2]
      },
      {
        text: "Que permet php artisan make:request StoreBookRequest ?",
        options: ["créer une migration", "créer une vue de formulaire", "créer une classe de validation personnalisée", "créer une route RESTful automatique"],
        correct: [2],
        note: "Une Form Request Laravel encapsule les règles de validation d'une requête."
      },
      {
        text: "Méthode évitant les injections SQL en Eloquent :",
        options: ["selectRaw()", "bindValues()", "requête préparée", "l'utilisation d'Eloquent directement"],
        correct: [2],
        note: "Eloquent utilise PDO avec liaison de paramètres (requêtes préparées) en interne, ce qui protège nativement des injections SQL."
      },
      {
        text: "Que permet old('champ') dans Blade ?",
        options: ["afficher une ancienne version d'un fichier", "récupérer la valeur saisie précédemment par l'utilisateur", "recharger une ancienne page", "réinitialiser un formulaire"],
        correct: [1]
      },
      {
        text: "Comment Laravel protège-t-il les formulaires contre le CSRF ?",
        options: ["hash dans l'URL", "session utilisateur", "directive @csrf", "cryptage des champs input"],
        correct: [2]
      },
      {
        text: "Méthode pour vérifier qu'un champ est unique en base :",
        options: ["unique('table')", "validateUnique('column')", "Rule::unique('table')", "Eloquent::check('unique')"],
        correct: [2]
      },
      {
        text: "Méthode qui supprime un fichier dans le storage Laravel :",
        options: ["File::remove()", "Storage::delete('fichier.txt')", "unlink('fichier.txt')", "Storage::erase()"],
        correct: [1]
      },
      {
        text: "Helper Laravel générant une URL à partir d'une route nommée :",
        options: ["generate_url()", "route()", "url()", "link_to()"],
        correct: [1]
      },
      {
        text: "Méthode pour récupérer les enregistrements mis à jour récemment :",
        options: ["latest()", "updated_at()->get()", "whereUpdatedAt()", "recent()"],
        correct: [0],
        note: "Trie par défaut sur created_at décroissant (paramétrable, ex. latest('updated_at'))."
      }
    ]
  },
  {
    id: "g16_qcm_dev_web",
    label: "QCM — Développement Web (HTML/CSS/PHP/JS)",
    bloc: "epp",
    epreuveRef: "g16",
    questions: [
      {
        text: "Trouver l'intrus :",
        options: ["<ul>", "<li>", "<a>", "<div>", "<img>", "<span>"],
        correct: [4],
        note: "Seul élément auto-fermant (sans balise fermante) parmi la liste."
      },
      {
        text: "Attribut indiquant la destination d'un lien :",
        options: ["class", "href", "src", "link"],
        correct: [1]
      },
      {
        text: "Propriété appliquant une largeur de 100% moins 50px :",
        options: ["width: auto - 50px;", "width: 100%- 50px;", "width: calc(100% - 50px);", "width: #captain.flam;"],
        correct: [2]
      },
      {
        text: "Comment faire qu'une div prenne toute la largeur disponible ?",
        options: ["width:100%;padding:10%;", "min-width:100%;", "width:80%;padding:10%;", "c'est automatique, rien à spécifier"],
        correct: [3],
        note: "Un <div> est un élément de bloc : il occupe 100% de la largeur de son parent par défaut, sans qu'il soit nécessaire de le préciser."
      },
      {
        text: "position: relative :",
        options: ["positionne par rapport à un autre élément repère", "positionne par rapport aux limites du parent", "décale l'élément par rapport à sa position normale, en flux", "applique la relativité générale à la mise en page"],
        correct: [2]
      },
      {
        text: "Élément en position: absolute avec left: 100px se place à :",
        options: ["100px du bord de la fenêtre", "100px du bord de <html>", "100px du bord de <body>", "100px du bord de son parent", "100px du bord de son plus proche ancêtre positionné"],
        correct: [4],
        note: "Un élément absolute se positionne par rapport à son plus proche ancêtre positionné (relative/absolute/fixed), ou à défaut à l'élément racine."
      },
      {
        text: "Charger une feuille de style uniquement en format paysage :",
        options: ["size=\"landscape\"", "media=\"screen\" size=\"landscape\"", "media=\"landscape\"", "media=\"(orientation: landscape)\""],
        correct: [3]
      },
      {
        text: "a:active {color: red;} s'applique à :",
        options: ["liens vers des pages mises à jour régulièrement", "lien vers la page en cours", "n'importe quel lien, au moment où on clique dessus", "n'importe quel lien, au survol"],
        correct: [2]
      },
      {
        text: "Fonction retournant la longueur d'une chaîne :",
        options: ["strlen", "strlength", "length", "substr"],
        correct: [0]
      },
      {
        text: "$tableau = Array('chaton','ornithorynque','dauphin'); — accès au premier élément :",
        options: ["$tableau[1]", "$tableau[0]", "$tableau{0}", "$tableau.get(1)"],
        correct: [1],
        note: "Les tableaux PHP sont indexés à partir de 0."
      },
      {
        text: "Vérifier l'égalité de $a et $b :",
        options: ["$a = $b", "$a == $b", "$a != $b", "if($a,$b)"],
        correct: [1]
      },
      {
        text: "Utilité de l'opérateur || :",
        options: ["toutes les conditions réalisées", "une seule condition réalisée", "au moins une condition réalisée"],
        correct: [2]
      },
      {
        text: "for ($i=0 ; $i<=3 ; $i++) { echo $i; } : exécutée",
        options: ["2 fois", "3 fois", "4 fois"],
        correct: [2],
        note: "$i prend les valeurs 0, 1, 2, 3 (la boucle s'arrête quand $i<=3 devient faux, soit à $i=4)."
      },
      {
        text: "$a = 4; — quelle instruction affiche 4 = quatre ?",
        options: ["echo '$a = quatre';", "echo '$a = 2+2';", "echo \"$a = quatre\";"],
        correct: [2],
        note: "Les guillemets doubles interpolent les variables PHP ; les guillemets simples ne le font pas."
      },
      {
        text: "Méthode à privilégier pour l'envoi d'informations sensibles par formulaire :",
        options: ["get", "mailto", "post", "secret"],
        correct: [2]
      },
      {
        text: "Fonction retournant le nombre de secondes depuis le 1ᵉʳ janvier 1970 :",
        options: ["time", "timestamp", "mktime", "microtime"],
        correct: [0]
      },
      {
        text: "Ouvrir un fichier en écriture pour ajouter des données à la fin :",
        options: ["fopen(\"f\",\"r+\")", "fopen(\"f\",\"w\")", "fopen(\"f\",\"a\")"],
        correct: [2],
        note: "Le mode a (append) ajoute à la fin sans écraser le contenu existant."
      },
      {
        text: "Fonction retirant un élément de la fin d'un tableau :",
        options: ["array_splice()", "array_pop()", "array_pad()", "array_shift()"],
        correct: [1]
      },
      {
        text: "Fonction envoyant des en-têtes HTTP avant le contenu :",
        options: ["parse_url()", "http_post()", "header()"],
        correct: [2]
      },
      {
        text: "Séparateurs de la méthode GET pour ajouter des données à l'URL :",
        options: ["? puis %", "% puis &", "? puis &", "% puis ;"],
        correct: [2]
      },
      {
        text: "Créer une session utilisable via des variables de session :",
        options: ["init_session()", "var_session()", "session_start()", "session()"],
        correct: [2]
      },
      {
        text: "Obtenir l'identifiant unique d'une session :",
        options: ["get_session()", "session_id()", "$_SESSION[\"ID\"]", "$_SESSION[\"ID_PHP\"]"],
        correct: [1]
      },
      {
        text: "array_pop() :",
        options: ["retourne le premier élément sans le supprimer", "retourne le dernier sans le supprimer", "retourne le dernier et le supprime", "retourne le premier et le supprime"],
        correct: [2]
      },
      {
        text: "continue dans une boucle for/foreach :",
        options: ["sort de la boucle", "poursuit malgré une erreur", "passe à l'itération suivante", "n'existe pas en PHP"],
        correct: [2]
      },
      {
        text: "Préciser le script lancé par le bouton submit :",
        options: ["<form type=\"page.php\">", "<form action=\"page.php\">", "<form script=\"page.php\">", "<form submit=\"page.php\">"],
        correct: [1]
      },
      {
        text: "Tableau contenant les cookies du visiteur :",
        options: ["$SETCOOKIE", "$COOKIES", "$HTTP_COOKIES", "$_COOKIE", "$HTTP_COOKIES_VARS"],
        correct: [3]
      },
      {
        text: "Fonction lisant le résultat d'une ressource MySQL de mysql_query() :",
        options: ["mysql_fetch_row()", "mysql_data_seek()", "mysql_affected_rows()"],
        correct: [0],
        note: "API mysql_*, dépréciée depuis PHP 7 — voir 02_Programmation/PHP_MySQL pour l'équivalent mysqli_*."
      },
      {
        text: "Fonction effaçant un fichier :",
        options: ["delete()", "unlink()", "remove()", "clearfile()"],
        correct: [1]
      },
      {
        text: "Trier un tableau en ordre inverse :",
        options: ["$tableau = ksort($tableau);", "ksort($tableau)", "$tableau = rsort($tableau);", "rsort($tableau);"],
        correct: [3],
        note: "rsort() trie par référence et renvoie un booléen (pas le tableau) : l'écrire $tableau = rsort($tableau); écraserait $tableau avec true/false — piège classique. ksort() trie par clé, pas en ordre inverse de valeur : hors sujet ici."
      },
      {
        text: "Syntaxe correcte :",
        options: ["if (a != 2) { }", "if a != 2 { }", "if (a <> 2) { }", "if a <> 2 { }"],
        correct: [0],
        note: "Les parenthèses sont obligatoires autour de la condition (élimine b et d) ; != est l'opérateur de différence universel (valide en PHP et en JS, contrairement à <>, absent de JavaScript)."
      },
      {
        text: "Dans un fichier JavaScript externe (.js), il faut :",
        options: ["entourer le code de <script>", "préciser l'encodage via @charset", "échapper les caractères spéciaux (X)HTML", "aucune des réponses précédentes"],
        correct: [3],
        note: "Un fichier .js externe ne contient que du JavaScript brut : pas de balises <script>, pas de @charset (règle CSS), pas d'échappement HTML."
      },
      {
        text: "Lequel de ces événements n'existe pas ?",
        options: ["blur", "load", "mouseclick", "mouseout"],
        correct: [2],
        note: "L'événement standard s'appelle click, pas mouseclick."
      },
      {
        text: "Quelle méthode n'existe pas dans le DOM ?",
        options: ["getElementsByClassName", "getElementsByTagName", "getElementsByAttribute", "getElementById"],
        correct: [2]
      },
      {
        text: "var iNum = 12; iNum %= 2; — valeur finale de iNum ?",
        options: ["6", "14", "0.12", "0", "10"],
        correct: [3],
        note: "12 % 2 = 0 (12 est divisible par 2 sans reste)."
      },
      {
        text: "Méthode pour comparer deux chaînes en JavaScript :",
        options: ["charAt()", "charCodeAt()", "indexOf()", "localeCompare()"],
        correct: [3]
      }
    ]
  },
  {
    id: "essf_epp_qcm_2025",
    label: "ESSF — QCM HTML5/PHP/CSS/MySQL/JS (Session 2025)",
    bloc: "epp",
    epreuveRef: "essf_epp_qcm_2025",
    questions: [
      {
        section: "HTML5",
        text: "Balise à utiliser de préférence pour le titre principal d'une page HTML :",
        options: ["<h1>", "<head>", "<heading>", "<h6>"],
        correct: [0]
      },
      {
        text: "Balise HTML pour définir un champ de saisie de texte :",
        options: ["<input>", "<textarea>", "<select>", "<button>"],
        correct: [0],
        note: "<textarea> sert au texte multi-lignes, <select> aux listes déroulantes."
      },
      {
        text: "Syntaxe correcte pour embarquer une image :",
        options: ["<img>src=\"mon-image.jpg\" alt=\"Une image\"</img>", "<img src=\"mon-image.jpg\" alt=\"Une image\">", "<img href=\"mon-image.jpg\" alt=\"Une image\">"],
        correct: [1],
        note: "<img> est une balise auto-fermante (pas de balise fermante </img>), l'attribut source est src, pas href."
      },
      {
        text: "Balise HTML pour insérer une vidéo :",
        options: ["<video>", "<movie>", "<media>", "<film>"],
        correct: [0]
      },
      {
        text: "source.html est dans c:\\site\\, cible.html est dans c:\\site\\documents\\travaux\\. Quel est le bon lien ?",
        options: ["<a href=\"documents/travaux/cible.html\">", "<a href=\"site/documents/travaux/cible.html\">", "<a href=\"cible.html\">"],
        correct: [0]
      },
      {
        text: "source.html est dans c:\\site\\ et fait un lien vers ../cible.html. Où se trouve cible.html ?",
        options: ["c:\\dossier\\cible.html", "c:\\..\\cible.html", "c:\\cible.html"],
        correct: [2],
        note: "../ remonte d'un niveau depuis c:\\site\\, soit c:\\ (parent de site)."
      },
      {
        section: "PHP",
        text: "Que produit ce script ? <?php $a = 1.5; $b = 2.2; $c = $a + $b; print $c; ?>",
        options: ["je ne sais pas", "3,7", "3.7", "le script génère une erreur"],
        correct: [2],
        note: "Addition de deux flottants ; PHP affiche . comme séparateur décimal (jamais ,)."
      },
      {
        text: "Que produit ce script ? <?php $a = \"4\"; $b = \"2\"; $c = $a.$b; print $c; ?>",
        options: ["je ne sais pas", "8", "24", "42"],
        correct: [3],
        note: "L'opérateur . concatène des chaînes : \"4\".\"2\" = \"42\" (pas d'addition numérique)."
      },
      {
        section: "CSS",
        text: "Propriété pour définir la largeur d'un élément :",
        options: ["width", "height", "size", "margin"],
        correct: [0]
      },
      {
        text: "Propriété pour changer la police de caractères :",
        options: ["font-family", "font-size", "text-transform", "font-style"],
        correct: [0]
      },
      {
        text: "Propriété pour modifier la couleur d'arrière-plan :",
        options: ["background-color", "color", "border", "background-image"],
        correct: [0]
      },
      {
        text: "Principale différence entre include et require en PHP :",
        options: [
          "include exécute le code du fichier inclus, require importe seulement les variables/fonctions",
          "(idem a)",
          "(idem a)",
          "include produit un avertissement si le fichier n'est pas trouvé, tandis que require génère une erreur fatale",
          "include sert aux fichiers locaux, require aux fichiers distants",
          "include est obsolète, require est recommandé"
        ],
        correct: [3],
        note: "include émet un simple avertissement (le script continue) si le fichier est introuvable ; require provoque une erreur fatale (arrêt du script)."
      },
      {
        text: "Opérateur de concaténation de chaînes en PHP :",
        options: ["+", "&", ".", "%"],
        correct: [2]
      },
      {
        text: "Fonction PHP pour obtenir la longueur d'une chaîne :",
        options: ["len()", "strlen()", "length()", "strlength()"],
        correct: [1]
      },
      {
        section: "MySQL",
        text: "Fonction utilisée pour se connecter à une base MySQL en PHP :",
        options: ["connect_db()", "open_db()", "mysql_connect()", "db_connect()"],
        correct: [2],
        note: "Fonction historique de connexion (dépréciée/supprimée depuis PHP 7 au profit de mysqli_connect(), mais c'est la réponse attendue par l'énoncé)."
      },
      {
        text: "Interface d'administration MySQL la plus célèbre :",
        options: ["MysqlWorkbench", "phpMyAdmin", "HeidiSQL", "PhpMySql"],
        correct: [1]
      },
      {
        text: "Questions à se poser avant de créer une base MySQL (4 réponses) :",
        options: ["quels résultats doit-elle fournir ?", "de quelles données ai-je besoin ?", "comment éviter les redondances et lier les données ?", "comment manipuler efficacement ces données ?"],
        correct: [0, 1, 2, 3],
        note: "Les quatre questions sont pertinentes en amont de la conception d'une base : résultats attendus, données nécessaires, non-redondance/liens, exploitation."
      },
      {
        text: "Utilitaires MySQL permettant de sauvegarder les données :",
        options: ["Mysqlimport", "Mysqldump", "Myisamcheck", "phpMyAdmin", "mysql (avec load_file)"],
        correct: [1],
        note: "Utilitaire standard d'export/sauvegarde ; Mysqlimport sert à l'import, Myisamcheck à la vérification de tables MyISAM."
      },
      {
        section: "JavaScript",
        text: "Méthode pour comparer deux chaînes de texte :",
        options: ["charAt()", "charCodeAt()", "indexOf()", "localeCompare()"],
        correct: [3]
      },
      {
        text: "Lequel de ces types d'événements n'existe pas ?",
        options: ["blur", "load", "mouseclick", "mouseout"],
        correct: [2]
      },
      {
        text: "Par quoi est encadrée une chaîne de caractères ?",
        options: ["guillemets \"\"", "chevrons <>", "apostrophes ''", "les trois précédents", "apostrophes ou guillemets, peu d'importance"],
        correct: [4],
        note: "En JavaScript, 'texte' et \"texte\" sont strictement équivalents."
      },
      {
        text: "La bonne syntaxe de for :",
        options: ["for j=1 to 10", "for(j<=10;j--)", "for(j=0;j<=10;j++)", "for(j=0;j<=10)"],
        correct: [2]
      },
      {
        text: "Comment écrire la condition « x n'est pas égal à 7 » ?",
        options: ["if(x<>7)", "if x=!7", "if x<>7", "if (x != 7)"],
        correct: [3],
        note: "!= est l'opérateur d'inégalité en JavaScript (<> n'existe pas dans ce langage)."
      }
    ]
  },
  {
    id: "epp_marches_kouande",
    label: "QCM Web/PHP/MySQL (partie QCM de « Marchés de Kouandé »)",
    bloc: "epp",
    epreuveRef: "epp_marches_kouande",
    // Seul le questionnaire QCM (25 questions) est repris ici. L'étude de cas qui suit dans
    // enonce.md/corrige.md (schéma relationnel, SQL, classe PHP, fonction Python) est un exercice
    // de conception/code ouvert, pas une question à choix — non auto-corrigeable par ce mécanisme,
    // reste consultable dans son intégralité via l'onglet Banque d'épreuves.
    questions: [
      {
        text: "Quel attribut HTML est obligatoire pour un champ input de type checkbox ?",
        options: ["checked", "name", "id", "value"],
        correct: [1],
        note: "Sans attribut name, la valeur de la case à cocher ne sera pas transmise lors de la soumission du formulaire (checked est optionnel : il ne fait que présélectionner la case)."
      },
      {
        text: "Quelle balise est utilisée pour intégrer du contenu interactif externe comme une vidéo YouTube ?",
        options: ["<embed>", "<iframe>", "<object>", "<video>"],
        correct: [1]
      },
      {
        text: "Quelle balise est considérée comme sémantique ?",
        options: ["<div>", "<span>", "<section>", "<br>"],
        correct: [2]
      },
      {
        text: "Quel attribut permet d'améliorer l'accessibilité d'une image ?",
        options: ["srcset", "alt", "aria-hidden", "role"],
        correct: [1]
      },
      {
        text: "Laquelle de ces balises est obsolète en HTML5 ?",
        options: ["<center>", "<strong>", "<em>", "<header>"],
        correct: [0]
      },
      {
        text: "Dans la spécificité CSS, quel sélecteur a le plus de poids ?",
        options: ["#id", ".class", "div p", ":hover"],
        correct: [0]
      },
      {
        text: "Quelle unité relative s'adapte à la taille de police de l'élément parent ?",
        options: ["rem", "em", "%", "vw"],
        correct: [1]
      },
      {
        text: "Quel module CSS permet de créer un layout en deux dimensions ?",
        options: ["Flexbox", "Grid", "Float", "Inline-block"],
        correct: [1]
      },
      {
        text: "Quelle propriété permet de créer une animation CSS ?",
        options: ["transform", "transition", "animation", "keyframes"],
        correct: [2]
      },
      {
        text: "Que signifie inherit en CSS ?",
        options: ["Valeur par défaut", "Hérite de l'élément parent", "S'applique au document entier", "Aucune importance"],
        correct: [1]
      },
      {
        text: "Quel pseudo-élément permet d'ajouter du contenu avant un élément ?",
        options: [":hover", "::before", "::after", ":first-child"],
        correct: [1]
      },
      {
        text: "Quelle est la valeur initiale de la propriété position ?",
        options: ["relative", "absolute", "fixed", "static"],
        correct: [3]
      },
      {
        text: "Quelle règle CSS permet de définir une variable personnalisée ?",
        options: ["--ma-variable", "$ma-variable", "@ma-variable", "var-ma-variable"],
        correct: [0]
      },
      {
        text: "Quel mot-clé définit une classe en PHP ?",
        options: ["class", "object", "new", "define"],
        correct: [0]
      },
      {
        text: "Quelle superglobale contient les données envoyées par méthode POST ?",
        options: ["$_GET", "$_REQUEST", "$_POST", "$_SESSION"],
        correct: [2]
      },
      {
        text: "Quel mot-clé permet d'hériter d'une classe en PHP ?",
        options: ["extends", "implements", "inherits", "use"],
        correct: [0]
      },
      {
        text: "Quelle fonction PHP démarre une session ?",
        options: ["start_session()", "session_start()", "open_session()", "begin_session()"],
        correct: [1]
      },
      {
        text: "Quelle est la valeur de retour de count([1,2,3]) ?",
        options: ["2", "3", "4", "Erreur"],
        correct: [1]
      },
      {
        text: "Quel est le résultat de echo (true == '1'); ?",
        options: ["true (l'expression s'évalue à vrai)", "false", "Erreur", "NULL"],
        correct: [0],
        note: "La comparaison true == '1' s'évalue bien à vrai (PHP convertit la chaîne non vide '1' en booléen true pour la comparaison). En revanche, l'affichage exact à l'écran ne serait pas le mot \"true\" mais 1 — echo sur un booléen true affiche \"1\". L'option correcte au sens « valeur de vérité de l'expression » est celle-ci."
      },
      {
        text: "Quel mot-clé définit une constante de classe ?",
        options: ["define", "const", "static", "final"],
        correct: [1]
      },
      {
        text: "Quelle clause permet de regrouper les résultats en MySQL ?",
        options: ["WHERE", "GROUP BY", "ORDER BY", "HAVING"],
        correct: [1]
      },
      {
        text: "Quelle commande permet de créer un index sur une colonne ?",
        options: ["ALTER TABLE table ADD INDEX (colonne)", "CREATE INDEX table(colonne)", "INDEX colonne ON table", "ADD INDEX colonne ON table"],
        correct: [0]
      },
      {
        text: "Quelle instruction permet de limiter le nombre de résultats retournés ?",
        options: ["LIMIT", "TOP", "RANGE", "ROWNUM"],
        correct: [0]
      },
      {
        text: "Quelle commande supprime une base de données ?",
        options: ["DROP DATABASE", "DELETE DATABASE", "REMOVE DATABASE", "DESTROY DATABASE"],
        correct: [0]
      },
      {
        text: "Quelle commande crée un utilisateur MySQL ?",
        options: ["CREATE USER", "ADD USER", "NEW USER", "GRANT USER"],
        correct: [0]
      }
    ]
  },
  {
    id: "tc_horeb_td1",
    label: "HOREB — TD 1 : QCM Web, Architecture, Excel, Réseaux",
    bloc: "tronc_commun",
    epreuveRef: "tc_horeb_td1",
    questions: [
      { section: "Dossier 1 — Technologies Web", text: "Le protocole HTTPS est différent de HTTP car il :", options: ["Est plus rapide", "Est sécurisé par chiffrement SSL/TLS", "Ne fonctionne pas avec les navigateurs", "Utilise uniquement FTP"], correct: [1] },
      { text: "Quelle balise HTML structure correctement un lien ?", options: ["<link>", "<a>", "<href>", "<url>"], correct: [1] },
      { text: "Le JavaScript est exécuté :", options: ["Côté serveur uniquement", "Côté client uniquement", "Côté client et/ou serveur", "Dans la base de données"], correct: [2], note: "Nativement dans le navigateur, mais aussi côté serveur via Node.js." },
      { text: "Quel événement JS déclenche un clic utilisateur ?", options: ["onload", "onchange", "onclick", "onsubmit"], correct: [2] },
      { text: "Le CSS Flexbox sert principalement à :", options: ["Gérer les bases de données", "Créer des animations serveur", "Organiser des layouts flexibles", "Compresser les images"], correct: [2] },
      { text: "Quelle méthode HTTP est utilisée pour envoyer des données ?", options: ["GET", "POST", "PUSH", "SEND"], correct: [1] },
      { text: "Le DOM est :", options: ["Une base de données", "Une interface de programmation", "Une représentation structurée du document HTML", "Un serveur web"], correct: [2] },
      { text: "Le JavaScript est un langage :", options: ["Compilé", "Machine", "Interprété", "Assembleur"], correct: [2] },
      { text: "Le fichier principal d'un site web est souvent :", options: ["main.exe", "index.html", "start.php", "home.doc"], correct: [1] },
      { text: "AJAX permet :", options: ["Recharger toute la page", "Communication asynchrone avec le serveur", "Supprimer le CSS", "Accélérer le CPU"], correct: [1] },

      { section: "Dossier 2 — Architecture et technologie des ordinateurs", text: "Le processeur exécute principalement :", options: ["Images", "Instructions", "Fichiers", "Réseaux"], correct: [1] },
      { text: "Le registre est :", options: ["Une mémoire lente", "Une mémoire très rapide dans le CPU", "Un disque dur", "Une clé USB"], correct: [1] },
      { text: "La RAM est :", options: ["Permanente", "Volatile", "Externe", "Optique"], correct: [1] },
      { text: "Le bus système sert à :", options: ["Transporter données et instructions", "Stocker les fichiers", "Afficher les images", "Alimenter le PC"], correct: [0] },
      { text: "La mémoire cache sert à :", options: ["Stocker définitivement", "Accélérer l'accès CPU", "Sauvegarder Internet", "Remplacer le disque dur"], correct: [1] },
      { text: "Une architecture Harvard sépare :", options: ["CPU et GPU", "Données et instructions", "RAM et ROM", "Internet et intranet"], correct: [1] },
      { text: "Le système binaire utilise :", options: ["0–9", "0–1", "A–Z", "1–8"], correct: [1] },
      { text: "Le rôle du GPU est :", options: ["Calcul logique", "Traitement graphique", "Stockage", "Réseau"], correct: [1] },
      { text: "ROM signifie :", options: ["Random Only Memory", "Read Only Memory", "Rapid Output Memory", "Run Only Memory"], correct: [1] },
      { text: "L'horloge du processeur mesure :", options: ["La mémoire", "La vitesse d'exécution", "Le stockage", "Le réseau"], correct: [1] },

      { section: "Dossier 3 — Excel", text: "La formule correcte de somme est :", options: ["=ADD(A1:A10)", "=SUM(A1:A10)", "=PLUS(A1:A10)", "=TOTAL(A1:A10)"], correct: [1] },
      { text: "Une cellule absolue est :", options: ["A1", "$A$1", "A$1", "$A1"], correct: [1] },
      { text: "La fonction SI permet :", options: ["Addition", "Condition logique", "Tri", "Graphique"], correct: [1] },
      { text: "NBVAL() compte :", options: ["Cellules vides", "Cellules non vides", "Sommes", "Moyennes"], correct: [1] },
      { text: "Un TCD sert à :", options: ["Programmer", "Analyser des données", "Créer des images", "Compresser fichiers"], correct: [1] },
      { text: "La fonction MAX() retourne :", options: ["Minimum", "Maximum", "Moyenne", "Somme"], correct: [1] },
      { text: "Une référence relative change lors d'un copier-coller :", options: ["Vrai", "Faux", "Toujours fixe", "Impossible"], correct: [0] },
      { text: "Excel est un logiciel :", options: ["Base de données", "Tableur", "Navigateur", "Système"], correct: [1] },
      { text: "Une formule commence toujours par :", options: ["#", "=", "@", "$"], correct: [1] },
      { text: "Le tri dans Excel sert à :", options: ["Supprimer données", "Organiser données", "Chiffrer données", "Envoyer fichiers"], correct: [1] },

      { section: "Dossier 4 — Réseaux informatiques", text: "LAN signifie :", options: ["Large Area Network", "Local Area Network", "Light Area Network", "Long Area Network"], correct: [1] },
      { text: "L'adresse IP identifie :", options: ["Un logiciel", "Une machine sur un réseau", "Un fichier", "Un site web uniquement"], correct: [1] },
      { text: "TCP est :", options: ["Non fiable", "Fiable orienté connexion", "Sans connexion", "Graphique"], correct: [1] },
      { text: "UDP est :", options: ["Fiable", "Plus rapide mais non fiable", "Sécurisé", "Lent"], correct: [1] },
      { text: "OSI contient :", options: ["5 couches", "6 couches", "7 couches", "8 couches"], correct: [2] },
      { text: "Le firewall sert à :", options: ["Accélérer CPU", "Filtrer trafic réseau", "Stocker données", "Router IP"], correct: [1] },
      { text: "POP3 sert à :", options: ["Envoyer email", "Recevoir email", "DNS", "DHCP"], correct: [1] },
      { text: "DNS sert à :", options: ["Stocker fichiers", "Traduire noms en IP", "Accélérer CPU", "Créer réseaux"], correct: [1] },
      { text: "HTTP utilise le port :", options: ["21", "80", "110", "443"], correct: [1] },
      { text: "Le ping utilise :", options: ["FTP", "ICMP", "HTTP", "SMTP"], correct: [1] },
      { text: "NAT dynamique signifie :", options: ["IP fixe", "Traduction automatique IP privée → IP publique", "Pas de réseau", "WiFi uniquement"], correct: [1] },
      { text: "VLAN sert à :", options: ["Accélérer CPU", "Segmenter logiquement un réseau", "Créer virus", "Stocker données"], correct: [1] },
      { text: "Une attaque DDoS vise à :", options: ["Améliorer serveur", "Saturer un service réseau", "Chiffrer données", "Installer logiciel"], correct: [1] },
      { text: "Le protocole ARP sert à :", options: ["Traduire IP → MAC", "Traduire nom domaine", "Crypter fichiers", "Gérer CPU"], correct: [0] },
      { text: "Une adresse loopback est :", options: ["0.0.0.0", "127.0.0.1", "255.255.255.255", "192.168.1.1"], correct: [1] },
      { text: "Le découpage des données en segments est fait par :", options: ["Couche réseau", "Couche transport", "Couche liaison", "Couche physique"], correct: [1] },
      { text: "Une adresse IPv6 est :", options: ["32 bits", "48 bits", "128 bits", "64 bits"], correct: [2] },
      { text: "Le protocole SMTP est utilisé pour :", options: ["Web", "Email", "FTP", "DNS"], correct: [1] },
      { text: "Une DMZ est :", options: ["Zone protégée intermédiaire", "Base de données", "Antivirus", "CPU"], correct: [0] },
      { text: "Une adresse MAC est :", options: ["Logique et changeable", "Physique et unique", "Temporaire", "Routable"], correct: [1] }
    ]
  },
  {
    id: "tc_horeb_td2",
    label: "HOREB — TD 2 : QCM Web, Architecture, Réseaux",
    bloc: "tronc_commun",
    epreuveRef: "tc_horeb_td2",
    questions: [
      { section: "Dossier 1 — Technologies Web", text: "Dans une architecture Web moderne, quel composant est chargé de générer dynamiquement les pages HTML à partir des données de la base de données ?", options: ["Le navigateur Web", "Le serveur Web", "Le serveur d'applications", "Le DNS"], correct: [2] },
      { text: "Quel code HTTP indique qu'une ressource a été créée avec succès après une requête POST ?", options: ["200", "201", "301", "500"], correct: [1] },
      { text: "Parmi les méthodes HTTP suivantes, laquelle est considérée comme idempotente ?", options: ["POST", "PATCH", "PUT", "CONNECT"], correct: [2], note: "PUT remplace intégralement une ressource : rejouer la requête donne le même résultat." },
      { text: "Dans HTML5, quelle balise est la plus appropriée pour représenter un contenu autonome pouvant être distribué indépendamment ?", options: ["<section>", "<article>", "<aside>", "<div>"], correct: [1] },
      { text: "Quelle propriété CSS permet de transformer un conteneur en modèle Flexbox ?", options: ["position:flex", "display:flex", "flexbox:true", "layout:flex"], correct: [1] },
      { text: "En CSS, quelle unité est relative à la taille de police de l'élément racine (<html>) ?", options: ["em", "px", "rem", "vh"], correct: [2] },
      { text: "Dans JavaScript, quel mécanisme permet l'exécution asynchrone sans bloquer le thread principal ?", options: ["Promise", "Pointer", "Buffer", "Cookie"], correct: [0] },
      { text: "Quel protocole assure le chiffrement des communications HTTP ?", options: ["SSH", "FTP", "TLS", "SMTP"], correct: [2] },
      { text: "Quel est l'objectif principal du modèle MVC ?", options: ["Augmenter la vitesse du processeur", "Séparer les responsabilités entre les données, l'affichage et la logique métier", "Réduire la taille des images", "Éviter l'utilisation des bases de données"], correct: [1] },
      { text: "Lorsqu'un navigateur résout le nom www.example.com, quel protocole intervient en premier ?", options: ["FTP", "DNS", "SMTP", "IMAP"], correct: [1] },

      { section: "Dossier 2 — Architecture et technologies des ordinateurs", text: "Dans l'architecture de Von Neumann, quelle limitation est connue sous le nom de « goulot d'étranglement de Von Neumann » ?", options: ["La faible capacité de la mémoire cache", "Le partage du même bus pour les données et les instructions", "La faible fréquence du processeur", "La lenteur du disque dur"], correct: [1] },
      { text: "Quel composant du processeur est chargé d'effectuer les opérations arithmétiques et logiques ?", options: ["L'unité de contrôle (CU)", "L'UAL (ALU)", "Les registres", "Le chipset"], correct: [1] },
      { text: "Quel registre contient généralement l'adresse de la prochaine instruction à exécuter ?", options: ["MAR", "MDR", "PC (Program Counter)", "IR"], correct: [2] },
      { text: "Lors du cycle d'exécution d'une instruction, quel est l'ordre correct des étapes ?", options: ["Décodage → Recherche → Exécution", "Recherche → Décodage → Exécution", "Exécution → Décodage → Recherche", "Recherche → Exécution → Décodage"], correct: [1] },
      { text: "Quel type de mémoire possède le temps d'accès le plus faible ?", options: ["RAM", "Cache L1", "SSD", "Disque dur"], correct: [1] },
      { text: "Pourquoi la mémoire cache est-elle organisée en plusieurs niveaux (L1, L2 et L3) ?", options: ["Pour augmenter la capacité de stockage permanente", "Pour réduire progressivement le temps moyen d'accès aux données", "Pour remplacer totalement la RAM", "Pour augmenter la vitesse du disque dur"], correct: [1] },
      { text: "Quel bus transporte les informations permettant d'identifier l'emplacement mémoire à accéder ?", options: ["Bus de contrôle", "Bus de données", "Bus d'adresses", "Bus PCI Express"], correct: [2] },
      { text: "Dans un processeur moderne, le pipeline a principalement pour objectif de :", options: ["Réduire la capacité de la mémoire", "Exécuter plusieurs étapes d'instructions simultanément", "Diminuer la fréquence d'horloge", "Remplacer la mémoire cache"], correct: [1] },
      { text: "Quel mécanisme permet au processeur d'accéder directement aux périphériques sans intervention continue du CPU ?", options: ["IRQ", "DMA (Direct Memory Access)", "BIOS", "UEFI"], correct: [1] },
      { text: "Dans une mémoire cache associative, quel est l'avantage principal par rapport à une cache à correspondance directe ?", options: ["Elle est moins coûteuse", "Elle réduit les conflits de cache", "Elle est plus lente", "Elle ne nécessite aucun contrôleur"], correct: [1] },
      { text: "Quel composant de la carte mère coordonne traditionnellement les échanges entre le processeur, la mémoire et les périphériques ?", options: ["BIOS", "Chipset", "ALU", "GPU"], correct: [1] },
      { text: "Quelle technologie remplace progressivement le BIOS traditionnel sur les cartes mères modernes ?", options: ["FAT32", "UEFI", "NTFS", "SATA"], correct: [1] },
      { text: "Dans un processeur multicœur, quelle mémoire cache est généralement partagée entre tous les cœurs ?", options: ["Cache L1", "Cache L2", "Cache L3", "Registres"], correct: [2] },
      { text: "Quelle technologie de bus offre généralement le débit le plus élevé pour connecter une carte graphique moderne ?", options: ["PCI", "AGP", "PCI Express x16", "ISA"], correct: [2] },
      { text: "Une mémoire DDR5 à 5600 MT/s offre principalement une amélioration par rapport à la DDR4 grâce à :", options: ["Une réduction du nombre de broches", "Une augmentation de la bande passante mémoire", "Une suppression de la mémoire cache", "Une diminution du nombre de banques mémoire"], correct: [1] },

      { section: "Dossier 4 — Réseaux informatiques", text: "Dans cette architecture réseau, quel équipement assure la liaison entre le réseau interne et Internet ?", options: ["Le serveur", "Le routeur", "L'imprimante", "Le commutateur"], correct: [1] },
      { text: "Le rôle principal du routeur dans cette infrastructure est de :", options: ["Stocker les fichiers utilisateurs", "Imprimer les documents réseau", "Acheminer les paquets entre différents réseaux", "Gérer uniquement les comptes utilisateurs"], correct: [2] },
      { text: "Le serveur représenté dans cette architecture peut principalement assurer :", options: ["La connexion Wi-Fi uniquement", "Le partage de ressources et services réseau", "Le remplacement du routeur", "La conversion des signaux électriques"], correct: [1] },
      { text: "Le réseau reliant les postes « Direction », « Commercial », « Technicien », « Secrétariat » et « Atelier » correspond à :", options: ["Un WAN", "Un LAN", "Un MAN", "Un PAN"], correct: [1] },
      { text: "La connexion « ADSL - WiFi - 3G - VPN » indique principalement :", options: ["Les moyens possibles d'accès distant au réseau", "Les types de mémoire du serveur", "Les systèmes d'exploitation utilisés", "Les logiciels installés sur les postes"], correct: [0] },
      { text: "Un commercial itinérant qui se connecte via VPN utilise principalement :", options: ["Un tunnel sécurisé à travers Internet", "Une connexion directe au serveur sans authentification", "Une liaison Bluetooth", "Une adresse MAC publique"], correct: [0] },
      { text: "Dans cette architecture, quel équipement permet l'impression partagée par plusieurs utilisateurs ?", options: ["Routeur", "Serveur", "Imprimante réseau", "Carte réseau"], correct: [2] },
      { text: "Pour attribuer automatiquement des adresses IP aux postes du réseau, le serveur peut utiliser le service :", options: ["DNS", "DHCP", "FTP", "HTTP"], correct: [1] },
      { text: "Pour traduire les noms de domaine en adresses IP lors de l'accès Internet, on utilise :", options: ["DHCP", "DNS", "SMTP", "SSH"], correct: [1] },
      { text: "Quelle amélioration renforcerait le plus la sécurité de cette architecture ?", options: ["Supprimer le serveur", "Ajouter un pare-feu entre Internet et le réseau interne", "Remplacer tous les ordinateurs par des imprimantes", "Désactiver toutes les adresses IP"], correct: [1] }
    ]
  },
  {
    id: "tc_horeb_td3",
    label: "HOREB — TD 3 : QCM Web, Architecture (ATO)",
    bloc: "tronc_commun",
    epreuveRef: "tc_horeb_td3",
    questions: [
      { section: "Dossier 1 — Technologies Web", text: "Dans une architecture REST, quel code HTTP est le plus approprié lorsqu'une ressource demandée n'existe plus de façon permanente ?", options: ["301", "302", "404", "410"], correct: [3], note: "410 Gone = suppression explicite et définitive, contrairement à 404 (juste introuvable)." },
      { text: "Dans une architecture MVC Laravel, quel composant est chargé de recevoir les requêtes HTTP avant leur traitement ?", options: ["Middleware", "Route", "Contrôleur", "Modèle"], correct: [1] },
      { text: "Lequel des mécanismes suivants protège efficacement contre les attaques CSRF ?", options: ["JWT", "Token CSRF", "HTTPS", "Hash SHA-256"], correct: [1] },
      { text: "Une API REST respecte principalement quel principe architectural ?", options: ["Communication orientée connexion", "État conservé côté serveur", "Communication sans état (Stateless)", "Architecture Peer-to-Peer"], correct: [2] },
      { text: "Quelle différence fondamentale existe entre Local Storage et Session Storage ?", options: ["La taille maximale", "La persistance des données", "Le chiffrement", "Le protocole HTTP utilisé"], correct: [1] },
      { text: "Quel algorithme est principalement utilisé dans TLS pour l'échange sécurisé des clés ?", options: ["MD5", "RSA ou ECDHE", "CRC32", "DES"], correct: [1] },
      { text: "Dans Docker, quel composant permet d'isoler les processus des conteneurs ?", options: ["Hyperviseur", "Namespace Linux", "BIOS", "JVM"], correct: [1] },
      { text: "Quelle vulnérabilité permet principalement d'exécuter du JavaScript malveillant dans le navigateur d'un utilisateur ?", options: ["SQL Injection", "Buffer Overflow", "Cross Site Scripting", "DNS Spoofing"], correct: [2] },
      { text: "Quel est le rôle d'un Reverse Proxy comme Nginx ?", options: ["Héberger les bases Oracle", "Distribuer les requêtes entre plusieurs serveurs", "Créer les tables SQL", "Gérer uniquement le DNS"], correct: [1] },
      { text: "Dans HTTP/2, quel mécanisme améliore principalement les performances ?", options: ["Compression ZIP", "Multiplexage", "DHCP", "SMTP"], correct: [1] },

      { section: "Dossier 2 — Architecture et technologies des ordinateurs (ATO)", text: "Dans un processeur superscalaire, plusieurs instructions peuvent être exécutées simultanément grâce :", options: ["au cache L1", "aux unités d'exécution multiples", "au BIOS", "au chipset"], correct: [1] },
      { text: "Quel est le principal avantage d'une mémoire cache associative complète ?", options: ["Réduction des conflits", "Faible coût", "Grande capacité", "Simplicité"], correct: [0] },
      { text: "Lors d'une interruption matérielle (IRQ), quel composant décide du traitement de l'interruption ?", options: ["ALU", "Contrôleur d'interruptions", "RAM", "SSD"], correct: [1] },
      { text: "Quelle technologie améliore principalement les performances des SSD modernes ?", options: ["FAT32", "NVMe", "IDE", "BIOS"], correct: [1] },
      { text: "Lequel des éléments suivants est volatile ?", options: ["SSD", "ROM", "RAM", "Flash"], correct: [2] },
      { text: "Le rôle principal de la MMU est :", options: ["gérer les interruptions", "traduire les adresses virtuelles", "contrôler le disque", "gérer le BIOS"], correct: [1] },
      { text: "Dans une architecture multicœur, quel mécanisme garantit la cohérence du cache ?", options: ["RAID", "MESI", "DHCP", "SMTP"], correct: [1] },
      { text: "Quelle est la fonction principale du pipeline ?", options: ["Réduire le nombre d'instructions", "Augmenter le parallélisme", "Diminuer la fréquence", "Supprimer le cache"], correct: [1] },
      { text: "Le mode DMA permet principalement :", options: ["d'augmenter la RAM", "aux périphériques d'accéder directement à la mémoire", "de compresser les données", "de chiffrer les fichiers"], correct: [1] },
      { text: "Quel bus offre actuellement les meilleures performances pour les GPU ?", options: ["PCI", "AGP", "PCIe Gen5 x16", "ISA"], correct: [2] }
    ]
  },
  {
    id: "specialite_horeb_td3",
    label: "HOREB — TD 3 : QCM UML, BDD, POO, Réseaux",
    bloc: "specialite",
    epreuveRef: "specialite_horeb_td3",
    questions: [
      { section: "Dossier 1 — Modélisation UML", text: "Une action qu'un objet peut réaliser s'appelle :", options: ["Une opération", "Une classe", "Une fonction", "Une méthode"], correct: [0], note: "« Opération » = spécification abstraite (interface de la classe) ; « méthode » = son implémentation." },
      { text: "Que doit-on faire lors de l'analyse des besoins principaux d'un projet logiciel ?", options: ["Définir toutes les informations nécessaires du futur logiciel", "Découvrir les acteurs et les fonctionnalités du futur logiciel", "Décrire une fonctionnalité du futur logiciel", "Définir les packages ou les grandes parties du logiciel à créer"], correct: [1] },
      { text: "En Java, une association (dans un diagramme de classes UML) est implémentée par :", options: ["une variable d'instance", "une opération", "une variable de classe", "un constructeur"], correct: [0] },
      { text: "Un rôle (dans un diagramme de classes UML) se traduit-il en Java par :", options: ["un nom de variable", "une association", "un constructeur", "une opération"], correct: [0] },
      { text: "Entre une classe Véhicule et une classe Roue, quel type de relation est adéquat ?", options: ["Composition", "Association", "Héritage", "Agrégation"], correct: [3], note: "Test décisif = indépendance de cycle de vie : une roue peut exister/être réutilisée sans un véhicule précis ⟹ agrégation." },
      { text: "Entre une classe Véhicule et une classe Bateau, quel type de relation est adéquat ?", options: ["Composition", "Association", "Héritage", "Agrégation"], correct: [2], note: "Un Bateau est un type de Véhicule (généralisation/spécialisation)." },
      { text: "Considérons une association entre une classe Client et une classe Commande. Quelle multiplicité mettriez-vous du côté de Commande ?", options: ["0..1", "0..*", "1..*", "1..1"], correct: [1] },
      { text: "Qu'est-ce qu'une relation dite extend (B --> A) ?", options: ["Le cas d'utilisation A est réalisé avant le cas d'utilisation B", "Le cas d'utilisation A a toujours besoin du cas d'utilisation B", "Le cas d'utilisation A peut éventuellement avoir besoin du cas d'utilisation B", "Le cas d'utilisation B peut éventuellement avoir besoin du cas d'utilisation A"], correct: [2] },
      { text: "Qu'est-ce qu'une relation dite include (A --> B) ?", options: ["Le cas d'utilisation A est réalisé avant le cas d'utilisation B", "Le cas d'utilisation A a toujours besoin du cas d'utilisation B", "Le cas d'utilisation A peut éventuellement avoir besoin du cas d'utilisation B", "Le cas d'utilisation B peut éventuellement avoir besoin du cas d'utilisation A"], correct: [1] },
      { text: "Quels sont les types de diagrammes au sein d'UML ?", options: ["Diagrammes de structure ou diagrammes statiques", "Diagrammes d'implémentation", "Diagrammes de comportement", "Diagrammes de déploiement", "Diagrammes d'interaction ou diagrammes dynamiques"], correct: [0, 2, 4], note: "3 familles UML 2 réelles : structure (a), comportement (c) dont les diagrammes d'interaction (e). « Implémentation » (b) est un terme UML 1 obsolète ; « déploiement » (d) est un diagramme précis, pas une catégorie." },
      { text: "Quelle organisation édite et normalise aujourd'hui le langage UML ?", options: ["Eclipse Foundation", "Apache Software Foundation", "Object Management Group", "OW2", "Aucune réponse n'est bonne"], correct: [2] },
      { text: "Quelle est la bonne relation entre un acteur « Peintre », un acteur « Artiste » et un acteur « Chanteur » ?", options: ["Include", "Agrégation", "Héritage", "Composition", "extends"], correct: [2], note: "Peintre et Chanteur sont deux spécialisations de l'acteur générique Artiste." },

      { section: "Dossier 2 — Base de données", text: "Dans la phase de conception d'une base de données, au niveau conceptuel, on :", options: ["recense les règles d'organisation", "définit le type de base de données", "recense les règles de gestion", "définit l'architecture réseau"], correct: [2] },
      { text: "Dans un modèle conceptuel de données, trouver l'affirmation fausse :", options: ["Une propriété peut se retrouver dans plusieurs endroits du modèle", "Une relation peut relier plus de deux objets", "Une ou plusieurs propriétés permettent d'identifier de manière unique un objet", "La dimension d'une relation est le nombre d'objets rentrant dans la liaison"], correct: [0], note: "Règle MERISE : chaque propriété doit apparaître une seule fois dans le modèle (non-redondance)." },
      { text: "On souhaite sélectionner tous les enregistrements d'une table nommée « PRODUITS ». Choisissez la requête SQL convenable :", options: ["select distinct id from PRODUITS", "select * from PRODUITS where reference not null", "select * from PRODUITS", "select * where PRODUITS"], correct: [2] },
      { text: "L'instruction SQL : SELECT nom, count(*) FROM agent WHERE age > 10 GROUP BY age ;", options: ["permet de lister le nom de tous les agents de la table agent", "permet d'avoir le nombre d'agents de plus de 10 ans", "permet d'avoir le nombre d'agents par tranche d'âge", "ne fonctionne pas"], correct: [2], note: "Sous réserve : « nom » hors GROUP BY est rejeté en SQL strict (ONLY_FULL_GROUP_BY)." },
      { text: "Comment la communication est-elle établie avec le serveur MySQL ?", options: ["SQL", "Des appels réseau", "Un langage de programmation comme C++", "APIs"], correct: [1] },
      { text: "Quelle instruction est utilisée pour sélectionner une base de données par défaut ?", options: ["USE", "CREATE", "DROP", "SCHEMA"], correct: [0] },
      { text: "Quelle commande est utilisée pour afficher toutes les tables existantes dans une base de données ?", options: ["SHOW TABLES", "SHOW TABLE", "SHOW", "Aucune de ces réponses"], correct: [0] },
      { text: "Quel est le format correct pour stocker la date dans SQL ?", options: ["DEC-01-1994", "08-1994-12", "08-DEC-16", "1994-12-08"], correct: [3], note: "Format ISO 8601 (AAAA-MM-JJ)." },
      { text: "[Exercice hôtel] Créer la table RESERVATION (Reservation_ID, Date_Reservation, #Client_ID) :", options: ["FOREIGN KEY (Client_ID) REFERENCES CLIENT déclarée séparément + PRIMARY KEY (Reservation_ID)", "Client_ID integer REFERENCES CLIENT (raccourci colonne) + PRIMARY KEY (Reservation_ID)", "Reservation_ID integer(5) PRIMARY KEY, Date_Reservation Datetime(10)", "Client_ID integer FOREIGN KEY REFERENCES CLIENT (au niveau colonne)", "Aucune réponse n'est juste"], correct: [0, 1], note: "(c) utilise une précision non standard (integer(5)/Datetime(10)) ; (d) est une vraie erreur de syntaxe (FOREIGN KEY ne s'utilise pas ainsi au niveau colonne)." },
      { text: "[Exercice hôtel] Afficher les noms des hôtels ayant plus de 15 chambres « Climatisé » :", options: ["WHERE Type_Chambre='Climatisé' ... GROUP BY Hotel_ID, Nom_Hotel HAVING Count(*)>15 (Hotel_ID non qualifié)", "WHERE ... AND Count(*)>15 GROUP BY ... HAVING Type_Chambre='Climatisé'", "GROUP BY Hotel_ID, Nom_Hotel, Type_Chambre HAVING Type_Chambre='Climatisé' AND Count(*)>15", "WHERE Type_Chambre='Climatisé' ... GROUP BY HOTEL.Hotel_ID, Nom_Hotel HAVING Count(*)>15 (qualifié)"], correct: [3], note: "(d) qualifie HOTEL.Hotel_ID, évitant l'ambiguïté (Hotel_ID existe dans CHAMBRE et HOTEL). (b) est invalide : COUNT(*) ne peut pas être dans un WHERE." },
      { text: "[Exercice hôtel] Afficher les noms des clients n'ayant jamais réservé à Parakou :", options: ["NOT IN (SELECT * FROM ...) — colonne multiple dans NOT IN", "Filtre Ville <> 'Parakou' avec jointure directe", "NOT IN (SELECT DISTINCT Client_ID FROM ... WHERE Ville='Parakou')", "Aucune réponse juste"], correct: [2], note: "(a) SELECT * dans un NOT IN est une erreur de syntaxe. (b) renvoie aussi les clients ayant réservé à Parakou ET ailleurs — logique fausse." },
      { text: "[Exercice hôtel] Afficher le nombre de chambres Climatisé dans un hôtel dont l'identifiant est donné :", options: ["WHERE Type_Chambre='Climatisé' AND Hotel_ID='X'", "WHERE Hotel_ID=... GROUP BY Type_Chambre HAVING Type_Chambre='Climatisé'", "GROUP BY Hotel_ID, Type_Chambre HAVING ...; AND Hotel_ID=... (point-virgule au milieu)", "WHERE Type_Chambre='Climatisé' AND Hotel_ID=[Identifiant hôtel]", "Aucune réponse n'est juste"], correct: [0, 3], note: "(a) et (d) sont la même requête (notation de paramètre différente). (b) ne renvoie aucune ligne si 0 chambre climatisée (au lieu de 0 explicite). (c) contient un point-virgule qui coupe la requête en deux instructions invalides." },

      { section: "Dossier 3 — Programmation Orientée Objet", text: "[C++] Soit int a = 7 ; laquelle des déclarations suivantes est correcte ?", options: ["int & b = 7;", "int & b = &7;", "int & b = NULL;", "int & b = *a;", "int & b = a;"], correct: [4], note: "Une référence C++ doit être initialisée avec une lvalue existante du bon type : seul « a » convient." },
      { text: "[C++] std::cout << f(); avec int &f() {int a = 5; return a;}", options: ["affiche l'adresse de a", "affiche la valeur 5", "provoque une erreur de compilation", "provoque une erreur d'exécution"], correct: [1], note: "Comportement indéfini en toute rigueur (référence vers variable locale détruite), mais réponse pédagogique attendue : b." },
      { text: "[C++] this est :", options: ["un pointeur", "une référence", "un pointeur et une référence", "Aucune des réponses précédentes"], correct: [0] },
      { text: "[C++] Une classe qui hérite d'une méthode virtuelle pure (sans la redéfinir) est :", options: ["abstraite", "concrète", "peut être instanciée", "provoque une erreur de compilation"], correct: [0] },
      { text: "[C++] Une exception qui n'est pas capturée par une clause catch :", options: ["c'est impossible, elle doit être obligatoirement capturée", "provoque l'exécution de std::unexpected", "provoque l'exécution de la fonction dans laquelle c'est défini", "std::terminate provoque l'exécution de la fonction std::catch"], correct: [3], note: "Aucune option n'est rigoureusement correcte (règle réelle : appel de std::terminate(), qui appelle std::abort() par défaut) — d) mentionne std::terminate mais avec un « std::catch » qui n'existe pas, probable coquille du document source." },
      { text: "[C++] La clause catch (...)", options: ["attrape uniquement les exceptions de type std::exception", "n'attrape aucune exception", "attrape n'importe quelle exception", "attrape uniquement les exceptions de type ..."], correct: [2] },
      { text: "[Java] La déclaration int array[][] = new int[][2]; est-elle correcte ?", options: ["Oui", "Non", "Cela dépend du compilateur", "Incorrect car array est un mot clé"], correct: [1], note: "Seule la dimension la plus à gauche peut être omise dans un new de tableau multidimensionnel." },
      { text: "[Java] La librairie JNDI est associée au package :", options: ["java.jndi", "javax.jndi", "javax.naming", "javax.db"], correct: [2] },
      { text: "[Java] int a = 3; int b = 7; int res = ++a + ++b; System.out.printf(\"%d - %d - %d\", a, b, res);", options: ["4 - 8 - 8", "4 - 8 - 10", "4 - 8 - 12", "4 - 8 - 16"], correct: [2], note: "++a → 4, ++b → 8, res = 4+8 = 12." },
      { text: "[Java] Quelle est la taille, en octets, du type float ?", options: ["1 octet", "2 octets", "4 octets", "8 octets"], correct: [2] },
      { text: "[Java] Quelle est la fonctionnalité de Class.getInstance() ?", options: ["Elle invoque le constructeur", "Elle a la même fonctionnalité que l'opérateur new", "Elle crée un objet si la classe n'a pas de constructeur défini", "Aucune de ces réponses"], correct: [1], note: "java.lang.Class n'a pas de méthode getInstance() ; probable confusion avec Class.newInstance() (dépréciée), qui instancie via le constructeur sans argument, comme new." },
      { text: "[Java] Exception est une :", options: ["Classe", "Interface", "Classe abstraite", "Autres"], correct: [0] },

      { section: "Dossier 4 — Réseaux informatiques", text: "Quelle est la plage d'hôtes valide dont l'adresse IP 172.16.10.22 / 255.255.255.240 fait partie ?", options: ["172.16.10.20 à 172.16.10.22", "172.16.10.1 à 172.16.10.255", "172.16.10.16 à 172.16.10.23", "172.16.10.17 à 172.16.10.31", "172.16.10.17 à 172.16.10.30"], correct: [4], note: "/28 = blocs de 16 ; .22 est dans le bloc 16-31 ⟹ réseau .16, diffusion .31, plage utilisable .17-.30." },
      { text: "Dans le modèle OSI, le hub est un périphérique de la couche :", options: ["Réseau", "Liaison de données", "Application", "Physique", "Application"], correct: [3], note: "Simple répéteur électrique sans intelligence de couche 2 : couche 1 (Physique). (« e. Application » est une coquille dupliquée du document source.)" },
      { text: "Sur IPTABLES, quelle option permet d'être en mode STATEFUL ?", options: ["--load-module-stateful", "-m conntrack --stateful", "-A FORWARD", "-m conntrack --ctstate RELATED,ESTABLISHED"], correct: [3] },
      { text: "Lequel parmi ces noms ne désigne pas un protocole de routage ?", options: ["BGP", "OSPF", "RIP", "SNMP"], correct: [3], note: "SNMP est un protocole de supervision, pas de routage." },
      { text: "Un système de noms de domaine (DNS) ne permet pas :", options: ["d'associer un nom de machine à une adresse réseau", "d'associer une adresse réseau à un nom de machine", "d'indiquer le serveur de mail d'un domaine", "de localiser géographiquement un ordinateur"], correct: [3] },
      { text: "Un réseau a comme adresse 180.35.128.0 et pour masque 255.255.240.0. Quelle est l'adresse de broadcast ?", options: ["180.35.255.255", "180.35.143.255", "180.35.159.25", "180.35.192.255"], correct: [1], note: "/20 = blocs de 16 sur le 3ᵉ octet ; 128 est déjà un multiple de 16 ⟹ diffusion 180.35.143.255." },
      { text: "Une machine a comme adresse IP 150.56.188.80 et se trouve dans un réseau dont le masque est 255.255.240.0. Quelle est l'adresse du réseau ?", options: ["150.56.0.0", "150.56.128.0", "150.56.176.0", "Aucune des réponses ci-dessus n'est correcte"], correct: [2], note: "188 tombe dans le bloc 176-191 (blocs de 16) ⟹ réseau 150.56.176.0." },
      { text: "CRC signifie :", options: ["Cyclic Redundancy Check", "Code Repeat Check", "Code Redundancy Check", "Cyclic Repeat Check"], correct: [0] },
      { text: "Lequel des éléments suivants est un protocole de liaison de données ?", options: ["Ethernet", "Protocole point à point", "HDLC", "Toutes les réponses sont vraies"], correct: [3] },
      { text: "Lequel des protocoles suivants est le protocole d'accès multiple pour le contrôle d'accès par canal ?", options: ["CSMA/CD", "CSMA/CA", "CSMA/CD et CSMA/CA", "Aucune de ces réponses n'est vraie"], correct: [2] },
      { text: "La couche réseau concerne les :", options: ["bits", "frames", "packets", "Aucune de ces réponses n'est vraie"], correct: [2] },
      { text: "Dans un réseau de circuit virtuel, chaque paquet contient :", options: ["une adresse complète de la source et de la destination", "un numéro court de VC", "seule l'adresse source", "seule l'adresse de destination"], correct: [1] }
    ]
  }
];
