# Corrigé — Systèmes de numération (ATO)

| # | Réponse | Justification |
|---|---|---|
| 1 | b — `11001` | 25 = 16+8+1 = 2⁴+2³+2⁰ ⟹ bits 1 aux positions 4,3,0 ⟹ `11001`. |
| 2 | a — 63 | `3F`₁₆ = 3×16 + 15 = 48+15 = 63. |
| 3 | b — 115 | 77 ÷ 8 = 9 reste 5 ; 9 ÷ 8 = 1 reste 1 ; 1 ÷ 8 = 0 reste 1 ⟹ lire les restes de bas en haut : `115`₈ (vérif. : 1×64+1×8+5 = 77). |
| 4 | a — F2 | Découper `11110010` en groupes de 4 bits : `1111`=F, `0010`=2 ⟹ `F2`₁₆. |
| 5 | a — 9 | `1001`₂ = 8+0+0+1 = 9. |
| 6 | b — `11000` | `1101`₂=13, `1011`₂=11, 13+11=24=`11000`₂ (16+8=24). |
| 7 | d — 3 | A₁₆=10 ; 10−7=3. |
| 8 | a — `10` | 9+7=16 (décimal) = `10`₁₆ (1×16+0). |
| 9 | ⚠️ voir note | 134₅ = 1×25+3×5+4 = 44 ; 242₅ = 2×25+4×5+2 = 72 ; somme = 116 → conversion en base 5 : 116 = 4×25+3×5+1 ⟹ **`431`₅**. Ce résultat ne correspond à aucune des quatre options imprimées (421/411/300/322). La méthode ci-dessus est correcte et vérifiable indépendamment (addition directe colonne par colonne en base 5 donne le même résultat) ; l'écart avec les options provient très probablement d'une dégradation de lecture des chiffres sources sur ce scan — à vérifier sur la copie papier d'origine. |
| 10 | ⚠️ voir note | 432₅ = 4×25+3×5+2 = 117 ; 231₅ = 2×25+3×5+1 = 66 ; différence = 51 → conversion en base 5 : 51 = 2×25+0×5+1 ⟹ **`201`₅**. Proche de l'option b (`210`), à une inversion de chiffres près — probable artefact de lecture du scan plutôt qu'une erreur de méthode. |
| 11 | a — `111`₅ | 44₅ = 4×5+4 = 24 ; 12₅ = 1×5+2 = 7 ; somme = 31 → 31 = 1×25+1×5+1 ⟹ `111`₅. *(Ce calcul se vérifie exactement avec l'option imprimée.)* |
| 12 | ⚠️ voir note | 312₄ = 3×16+1×4+2 = 54 ; 132₄ = 1×16+3×4+2 = 30 ; différence = 24 → 24 = 1×16+2×4+0 ⟹ **`120`₄**. Proche de l'option c (`220`) à un chiffre près — probable artefact de lecture. |
| 13 | ⚠️ voir note | 2102₄ = 2×64+1×16+0×4+2 = 146 ; 1013₄ = 1×64+0×16+1×4+3 = 71 ; différence = 75 → 75 = 1023₄ (4 chiffres), ce qui dépasse le format à 3 chiffres des options proposées. Les nombres exacts de cette question sont probablement mal retranscrits depuis le scan dégradé — se référer à la copie originale. |
| 14 | b — `12`₄ | 132₄ = 1×16+3×4+2 = 30 ; 120₄ = 1×16+2×4+0 = 24 ; différence = 6 = 1×4+2 ⟹ `12`₄. *(Calcul exactement conforme à l'option imprimée.)* |
| 15 | ⚠️ voir note | 1220₄ = 1×64+2×16+2×4+0 = 104 ; 110₄ = 1×16+1×4+0 = 20 ; différence = 84 → 84 = `1110`₄ (4 chiffres), ce qui dépasse à nouveau le format à 3 chiffres des options. Même remarque que pour la question 13. |
| 16 | ⚠️ voir note | 3102₄ = 3×64+1×16+0×4+2 = 210 ; 203₄ = 2×16+0×4+3 = 35 ; différence = 175 → 175 = `2233`₄ (4 chiffres), incompatible avec le format des options à 3 chiffres. Même remarque. |
| 17 | a — 5 000 ko | 1 Mo = 1 000 ko (convention décimale) ⟹ 5 Mo = 5 000 ko. |
| 18 | c — 3 000 Go | 1 To = 1 000 Go ⟹ 3 To = 3 000 Go. |

**Note méthodologique générale** : pour additionner/soustraire dans une base *b*, on peut soit
(1) convertir chaque nombre en base 10, effectuer l'opération, puis reconvertir le résultat en
base *b* par divisions successives par *b* (méthode utilisée ci-dessus), soit (2) opérer
directement colonne par colonne dans la base *b*, avec retenues/emprunts de valeur *b* (et non
10). Les deux méthodes donnent toujours le même résultat — utile pour vérifier son calcul.

**Sur les questions 9, 10, 12, 13, 15 et 16** : la méthode et les calculs intermédiaires
ci-dessus sont corrects et vérifiés par deux approches indépendantes (conversion décimale et
soustraction/addition posée directement en base *b*). Les écarts avec les options imprimées du
document source proviennent très vraisemblablement d'une dégradation de la numérisation sur les
chiffres subscrits de cette section précise (contrairement aux questions 1 à 8, 11, 14, 17 et
18, où le corrigé annoté à la main sur le document correspond exactement aux calculs
rigoureux). Il est recommandé de revérifier les énoncés exacts de ces questions sur la copie
papier originale si une notation précise est requise.
