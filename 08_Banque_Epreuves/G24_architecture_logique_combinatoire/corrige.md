# Corrigé — Spécimen G24 (corrigé fourni avec le sujet source)

| # | Réponse | Note |
|---|---|---|
| Q6 | C | Un bus de données est un ensemble de lignes parallèles transportant l'information. |
| Q7 | B | L'ALU exécute les calculs arithmétiques et logiques. |
| Q8 | C — Disque dur | RAM, registres et cache sont volatiles (contenu perdu hors tension). |
| Q9 | A | Von Neumann : une mémoire unique partagée pour instructions et données. |
| Q10 | C | L1 est la plus proche du cœur du processeur, donc la plus rapide (mais la plus petite). |
| Q11 | B | Le cache accélère l'accès aux données fréquemment utilisées. |
| Q12 | C | La MMU gère la mémoire virtuelle (traduction adresses virtuelles ↔ physiques). |
| Q13 | B | L'overclocking augmente la fréquence au-delà des specs d'origine. |
| Q14 | B | Le bus de données transporte l'information entre composants. |
| Q15 | C | L'horloge système synchronise les opérations des composants. |
| Q16 | B *(déduit)* | Le multi-cœur accroît la vitesse via le traitement parallèle de plusieurs tâches. |
| Q17 | C — 4 | `2² = 4` combinaisons pour 2 entrées binaires. |
| Q18 | B — 0 | NAND(1,1) = NOT(AND(1,1)) = NOT(1) = 0. |
| Q19 | B *(avec AND/OR/XOR)* | NOT n'a qu'une seule entrée ; AND/OR/XOR en nécessitent au moins 2. |
| Q20 | B — 1 | NOR(0,0) = NOT(OR(0,0)) = NOT(0) = 1. |
| Q21 | Porte **NOR** *(déduit)* | NOR produit 1 uniquement quand toutes les entrées sont à 0 (basses). |
| Q32 | A | Le cache se situe entre le CPU et la RAM (mémoire tampon rapide). |
| Q33 | B — SRAM | Plus rapide que DRAM, ROM ou Flash (utilisée pour le cache). |
| Q34 | C — SSD | RAM, cache et registres sont de la mémoire principale/interne ; le SSD est une mémoire secondaire. |
| Q35 | B | La capacité se mesure en quantité de bits/octets stockables. |
| Q36 | B — 9 | `1001₂` = 8+0+0+1 = 9. |
| Q37 | A | Cycle d'instruction : Fetch (recherche) → Decode (décodage) → Execute (exécution). |
| Q38 | C — Accumulateur | Registre stockant le résultat des opérations arithmétiques/logiques. |
| Q39 | B | Le pipelining accélère le traitement en exécutant plusieurs instructions en parallèle (étapes chevauchées). |
| Q40 | B | Une interruption déclenche l'exécution d'une routine dédiée, puis reprend le programme initial. |
| Q41 | B | L'architecture Harvard sépare mémoire d'instructions et mémoire de données (contrairement à Von Neumann). |
| Q42 | C — Résultat nul | Le bit Z (*Zero flag*) du registre d'état (PSW) indique un résultat nul. |
| Q48 | C — 10 bits | `2¹⁰ = 1024` ⟹ 10 bits d'adressage nécessaires. |
| Q49 | D — 16 | L'hexadécimal est en base 16. |
| Q50 | A — 13 | `0b1101` = 8+4+0+1 = 13. |

*Points clés à retenir : la distinction Von Neumann (mémoire unique) / Harvard (mémoires
séparées) ; le cycle Fetch-Decode-Execute ; les tables de vérité des portes de base (NAND, NOR)
qui sont les complémentaires inversées de AND et OR.*
