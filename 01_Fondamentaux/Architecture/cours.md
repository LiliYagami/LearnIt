# Architecture des ordinateurs (CE 2101)

> Matière officielle de tronc commun de la filière SIL (Systèmes Informatiques et Logiciels),
> épreuve de 3h. Source : programme MESRS/DGES/DEPES, sous-commission SIL.

## 1. Composants internes vs périphériques

L'architecture d'un micro-ordinateur repose sur une séparation fonctionnelle claire entre deux
familles d'éléments matériels.

- **Composants internes (C)** : organes situés sur la carte mère, assurant le traitement de
  l'information et le stockage à très haute vitesse.
  - Exemples : microprocesseur (CPU), mémoire vive (RAM).
- **Périphériques (P)** : dispositifs raccordés à l'unité centrale, permettant les échanges de
  données avec l'extérieur (entrée, sortie, communication).
  - Exemples : moniteur (affichage), disque dur (stockage de masse), modem (transmission réseau).

## 2. Métrologie : caractéristiques et unités de mesure

Chaque élément matériel se caractérise par une grandeur physique précise, mesurée dans une unité
standardisée. C'est ce lien **élément → caractéristique → unité** qui est systématiquement
demandé à l'épreuve.

| Élément | Type | Caractéristique mesurée | Unité | Rôle |
|---|---|---|---|---|
| Microprocesseur (CPU) | Composant | Fréquence d'horloge | GHz (gigahertz) | Nombre de cycles d'instructions exécutés par seconde |
| Mémoire vive (RAM) | Composant | Capacité de stockage temporaire | Go (gigaoctets) | Taille des données et programmes actifs, chargés pour un accès rapide par le CPU |
| Disque dur (HDD/SSD) | Périphérique | Capacité de stockage permanent | Go ou To (téraoctets) | Volume de données conservées hors tension |
| Modem | Périphérique | Débit de transmission | Mbits/s (mégabits par seconde) | Vitesse de modulation/démodulation des signaux sur la ligne |
| Moniteur / écran | Périphérique | Résolution d'affichage | Pixel (px) | Nombre de points lumineux élémentaires composant l'image (ex. 1920×1080) |

## 3. Ce que l'épreuve attend

Le format type du dossier « Architecture des ordinateurs » (Dossier 1 du tronc commun) est un
tableau à remplir, à partir d'une liste de termes en vrac, avec 4 colonnes : **Élément**,
**Composant (C) / Périphérique (P)**, **Caractéristique**, **Unité de mesure**. Voir
`exercices/exo1.md` pour un sujet type et sa correction.

## Ressources
- Rapport officiel de la sous-commission SIL : `Epreuve/PDFs/Rapports/document_31.pdf`
- Synthèse complète du programme : `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` (module 1)
