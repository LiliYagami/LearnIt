# Spécimen — Architecture, logique combinatoire & registres (G24)

*Source : `Epreuve/G24/Epreuve_G24_Systeme_Informatique_Retranscription.pdf`. QCM avec
corrigé déjà fourni dans le document source. Note : la numérotation saute de la question 21 à
la question 32 — ce passage est manquant sur le document scanné d'origine, pas une erreur de
transcription de notre part.*

## Partie 1 : Concepts et reconnaissance des composants

Q6. Fonction principale des bus de données/lignes parallèles ? A) Registres B) Accumulateurs
C) Lignes parallèles D) Mémoires

Q7. Fonction principale de l'ALU ? A) Gérer les E/S B) Exécuter les opérations
arithmétiques/logiques C) Gérer la mémoire D) Contrôler le système

Q8. Lequel de ces supports est non volatile ? A) RAM B) Registre C) Disque dur D) Cache

Q9. L'architecture de Von Neumann repose sur : A) Mémoire partagée données/instructions
B) Mémoire séparée C) Multiprocesseurs D) Plusieurs bus séparés

Q10. Cache L1 comparé à L2 : A) L1 est plus lente B) L2 est intégrée dans le processeur
C) L1 est plus proche du processeur et plus rapide D) L1 pour données statiques

Q11. Qu'est-ce que la mémoire cache ? A) Mémoire lente B) Mémoire accélérant l'accès aux
données C) Mémoire de stockage permanent D) Mémoire externe

Q12. Rôle de la MMU (Memory Management Unit) ? A) Gérer les E/S B) Contrôler les échanges
RAM/CPU C) Gérer la mémoire virtuelle D) Superviser le réseau

Q13. Qu'est-ce que l'overclocking ? A) Réduire la fréquence B) Augmenter la fréquence pour de
meilleures performances C) Remplacer le processeur D) Améliorer le cache

Q14. Le bus de données permet : A) Affichage graphique B) Communication entre composants
C) Stockage D) Refroidissement

Q15. Fonction de l'horloge système ? A) Processeur B) Bus de contrôle C) Synchroniser les
opérations des composants D) ALU

## Partie 2 : Concepts intermédiaires et logique

Q16. Avantage principal des architectures multi-cœurs ? A) Réduire les coûts B) Accroître la
vitesse par traitement parallèle

Q17. Combien de combinaisons différentes pour une porte à 2 entrées ? A) 2 B) 3 C) 4 D) 8

Q18. Résultat de A=1, B=1 pour une porte NAND ? A) 1 B) 0 C) A D) B

Q19. Quelle porte nécessite au minimum 2 bits d'entrée ? A) NOT B) AND C) XOR D) OR

Q20. Table de vérité de la porte NOR pour A=0, B=0 ? A) 0 B) 1 C) A D) B

Q21. Quelle porte logique produit une sortie haute quand toutes les entrées sont basses ?

*(Q22 à Q31 : manquantes sur le document source.)*

Q32. La mémoire cache se situe entre : A) CPU et RAM B) RAM et disque C) RAM et GPU D) ROM et CPU

Q33. Quelle est la mémoire la plus rapide ? A) DRAM B) SRAM C) ROM D) Flash

Q34. Exemple de mémoire secondaire ? A) Cache B) RAM C) SSD D) Registres

Q35. La capacité d'une mémoire est définie par : A) La taille physique B) Le nombre de bits
qu'elle peut stocker C) Sa vitesse D) Le nombre de ports

Q36. Convertir `1001` (binaire) en décimal. A) 8 B) 9 C) 10 D) 11

Q37. Ordre du cycle d'exécution d'une instruction : A) Fetch, Decode, Execute B) Decode, Fetch,
Execute C) Execute, Fetch, Decode D) Fetch, Execute, Decode

Q38. Quel registre contient le résultat des opérations ? A) Compteur programme B) Registre
instruction C) Accumulateur D) Pointeur de pile

Q39. Avantage du pipelining ? A) Réduire la taille du code B) Accélérer en parallèle
C) Simplifier le microprocesseur D) Réduire la consommation

Q40. Une interruption provoque : A) Arrêt complet du programme B) Exécution d'une routine
d'interruption C) Continuité sans changement D) Redémarrage du programme

Q41. L'architecture Harvard se distingue par : A) Même mémoire instructions/données
B) Mémoire séparée C) CPU ARM D) Architecture x86

Q42. Le bit Z du registre PSW indique : A) Résultat positif B) Résultat négatif C) Résultat nul

Q48. Combien de bits pour adresser 1024 emplacements mémoire ? A) 8 B) 9 C) 10 D) 11

Q49. Base du système hexadécimal ? A) 10 B) 12 C) 14 D) 16

Q50. `0b1101` correspond à : A) 13 en décimal B) 14 en décimal C) 11 en décimal

## Partie 3 : annexe

*Cette partie reprend l'annexe du cas « SNE » (liste des réservoirs, captages, techniciens)
déjà exploitée dans `01_Fondamentaux/UML`, `03_Donnees/BDD_SSI` et `02_Programmation/POO` — voir
ces modules plutôt qu'une redite ici.*
