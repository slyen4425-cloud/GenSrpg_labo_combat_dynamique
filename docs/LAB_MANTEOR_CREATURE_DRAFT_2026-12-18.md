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

Planches PNG fournies pour mouvement et envol. **Absents** : maîtres PNG face/dos, icône. Les binaires restent dans la release, jamais dans Git.

## Fiche
Nature + Air, rareté `rare`, profil de présentation `flying`, PV 150, vitesse 30. Résistances : Nature +25, Terre +10 ; faiblesses Feu −50, Glace −25, Électricité −15. Réaction : esquive, 4 charges.

## Compétences (5, définies avec les types d'effets déjà utilisés dans le bestiaire)
| Niv. | Compétence | Rôle |
|---|---|---|
| 1 | Faux de mante | Contact : 12 dégâts physiques + saignement (3 toutes les 2 s, 8 s) |
| 5 | Affût immobile | Soi : +50 % de dégâts infligés pendant 8 s |
| 10 | Plongeon des ailes | Approche aérienne : 22 dégâts d'Air |
| 15 | Poussière d'ailes | Projectile : 6 dégâts de Nature, approche ralentie de 30 % pendant 6 s |
| 20 | Moisson des sept lames (ultime) | 1 fois par combat : 50 dégâts physiques + 20 à chaque adversaire en réserve |

Icônes et effets visuels réutilisent des IDs déjà présents dans la bibliothèque (vérifié sur la branche `global-assets`). Les valeurs d'équilibrage sont des propositions à ajuster en test.

## Reste à faire avant raccord (points d'arrêt charte)
1. Validation par l'auteur des aperçus face et dos.
2. Maîtres face/dos : les premières images de l'idle servent de candidats, mais celles des autres actions ne sont pas identiques à celles de l'idle (règle « frame 01 = maître »).
3. Icône de Manteor à créer.
4. Dépôt des médias dans les Releases du Hub (règle 0 bis de la charte), manifeste SHA-256, puis import dans `global-assets` et IDs `pack:capture:creature-manteor-*-v1` (actuellement absents du catalogue).
5. Sockets (bouche) à placer, et `frameCount` à confirmer sur le runtime.
