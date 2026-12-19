# Manteor — brouillon de créature (18/12/2026) — DRAFT, NON RACCORDÉ

Statut charte : `DRAFT`. Rien n'est catalogué ni actif dans le jeu. Les fichiers sont dans `data/capture/drafts/manteor/`, dossier que le runtime ne lit pas.

## Source média
Release `human_insect` de ce dépôt, asset `Humanoide_insect.zip` (34 506 188 octets). Il contient 8 animations WebP (face et dos) :

| Action | Images | Canevas |
|---|---|---|
| idle V2 | 36 | 512×512 |
| mouvement | 24 | 512×512 |
| envol | 24 | 512×512 |
| attaque | 24 | 768×512 |

Planches PNG fournies pour mouvement et envol. Les maîtres face/dos et l'icône ne sont pas dans ce ZIP : ils existent déjà dans la bibliothèque (PR #415, `pack:capture:creature-manteor-{opponent,player,icon}-01`, validés par l'auteur), et la fiche les utilise. Les binaires restent dans la release, jamais dans Git.

## Fiche
Nature + Air, rareté `rare`, profil de présentation `biped` (comme la méta de la PR #415), PV 150, vitesse 30. Résistances : Nature +25, Terre +10 ; faiblesses Feu −50, Glace −25, Électricité −15. Réaction : esquive, 4 charges.

## Compétences (5, définies avec les types d'effets déjà utilisés dans le bestiaire)
| Niv. | Compétence | Rôle |
|---|---|---|
| 1 | Faux de mante | Contact : 12 dégâts physiques + saignement (3 toutes les 2 s, 8 s) |
| 5 | Affût immobile | Soi : +50 % de dégâts infligés pendant 8 s |
| 10 | Piqué de la mante | Approche aérienne : 22 dégâts d'Air |
| 15 | Voile d'écailles | Projectile : 20 dégâts de Nature, projectiles de la cible ralentis de 30 % pendant 6 s |
| 20 | Moisson des sept lames (ultime) | 1 fois par combat : 70 dégâts physiques qui ignorent la Défense + 20 à chaque adversaire en réserve |

Icônes et effets visuels réutilisent des IDs déjà présents dans la bibliothèque (vérifié sur la branche `global-assets`). Les valeurs d'équilibrage sont des propositions à ajuster en test.

## Reste à faire avant raccord (points d'arrêt charte)
1. Validation par l'auteur des aperçus face et dos.
2. Écart à trancher : la première image des animations (idle, mouvement, envol) n'est pas identique aux maîtres approuvés (règle « frame 01 = maître »). L'attaque est en 768×512, les maîtres en 512×512.
3. Compétences et valeurs d'équilibrage à valider en test.
4. Dépôt des animations dans les Releases du Hub (règle 0 bis de la charte), manifeste SHA-256, puis import dans `global-assets` et IDs d'animation `pack:capture:creature-manteor-*-v1` (absents du catalogue).
5. Sockets (bouche) à placer, et `frameCount` à confirmer sur le runtime.
