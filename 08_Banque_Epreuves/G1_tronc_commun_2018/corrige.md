# Corrigé — SIL Tronc Commun 2018

## Dossier 1 : Architecture des ordinateurs

**1. Capacité mémoire adressable**

Capacité = 2^(broches d'adresse) × (broches de données / 8)
= 2^16 × (32/8) = 65 536 × 4 = 262 144 octets = 256 Ko = **0,25 Mo**.

**2. Fichier ÉTUDIANT sur disque dur**

> ⚠️ La capacité d'une piste, donnée dans l'énoncé original, est illisible sur le document
> source (`Epreuve/G1`). La méthode ci-dessous est donc présentée avec cette valeur comme
> paramètre `C` (en Ko) — remplace `C` par la valeur réelle de ton sujet pour obtenir les
> résultats numériques.

a. **Ne** (nombre d'enregistrements) = taille du fichier / taille d'un enregistrement
   = (70 × 1024) / 70 = **1 024 enregistrements**.

b. **Cd** (capacité d'un disque/plateau, 2 faces × 256 pistes) = 2 × 256 × C = **512 × C Ko**.

c. **Ct** (capacité totale, 8 plateaux) = 8 × Cd = 8 × 512 × C = 4096 × C Ko = **(4096 × C) / 1024 Mo**.

d. Une piste contient 64 secteurs ⟹ capacité d'un secteur = C / 64 Ko. Un enregistrement (70
   octets) ne pouvant être scindé entre deux secteurs, le nombre de secteurs nécessaires par
   enregistrement dépend de combien d'enregistrements tiennent par secteur — à calculer avec la
   valeur réelle de `C`. Nombre total de secteurs = Ne / (enregistrements par secteur), arrondi
   à l'entier **supérieur** (un secteur entamé est un secteur occupé).

e. **Capacité réelle occupée** = nombre de secteurs utilisés (d) × capacité d'un secteur (C/64).

f. **Taux de perte** = (capacité réelle occupée − taille théorique du fichier) / capacité réelle
   occupée, exprimé en %.

*Méthode générale à retenir : dès qu'un fichier est stocké par secteurs entiers, la capacité
réellement occupée sur le disque est presque toujours supérieure à la taille théorique du
fichier — c'est cet écart qui constitue le taux de perte (fragmentation interne).*

## Dossier 2 : Dictionnaire des formules (feuille Rémunération)

| Élément | Formule type | Explication |
|---|---|---|
| Libellé produit | `=RECHERCHEV(CodeProduit; Produit!A:D; 2; FAUX)` | Retrouve le libellé à partir du code produit |
| Type produit | `=RECHERCHEV(CodeProduit; Produit!A:D; 4; FAUX)` | Retrouve le type (Bois/Aluminium/Fer) |
| Montant ligne | `=Quantité * RECHERCHEV(CodeProduit; Produit!A:D; 3; FAUX)` | Quantité × tarif unitaire du produit |
| Total par type | `=SOMME.SI(TypeProduit_plage; "Bois"; Montant_plage)` | Cumul des montants par type de produit |
| Commission par type | `=Total_type * RECHERCHEV(Type; TauxCommission; 2; FAUX)` | Total du type × son taux de commission |
| Total production | `=SOMME(Total_Bois; Total_Fer; Total_Aluminium)` | Base de calcul de la prime d'ancienneté |
| Prime d'ancienneté (PA) | `=SI(Ancienneté<2; 0; SI(TotalProd<=100000; TotalProd*1.5%; SI(TotalProd<=200000; 100000*1.5%+(TotalProd-100000)*2%; 100000*1.5%+100000*2%+(TotalProd-200000)*3%)))` | Barème par tranches, nul si ancienneté < 2 ans |
| Net | `=Brut + Commission + PA` | Brut = total production hors commission/prime |

**Point clé** : la prime d'ancienneté est un calcul **par tranches cumulatives** (comme les
heures supplémentaires vues dans `05_Outils_Methodes/Excel`) — chaque tranche garde son propre
taux, on ne réapplique pas le taux le plus élevé à la totalité.

## Dossier 3 : Réseaux informatiques

1. Adresse réseau : `198.160.150.50 AND 255.255.255.0` = **198.160.150.0**.
2. Masque pour 32 machines max : `2ⁿ − 2 ≥ 32` ⟹ n = 6 (`2⁶−2=62≥32`, alors que `2⁵−2=30<32`).
   Masque : `11000000₂ = 192` sur le dernier octet ⟹ **255.255.255.192** (`/26`).
3. Bloc de 64 adresses (2⁶) : `.0`, `.64`, `.128`, `.192`. L'adresse `.50` tombe dans le premier
   bloc ⟹ sous-réseau **198.160.150.0/26**.
4. Numéro d'hôte : `50` en binaire = `00110010`, les 6 bits de poids faible = `110010` = **50**
   (le sous-réseau commençant à `.0`, le numéro de machine correspond directement à `.50`).
