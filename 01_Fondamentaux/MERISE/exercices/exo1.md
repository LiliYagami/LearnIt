# Exercice — Modèle Conceptuel des Données (MCD)

*Exercice d'application, même contexte que le cas UML de `01_Fondamentaux/UML` (SNE), mais
modélisé cette fois en formalisme Merise classique (entités / associations / cardinalités)
plutôt qu'en classes UML — pour bien distinguer les deux approches.*

## Contexte

Un CAPTAGE (identifié par un code) alimente plusieurs RESERVOIRs ; un RESERVOIR peut être
secouru par plusieurs CAPTAGEs. Un TECHNICIEN est responsable de la mise en service de chaque
connexion de secours entre un RESERVOIR et un CAPTAGE, et une remarque est associée à cette
connexion.

## Travail à faire

1. Identifiez les **entités** du domaine et leurs **identifiants**.
2. Identifiez l'**association** entre `RESERVOIR` et `CAPTAGE`, et précisez ses **cardinalités**.
3. Le `TECHNICIEN` et l'attribut `Remarque` doivent-ils être portés par l'association elle-même,
   ou par une entité séparée ? Justifiez.
