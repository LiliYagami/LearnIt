# Épreuve Laravel — TD2 Projet CRUD (3 sujets au choix)

*Source : `Epreuve/G18/Epreuve_Laravel_TD2_Projet_CRUD.pdf`. Épreuve de type projet (pas un
QCM) : trois sujets alternatifs, un seul étant normalement traité.*

## Sujet 1 : Gestion d'une Bibliothèque Numérique

Créer une application Laravel gérant les livres d'une bibliothèque. Chaque livre a un **titre**,
un **auteur**, une **année de publication**, un **statut** (disponible/emprunté).
Fonctionnalités : ajouter, modifier, supprimer, lister l'ensemble des livres.
**Consignes** : valider toutes les saisies, afficher un message de succès après chaque action,
afficher un badge coloré selon le statut dans la liste.
**Bonus** : filtre affichant uniquement les livres disponibles ou empruntés.
**Livrables** : code source complet + captures d'écran (liste, formulaire d'ajout, formulaire de
modification).

## Sujet 2 : Plateforme GED (Gestion Électronique de Documents)

Mini-application de numérisation de documents d'entreprise.
1. **Téléversement** : formulaire avec numéro, date, objet, référence, archivage (oui/non),
   fichier (PDF/image uniquement), description longue.
2. **Listing et recherche** : liste paginée, filtres (numéro, objet, date…).
3. **Gestion des utilisateurs** (admin uniquement) : création de comptes, chaque utilisateur
   dépose/consulte des documents.
4. **Sécurité** : accès restreint par authentification (login/mot de passe).
**Consignes** : Laravel + auth intégrée, documents stockés dans `public`/`storage` accessibles
uniquement aux utilisateurs authentifiés, logique MVC respectée.
**Livrables** : code source + captures (authentification, téléversement, liste filtrable,
administration des utilisateurs).

## Sujet 3 : Plateforme de Location de Véhicules

1. **Page d'accueil** : fiches résumées des véhicules disponibles (image, nom, prix/jour, bouton
   réserver).
2. **Formulaire de location** : email, nom complet, adresse, véhicule sélectionné, date de
   début, date de fin.
3. **Tableau de suivi** des locations (admin uniquement).
4. **Informations par véhicule** : marque/modèle, image, prix/jour, disponibilité (oui/non).
