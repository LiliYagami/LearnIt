# Épreuve de Spécialité — QCM (UML, Bases de Données, POO, Réseaux)

*Source : `Epreuve/PDFs/SYSTÈME INFORMATIQUE ET LOGICIEL - SPÉCIALITÉ.pdf` — Durée : 2 heures.*

## Dossier I : Modélisation UML

1. Que signifie une relation « include » entre les cas d'utilisation A et B (`A → B`) ?
   a) A est réalisé avant B b) A a toujours besoin du cas d'utilisation B c) A peut
   éventuellement avoir besoin de B d) B peut éventuellement avoir besoin de A
2. On considère une association entre la classe `Patient` et la classe `Consultation`. Quelle
   multiplicité mettre du côté `Patient` ? a) `0..1` b) `0..*` c) `1..*` d) `1..1`
3. Entre une classe `Salle` et une classe `Table`, quelle relation est adéquate ? a) Composition
   b) Association c) Héritage d) Agrégation
4. Entre une classe `Répertoire` et une classe `Fichier`, quelle relation est adéquate ?
   a) Composition b) Association c) Héritage d) Agrégation
5. Que doit-on faire lors de l'analyse des besoins principaux d'un projet logiciel ? a) Définir
   toutes les informations nécessaires du futur logiciel b) Découvrir les acteurs et les
   fonctionnalités du futur logiciel c) Décrire une fonctionnalité du futur logiciel d) Définir
   les grandes parties du logiciel à créer
6. Une association binaire est une association bidirectionnelle. a) Vrai b) Faux

## Dossier II : Bases de Données

1. Quelle clause faut-il utiliser pour modifier le champ existant d'une table ? a) `ALTER`
   b) `FROM` c) `SELECT` d) `MODIFY`
2. Quelle clause faut-il utiliser pour filtrer les groupes ? a) `HAVING` b) `FROM` c) `WHERE`
   d) `SELECT`
3. Pour quel type de données le nombre d'octets utilisés dépend des données d'entrée ?
   a) `Varchar` b) `Char` c) les deux `Varchar` et `Char` d) Aucune de ces réponses

On considère le schéma relationnel ci-après :
```
agent (Numagent, nom, prenom, salaire, qualification, departement)
```

4. Quelle est la requête pour obtenir le salaire moyen des agents de qualification
   « programmeur » ? a) `Select Numagent, salaire from agent where
   qualification="programmeur";` b) `Select Numagent, moyenne(salaire) from agent where
   qualification="programmeur";` c) `Select moyenne(salaire) from agent where
   qualification="programmeur";` d) `Select avg(salaire) from agent where
   qualification="programmeur";`
5. Quelle est la requête pour obtenir le salaire minimum par département ? a) `Select
   min(sal), departement from agent;` b) `Select Numagent, min(sal) from agent group by
   departement;` c) `Select departement, min(sal) from employes group by departement;`
   d) `Select min(sal) from agent group by departement;`

## Dossier III : Programmation orientée objet (Java ou C++)

1. Quel est le modificateur d'accès le plus contraignant ? a) `private` b) `public`
   c) `protected` d) `package`
2. En Java ou C++, une association (dans un diagramme de classes UML) est-elle implémentée
   par ? a) une variable d'instance b) une opération c) une variable de classe
   d) un constructeur
3. Un rôle (dans un diagramme de classes UML) se traduit-il en Java par ? a) un nom de
   variable b) une association c) un constructeur d) une opération
4. À quoi servent les constructeurs ? a) Initialiser les attributs pour obtenir des objets
   b) Construire les membres de données c) À la fois initialiser les objets et construire les
   données membres d) Supprimer les objets
5. Quelle est la sortie du code C++ suivant ?
   ```cpp
   #include <iostream>
   using namespace std;
   class Calculer {
       int x, y;
       public:
           void val(int, int);
           int somme() { return (x + y); }
   };
   void Calculer::val(int a, int b) {
       x = ++a;
       y = b++;
   }
   Calculer::Calculer() {
       x = 0; y = 0;
   }
   int main() {
       Calculer calcul;
       calcul.val(5, 10);
       cout << "La somme = " << calcul.somme();
       return 0;
   }
   ```
   a) La somme = 16 b) La somme = 17 c) La somme = 15

   *(Note : le second argument passé à `val()` dans le scan source est partiellement illisible ;
   il a été reconstitué à `10` par cohérence avec les options proposées — voir le corrigé pour le
   raisonnement général applicable quelle que soit la valeur exacte.)*

## Dossier IV : Téléinformatique et Réseaux

1. Laquelle des propositions suivantes correspond à une topologie **logique** ? a) Étoile
   b) Personal Area Network (PAN) c) Token Ring d) Bus
2. Quelle est la plage d'hôtes valide dont l'adresse IP `172.16.10.22 / 255.255.255.240` fait
   partie ? a) `172.16.10.20` à `172.16.10.22` b) `172.16.10.1` à `172.16.10.255`
   c) `172.16.10.16` à `172.16.10.23` d) `172.16.10.17` à `172.16.10.31` e) `172.16.10.17` à
   `172.16.10.30`
3. Dans le modèle OSI, le switch est un périphérique de la couche : a) Réseau b) Liaison de
   données c) Application d) Physique
4. Quel protocole est utilisé pour trouver l'adresse MAC d'un périphérique local ? a) ICMP
   b) IP c) ARP d) RARP
