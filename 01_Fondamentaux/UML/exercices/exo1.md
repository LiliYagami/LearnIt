# Exercice — Diagramme de classes et cas d'utilisation

*Sujet type (Dossier I, épreuve de Spécialité SIL, 4h — cas « SNE »).*

## Contexte

La Société Nationale des Eaux (SNE) a pour mission le captage, le traitement et la distribution
de l'eau potable. Chaque captage (pompage ou forage) est caractérisé par un code, un nom et un
débit maximal. Pour un pompage, on connaît la nature de la réserve exploitée (rivière, lac,
fleuve) ; pour un forage, la profondeur et le diamètre.

Chaque captage alimente plusieurs réservoirs, qui ont une capacité maximale et sont soit
**enterrés**, soit **aériens** (château d'eau). Un réservoir enterré est équipé d'un groupe de
surpression (code, marque, débit maximal). Un château d'eau est alimenté par plusieurs pompes.

Pour garantir la continuité du service, chaque réservoir est relié à un ou plusieurs captages de
secours ; la mise en service de cette connexion de secours est sous la responsabilité d'un
technicien (matricule, nom, prénom, téléphone), et s'accompagne d'une remarque.

On souhaite aussi suivre, pour chaque captage, le débit moyen observé mois par mois.

## Travail à faire

1. Présentez le **diagramme de classes** pour cette gestion (spécialisations, classes
   d'association, cardinalités).
2. Une fois par mois, les agents relèvent la consommation d'eau de chaque abonné. Les bordereaux
   sont saisis par des opérateurs de saisie, puis vérifiés par des agents contrôleurs qui
   valident la conformité. Le comptable édite ensuite les factures, encaissées au guichet par des
   caissiers. Présentez le **diagramme des cas d'utilisation** de ce second système.

*(Voir `exercices/corrections/exo1_correction.md` pour le corrigé, et `cours.md` pour la méthode.)*
