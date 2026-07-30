# Exercice — Subnetting et table de routage

*Sujet officiel (Dossier Réseaux, Tronc commun).*

## Énoncé

L'adresse IP du poste du standard d'une entreprise est `212.122.148.50/24`. Les sous-réseaux
devront comporter 20 machines chacun.

1. Quelle est l'adresse du réseau principal de l'entreprise ?
2. Quel masque faut-il utiliser pour des sous-réseaux de 20 machines ?
3. Quelle est l'adresse du sous-réseau contenant la machine du standard ?
4. Quel est le numéro de cette machine dans son sous-réseau ?

## Corrigé

1. `212.122.148.50 AND 255.255.255.0 = 212.122.148.0`
2. `n = 5` bits d'hôtes (`2⁵ − 2 = 30 ≥ 20`) ⟹ masque `255.255.255.224` (`/27`)
3. `50₁₀ = 00110010₂` ; masque `224₁₀ = 11100000₂` ⟹ `00100000₂ = 32₁₀` → sous-réseau
   `212.122.148.32`
4. 5 bits de poids faible de `50` → `10010₂ = 18₁₀` → **poste n° 18**

*(Détail complet de la méthode dans `cours.md`, section 3.)*
