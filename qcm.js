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
  }
];
