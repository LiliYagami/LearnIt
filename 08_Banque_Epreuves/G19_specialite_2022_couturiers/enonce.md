# SIL — Spécialité 2022 — Cas « Application Couturiers »

*Source : `Epreuve/G19/Epreuve_SIL_Specialite_2022.pdf` — Durée : 2h. Production limitée à 4
pages.*

## Dossier 1 : Modélisation UML

Le ministère de la formation technique sollicite le développement d'une application pour les
couturiers, avec les fonctionnalités suivantes : remplacer le catalogue papier (visualisation
des modèles), sauvegarder les mesures des clients, permettre la prise de rendez-vous, permettre
les échanges couturier/client, commander en ligne (paiement via **FedaPay**).

Actions possibles : prendre la mesure d'un client, prendre un rendez-vous, créer un client,
publier un modèle, créer une commande, payer sa commande, échanger. Un **client** est
caractérisé par nom, prénom, téléphone, et ses mesures (poignet, tour de hanche, pantalon,
colle, bras, main, …). Un client peut passer des **commandes** : on enregistre le client, la
date de commande, la date de livraison, le montant, l'avance. Une commande concerne une ou
plusieurs **tenues**, chacune caractérisée par un modèle et la photo du pagne ; chaque
**modèle** a un nom (ex. boubou, veste, chemise manche courte…). Certaines actions nécessitent
d'être connecté.

**Travail à faire :**
1. Proposer un diagramme des cas d'utilisation (identifier d'abord les acteurs et les cas).
2. Pour le cas « Prendre mesure », proposer sa description textuelle.
3. Proposer le diagramme de classes de cette application.
4. Proposer le diagramme d'objets résultant.
5. Pour le cas « Prendre mesure », proposer son diagramme de séquence.

## Dossier 2 : Base de données

1. Quelle clause SQL modifie un champ existant d'une table ? a) ALTER b) FROM c) SELECT
   d) MODIFY e) UPDATE
2. Quelle clause SQL filtre les tuples de groupes ? a) HAVING b) FROM c) WHERE d) SELECT
   e) FILTER

Une structure souhaite automatiser la gestion de sa bibliothèque :
```
OUVRAGE (CodeOuvrage, Titre, NbExemplaire, #NumAuteur)
AUTEUR  (NumAuteur, NomAuteur, Ville, Pays)
LANGUE  (CodeLangue, NomLangue)
PARAITRE (#CodeLangue, #CodeOuvrage, Dateparution)
AUTEUR_SECONDAIRE (#CodeOuvrage, #NumAuteur)
```

3. a. Sachant que les autres tables existent déjà, créez la table `PARAITRE` (clés
   primaire/étrangères), sachant que la date de parution par défaut est la date système et ne
   peut être antérieure à celle-ci.
   b. Afficher les numéros et noms des auteurs ayant écrit plus de 15 ouvrages en tant qu'auteur
   secondaire dans la langue « Russe ».
   c. Afficher les titres des ouvrages parus dans **toutes** les langues.

*(Le dictionnaire des données en Annexe 1, référencé par l'énoncé, n'est pas lisible sur le
document source — les types de colonnes ne sont donc pas détaillés ci-dessus.)*

## Dossier 3 : Programmation orientée objet (Java et C++)

1. En Java, on a : a) passage par valeur uniquement b) passage par adresse c) passage par
   référence d) les trois (valeur, adresse, référence)
2. En C++, on a : a) passage par valeur et par adresse b) passage par valeur, par adresse et
   par référence c) passage par valeur et par référence d) passage par valeur et par adresse
3. Dans l'écriture `int a = 5; int b = &a;` : a) b fait référence à a b) a fait référence à b
   c) a pointe vers l'adresse de b d) b pointe vers l'adresse de a
4. Quelle est la sortie du pseudo-code suivant ?
   ```cpp
   int a = 4, b = 5;
   if (a++ < ++b)
       cout << "A:" << ++a << "B:" << b++ << endl;
   else
       cout << "Y:" << a++ << "B:" << ++b << endl;
   ```
5. La clause `catch` en Java ne peut s'utiliser sans la clause : a) catch b) finally c) throw
   d) throws
6. La signature de `main()` en Java est : a) `public static void main(int a)`
   b) `public static void main(String[] v)` c) `public void static main(int a)`
   d) `public void int main(String[] v)`
7. Donner l'intrus : a) swing b) awt c) util d) iostream
8. Le bytecode Java est un fichier d'extension : a) `.byte` b) `.class` c) `.code` d) `.cpp`
9. Donner l'intrus parmi ces affirmations : a) une classe abstraite comporte un constructeur
   b) une classe abstraite peut être instanciée c) une classe abstraite peut hériter d'une
   classe quelconque d) une classe abstraite est une interface
10. Donner l'intrus : a) byte b) super c) extends d) implements
