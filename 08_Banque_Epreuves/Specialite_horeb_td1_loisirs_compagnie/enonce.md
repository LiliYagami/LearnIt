# Préparation Examen National SIL — Spécialité — TD 1 (5 juillet 2026) — « Loisirs & Compagnie »

*Source : `Epreuve/PDFs/ADITIONALPDFs/SUJET ES TD1 du 5 JUILLET.pdf` (HOREB ACADEMY) —
Durée : 9h à 14h. 4 dossiers : UML, SQL, POO (C++/Java), Réseaux.*

## Dossier 1 : UML

La société « Loisirs & compagnie », chargée de gérer des spectacles, vous invite à lui mettre en
place une base de données pour lui faciliter sa gestion. La société dispose de plusieurs salles
de spectacle dans toutes les communes du Bénin. Les spectacles sont programmés à l'avance et les
salles occupées ont des capacités différentes et sont de différents types.

Un spectacle c'est une ou plusieurs représentations d'un ou de plusieurs artistes. Chaque
représentation a lieu dans une salle donnée, à une date donnée et à une heure donnée. Pour un
spectacle, il y a toujours un artiste principal qui se produit à toutes les représentations du
spectacle, et des artistes secondaires qui sont programmés pour certaines représentations du
spectacle.

Les tickets sont de différents types (réservations, place assise, place debout, etc.) et leurs
prix varient selon la représentation et le type. À la fin de chaque représentation, le nombre de
tickets vendus par type est enregistré.

Les clients qui désirent organiser des spectacles envoient au service commercial une demande de
salles. L'agent du service commercial édite la liste des salles disponibles. Les clients
choisissent les salles qu'ils désirent, et l'agent du service commercial enregistre la réservation
de salle. Le chef service production est chargé de modifier les réservations de salles. Dans ce
cas, il vérifie d'abord si les nouvelles périodes données par le client sont valides (salles
inoccupées).

La plupart des salles appartiennent à la société. Les autres sont mises à la disposition de la
société par des particuliers et pour elles, on enregistre le nom et prénom du propriétaire. Une
salle est composée d'un ensemble de pièces (bureau, loges des artistes, estrade, etc.). Ce sont
toutes ces pièces qui forment la salle. Donc l'indisponibilité d'une salle entraîne celle de
toutes les pièces.

Le chef service commercial est chargé de la vente des billets. Les billets peuvent être vendus
par Internet.

**Processus de vente de ticket en ligne**

Le client qui désire acheter un ticket en ligne ouvre la page de demande de ticket. Le système lui
demande les informations concernant le spectacle auquel il désire assister. Le client entre ces
informations. Le système affiche la liste des représentations répondant aux critères spécifiés.
Si la représentation recherchée s'affiche, le client la sélectionne. Le système affiche les
informations qui lui sont associées et demande au client de saisir les informations pour un
paiement électronique. La validation des informations par le client envoie le formulaire à un
service de paiement en ligne. Si l'opération s'est bien effectuée, un ticket électronique est
édité que le client peut imprimer. Dans le cas contraire, un message d'erreur est renvoyé et
l'opération est abandonnée. Si le client n'a pas trouvé la représentation qu'il recherche, il peut
procéder à la modification des critères de recherche ou abandonner l'opération.

**T.A.F :**

1. Présenter le diagramme de classes correspondant.
2. Présenter le diagramme de cas d'utilisation correspondant.
3. Présenter un diagramme d'objet de l'association qui permet d'enregistrer le nombre de tickets
   vendus par type.
4. Présenter le diagramme d'activité du cas d'utilisation vente des tickets en ligne.

### Annexe — Propriétés

| Désignation en clair | Description |
|---|---|
| NumSpectacle | Numéro du spectacle |
| NomSpectacle | Nom du spectacle |
| NumSalle | Numéro de la salle |
| Capacité | Capacité de la salle |
| TypeSalle | Type de la salle |
| NumArtiste | Numéro d'un artiste |
| NomArtiste | Nom d'un artiste |
| NumReprésentation | Numéro d'une représentation |
| DateReprésentation | Date de la représentation |
| HdeReprésentation | Heure de début d'une représentation |
| HfinReprésentation | Heure de fin d'une représentation |
| CodeTicket | Code d'un type de ticket |
| Libellé | Libellé du type de ticket |
| Montant | Montant d'un type de ticket pour une représentation |
| Nbticket | Nombre de tickets d'un type donné vendus pour une représentation |
| Num_pièce | Numéro d'une pièce |
| Lib_pièce | Libellé d'une pièce |
| Nom_pro | Nom du propriétaire d'une salle |
| Pre_pro | Prénom du propriétaire d'une salle |

## Dossier 2 : Manipulation des données

La société dispose déjà d'une base de données qui gère le règlement des primes aux artistes. La
base de données se présente comme suit :

```
ARTISTE (NumArtiste, NomArtiste)
PARTICIPER (#NumArtiste, #NumReprésentation, Nb_heure)
REPRESENTATION (NumReprésentation, Date_Representation, #ville)
VILLE (Ville, Taux)
```

*NB : le taux de rémunération des artistes dépend de la ville de représentation.
Rémunération pour chaque représentation = Taux × Nb_heure.*

Rédiger en SQL les requêtes suivantes :

1. Créer la table `PARTICIPER` sachant que le nombre d'heures est toujours supérieur à 1.
2. Afficher, pour la représentation numéro 15, le nom et la rémunération de chaque artiste.
3. Afficher les noms des artistes dont la rémunération totale au cours des représentations qui
   ont eu lieu dans la ville de Parakou pendant le dernier trimestre de l'année 2020 est
   supérieure à 500 000, par ordre alphabétique.
4. Créer et insérer dans la table `REMUNERATION (Num_artiste, Annee, Montant)` les rémunérations
   de chaque artiste par année pour les années 2018, 2019 et 2020.
5. Afficher les noms des artistes qui ont participé à toutes les représentations.

## Dossier 3 : C++ / Java

Déclarer en orienté objet la classe `Propriétaire`.

## Dossier 4 : Réseaux

À partir du schéma du réseau de la société « Loisirs & compagnie » ci-dessous, on vous demande :

```
192.168.10.128/27                    192.168.10.32/27
   (Marketing) ---A1--[RA]--A2----------(RH)----------B1--[RB]--B2
                                                                   |
                                                                   |
                                                          192.168.10.64/27
                                                             (Comptabilité)
                                                                   |
   192.168.10.192/27                                              |
   (Technique) ----C1--[RC]--C2--------------------------------------

Équipement RA : Interface A1 = 192.168.10.129/27  |  Interface A2 = 192.168.10.33/27
Équipement RB : Interface B1 = 192.168.10.62/27   |  Interface B2 = 192.168.10.65/27
Équipement RC : Interface C1 = 192.168.10.193/27  |  Interface C2 = 192.168.10.94/27
```

*(Réseau « RA » relié à « Marketing » via A1 et au réseau « RH » via A2 ; « RB » relié au réseau
« RH » via B1 et au réseau « Comptabilité » via B2 ; « RC » relié à « Technique » via C1 et au
même réseau « Comptabilité » via C2.)*

1. À quelle classe appartiennent les adresses IP utilisées ?
2. Quel est le masque de sous-réseau associé ?
3. Combien de sous-réseaux distincts peut-on créer ?
4. Donner, pour chacun des sous-réseaux « Marketing », « RH », « Comptabilité » et « Technique »,
   le nombre d'adresses d'hôtes restant pour les machines dans le sous-réseau.
