# SIL — Tronc Commun 2022

*Source : `Epreuve/G8/Epreuve_SIL_Tronc_Commun_2022.pdf` — Durée : 2 heures. Production limitée
à 4 pages.*

## Dossier 1 : Architecture et technologie des ordinateurs

1. La mémoire cache est : a) une partie de la RAM b) une mémoire qui cache une partie de la RAM
   c) une mémoire cachée contenant des données confidentielles d) une mémoire qui accélère le
   traitement du processeur

2. Windows Server est : a) multi-utilisateurs multitâches b) mono-utilisateur multitâches
   c) multi-threading multitâches d) sensible au MS-DOS

3. Un serveur est à tolérance aux pannes lorsqu'il : a) a une grande capacité de mémoire
   b) a une grande capacité de disque dur c) a une mémoire cache d) supporte la technologie RAID

4. La taille du disque dur 2.5" correspond à : a) 5 cm b) 7 cm c) 5,35 cm d) 6,35 cm

5. Sur quoi branche-t-on les lecteurs/graveurs CD/DVD ? a) IDE b) AGP c) PCI d) SATA

6. Le disque SSD est classé dans les mémoires dites : a) vives b) mortes c) volatiles d) flash

7. La « mémoire swap » est : a) la mémoire principale d'un ordinateur b) la mémoire secondaire
   d'une instance d'un système d'exploitation c) la mémoire secondaire d'un ordinateur d) une
   zone de mémoire du BIOS

8. « Hot-Plug » signifie que le serveur : a) prend les disques chauds b) utilise les disques
   durs en clé USB c) permet de brancher un disque à chaud d) permet de brancher un disque
   allumé e) permet de débrancher un disque à chaud

9. Laquelle de ces expressions **ne représente pas** le NOR exclusif (XNOR) de x et y ?
   a) xy + x'y' b) x⊕y' c) x'⊕y d) x'⊕y'

10. Un « BUS » informatique est composé de : a) registres b) accumulateurs c) un ensemble de
    lignes parallèles d) l'horloge de l'ordinateur

## Dossier 2 : Réseaux informatiques

1. L'adresse `127.0.0.1` est l'adresse : a) IP de l'ordinateur b) MAC de l'ordinateur
   c) de bouclage d) du sous-réseau e) du réseau

2. Pour vérifier l'adresse IP d'une machine sous Windows, on utilise : a) ping b) ping /a
   c) ping /all d) ipconfig e) ipconfig/p f) ipconfig /al

3. L'attribution automatique des adresses IP aux postes est possible grâce : a) au routeur
   b) au switch c) au serveur DNS d) au serveur DHCP e) au serveur FTP

4. Le serveur de noms de domaine : a) partage des noms aux ordinateurs b) nomme les composants
   c) substitue les adresses IP aux URL d) donne des URL aux sites web e) nomme un site web

5. Dans le modèle OSI, la couche Session est chargée de : a) l'ouverture/fermeture de la
   communication entre deux appareils b) la communication de bout en bout c) faciliter le
   transfert de données sur le même réseau d) la conversion des données en flux binaire

6. Quel équipement réalise l'interconnexion de réseaux ? a) Une adresse IP b) Un serveur de
   noms c) Un routeur d) Aucune de ces réponses

7. L'adresse IP `180.30.17.20` est une adresse de : a) classe A b) classe B c) classe C
   d) classe D

8. Un réseau de classe B est découpé en sous-réseaux avec un masque final `255.255.252.0`. En
   combien de sous-réseaux a-t-il été découpé ? a) 32 b) 64 c) 128 d) 256

9. Réseau `180.35.128.0`, masque `255.255.240.0`. Quelle est l'adresse de broadcast ?
   a) 180.35.255.255 b) 180.35.143.255 c) 180.35.159.25 d) 180.35.192.255

10. Machine `150.56.188.80`, masque `255.255.240.0`. Quelle est l'adresse du réseau ?
    a) 150.56.0.0 b) 150.56.128.0 c) 150.56.176.0 d) Aucune de ces réponses

## Dossier 3 : Tableur Excel

Un complexe scolaire (cycles primaire/secondaire, régimes internat/externat/demi-pension) tient
sa gestion des frais scolaires sous Excel. La feuille **FRAIS** donne les tarifs par cycle et
régime. La feuille **PARENT** liste chaque enfant inscrit (matricule parent, nom, prénom, code
régime, intitulé régime, cycle, nombre d'enfants du même parent sur cette ligne, montant sans
remise). La feuille **PAIE** ne doit contenir en saisie que le matricule du parent — tout le
reste doit être calculé.

Barème de remise sur le total des frais, selon le nombre d'enfants inscrits par le parent :
- moins de 2 enfants : aucune remise
- 2 ou 3 enfants : 4 %
- 4, 5 ou 6 enfants : 6 %
- plus de 6 enfants : 10 %

**Travail à faire :** élaborer le dictionnaire des formules permettant d'automatiser :
- dans **PARENT** : l'intitulé du régime (à partir du code) et le montant sans remise (à partir
  du cycle et du régime) ;
- dans **PAIE** : le total sans remise, le nombre d'enfants, la remise, le total net, la recette
  totale et le nombre de parents dont le total net est compris entre 750 000 et 2 000 000.

### QCM Excel (culture générale du tableur)

2. N'est **pas** un type de donnée valide dans Excel : a) Number b) Character c) Label
   d) Date/Time

3. Une valeur numérique est traitée comme du texte si elle est précédée de : a) apostrophe (')
   b) point d'exclamation (!) c) dièse (#) d) tilde (~)

4. Zone permettant de saisir valeurs et formules : a) barre de titre b) barre de menus
   c) barre de formule d) barre d'outils standard

5. Le symbole `$` dans une référence (ex. `$B$2:$B$10`) : a) crée une référence absolue
   b) fait changer l'adresse à la copie c) modifie l'onglet d) masque l'adresse en barre d'état

6. Une grille de colonnes et lignes étiquetées s'appelle : a) boîte de dialogue
   b) feuille de calcul c) presse-papiers d) barre d'outils

7. Symbole qui fige une colonne/ligne dans une formule : a) $ b) * c) % d) &

8. Meilleure façon de référencer la cellule A10 de la Feuille 3 depuis la Feuille 1 :
   a) sheet3!A10 b) sheet1!A10 c) Sheet3!A10 d) A10

9. Langage utilisé pour les macros Excel : a) Visual Basic b) C c) Visual C++ d) Java

10. N'est **pas** un terme de MS-Excel : a) Cellules b) Lignes c) Colonnes d) Document

11. Nombre de feuilles de calcul qu'un classeur peut contenir : a) 3 b) 8 c) 255
    d) Aucune de ces réponses
