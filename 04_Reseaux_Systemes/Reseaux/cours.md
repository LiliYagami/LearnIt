# Réseaux informatiques (RIM 2144 / RSE 2135)

> RIM 2144 (tronc commun, « Réseaux informatiques et maintenance ») et RSE 2135 (spécialité,
> « Réseaux et systèmes d'exploitation / Téléinformatique ») partagent le même socle : adressage
> IPv4, subnetting, et architecture réseau (DMZ, routage).

## 1. Modèle OSI (rappel rapide)

7 couches, de la plus basse (support physique) à la plus haute (application) :
`Physique → Liaison → Réseau → Transport → Session → Présentation → Application`.
Le **routeur** opère à la couche 3 (Réseau) : il achemine les paquets entre réseaux IP distincts.

## 2. Adressage IPv4 et détermination de l'adresse réseau

Une adresse IPv4 (32 bits) se décompose en **partie réseau** (NetID) et **partie hôte** (HostID),
frontière fixée par le masque. Pour obtenir l'adresse réseau à partir d'une adresse hôte : **ET
logique (AND) bit à bit** entre l'adresse IP et le masque.

## 3. Méthode de subnetting (découpage en sous-réseaux)

Pour segmenter un réseau afin d'accueillir **N machines** par sous-réseau :

1. **Bits d'hôtes nécessaires** `n` : le plus petit entier tel que `2ⁿ − 2 ≥ N` (les deux adresses
   réservées — réseau et broadcast — ne sont pas utilisables comme adresses de machine).
   - Exemple : pour `N = 20` → `2⁵ − 2 = 30 ≥ 20` ⟹ `n = 5` bits d'hôtes.
2. **Masque de sous-réseau** : sur l'octet concerné, `8 − n` bits sont réservés à la
   sous-segmentation. Pour `n = 5` : `11100000₂ = 224₁₀` → masque `255.255.255.224` (`/27`).
3. **Taille de bloc** : `2ⁿ` (ici `32`). Les sous-réseaux progressent par pas de cette taille :
   `.0`, `.32`, `.64`, `.96`, …

### Exemple résolu
Machine du standard : `212.122.148.50/24`, besoin de sous-réseaux de 20 machines.
1. Adresse réseau principale : `212.122.148.50 AND 255.255.255.0 = 212.122.148.0`.
2. Masque pour 20 machines : `n = 5` ⟹ `255.255.255.224` (démonstration ci-dessus).
3. Sous-réseau de la machine `.50` : `50₁₀ = 00110010₂`, masque `224₁₀ = 11100000₂` →
   `00110010 AND 11100000 = 00100000₂ = 32₁₀` ⟹ sous-réseau `212.122.148.32`.
4. Numéro d'hôte : 5 bits de poids faible de `50` → `10010₂ = 18₁₀` ⟹ **poste n° 18** du
   sous-réseau `212.122.148.32`.

## 4. Architecture réseau : DMZ et table de routage

- **Routeur** : équipement d'interconnexion (couche 3 OSI), route les paquets entre réseaux
  distincts.
- **ADSL** : technologie de transmission haut débit sur ligne téléphonique cuivre.
- **DMZ (zone démilitarisée)** : sous-réseau isolé hébergeant les serveurs accessibles depuis
  l'extérieur (Web, mail), pour protéger le réseau interne.

### Exemple résolu — routeur tri-interface (cas SNE)
Réseau `192.168.20.0/24` (DMZ), réseau administratif `192.168.10.0/24`, routeur avec 3 interfaces :

| Réseau cible | Masque | Passerelle (next hop) | Interface |
|---|---|---|---|
| 192.168.20.0 (DMZ) | 255.255.255.0 (/24) | 192.168.20.254 | eth0 |
| 192.168.10.0 (Admin) | 255.255.255.0 (/24) | 192.168.10.254 | eth1 |
| 83.0.0.0 (Internet) | 255.0.0.0 (/8) | 83.156.140.21 | WAN |

## Ressources
- `Epreuve/PDFs/Rapports/Cours_Complet_SIL_Officiel.pdf` — module 3 (Réseaux).
- `Epreuve/PDFs/retranscription_epreuves_SIL_p13_20.pdf` — sujets Tronc commun et Spécialité (Dossier réseaux).
- `04_Reseaux_Systemes/Systemes/` — volet systèmes d'exploitation de RSE 2135.
