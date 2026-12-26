# Arènes de combat en relief : méthode pour ajouter les autres décors

Ce document se suffit à lui-même : une autre IA ou une autre personne peut le suivre sans connaître le travail déjà fait. Une seule arène est faite : **Forêt** (`core:arena-forest-01`).

Dépôt : `slyen4425-cloud/GenSrpg_labo_combat_dynamique` (public).

## Consigne (à donner telle quelle)

> Ajoute le décor en relief aux autres arènes de combat en suivant `docs/LAB_ARENE_RELIEF_METHODE.md`. Commence par **une seule** arène et fais-la valider par l'auteur avant de continuer. Lis d'abord `docs/LAB_CHARTE.md`. Travaille sur une branche à part, puis une PR, avec les contrôles verts. Ne dis jamais « c'est en ligne » sans l'avoir vérifié, et dis ce que tu n'as pas pu tester. Réponds en français, simplement.

## 1. Le principe

Ce n'est **pas** une arène modélisée en 3D. C'est la **peinture d'origine**, projetée sur des plans placés en profondeur (Three.js) :

1. un **fond** vertical, loin : tout ce qui est au-dessus de la ligne `groundTopY` ;
2. un **sol** en perspective : tout ce qui est en dessous ;
3. des **découpes** debout (arbres, piliers, rochers), chacune posée à la profondeur de son pied ;
4. une **caméra** qui glisse très peu (arrivée de côté, léger balancement, souris).

Caméra immobile, l'image est la peinture d'origine. La profondeur n'apparaît que quand la caméra bouge. Les créatures restent en 2D par-dessus. **Aucune règle de combat, distance ou position n'est modifiée.**

Le style graphique de la peinture ne doit pas être dénaturé : aucune peinture n'est redessinée.

## 2. Les fichiers

| Fichier | Rôle |
|---|---|
| `src/assets/arena-dioramas-v1.js` | **Les données : une entrée par arène. C'est ici qu'on ajoute.** |
| `src/adapters/renderer/dom-arena-diorama-v1.js` | Le moteur d'affichage (normalement inchangé, voir §6) |
| `examples/dom-demo/capture-editor-v2.js` | Branchement dans l'éditeur (`mountPreviewDiorama`, imports en tête) |
| `examples/dom-demo/capture-editor-v2.html` | Case à cocher `data-test-arena-3d` |
| `src/assets/official-arena-pack-20261208.js` | Liste des 25 arènes officielles et position des créatures |
| `examples/dom-demo/demo-assets.js` | Les 5 anciennes arènes (`forest-01`, `cave-01`, `snow-01`, `city-01`, `lava-01`) |
| `tests/unit/arena-diorama-v1.test.mjs` | Les tests |

## 3. Les images

Aucune nouvelle image n'est nécessaire. Les peintures sont sur la branche `global-assets`, au format **1536 × 864** :

`https://raw.githubusercontent.com/slyen4425-cloud/GenSrpg_labo_combat_dynamique/global-assets/assets/library/core/arenas/<dossier>/<fichier>`

Exemples : `forest/arena_forest_01.png`, `cave/arena_cave_02.webp`, `champion/air/arena_champion_air_01.webp`. Le champ `file` de la liste officielle donne le chemin de chaque arène. Vérifie la taille de chaque image avant de la découper.

Règle : **pas de gros binaire dans Git**. Si une nouvelle image devenait nécessaire, demander à l'auteur avant.

## 4. Décrire une arène

Toutes les coordonnées sont en **pixels de la peinture** (x vers la droite, y vers le bas). Exemple de la Forêt, abrégé :

```js
"core:arena-forest-01": Object.freeze({
  width: 1536, height: 864,
  horizonY: 235, focalPx: 1300, cameraHeight: 1.6,
  groundTopY: 312,
  pivotY: 560,
  layers: Object.freeze([
    { id: "bois-gauche", footY: 344, sway: 0, points: [[-90,-70], /* … */ [-90,352]] },
    { id: "premier-gauche", footY: 930, sway: 5, behind: [-230, 0], points: [[-90,478], /* … */] }
  ]),
  water: Object.freeze({ fall: [1006,176,1110,262], lake: [735,272,1190,309] }),
  leaves: ["#7fae35", "#5f8f2c", "#a9b84a", "#b98a34"]
})
```

| Champ | Comment le choisir |
|---|---|
| `horizonY` | Ligne d'horizon de la peinture. Toujours **au-dessus** de `groundTopY`. |
| `focalPx`, `cameraHeight` | Garder 1300 et 1.6, sauf perspective très différente. |
| `groundTopY` | Ligne où le sol s'arrête (bord du lac, pied du mur du fond). |
| `pivotY` | Hauteur des combattants. Ce plan ne bouge pas. Se régler sur `nearY` / `farY` de l'arène (en % de la hauteur) : la Forêt utilise 560, soit 65 %. |
| `layers` | Les découpes, **de la plus lointaine à la plus proche** (`footY` croissant, toujours > `groundTopY`). |
| `points` | Contour de la découpe. Il peut dépasser de l'image (-90, 1626). |
| `footY` | Ligne où l'objet touche le sol. Elle fixe sa profondeur. |
| `sway` | Balancement en pixels : 0 pour la pierre, 3 à 5 pour le feuillage proche. |
| `behind` | Facultatif. Décalage `[dx, dy]` : on recopie la peinture voisine derrière la découpe au lieu d'un flou. |
| `water` | Rectangles `[x0, y0, x1, y1]` de la chute et du lac. Sans eau : `[0,0,0,0]` pour les deux (le champ reste obligatoire). Sert aussi à toute matière qui coule, mais le traitement est pensé pour de l'eau. |
| `leaves` | Couleurs des feuilles qui tombent (voir §6). |

**Quoi découper :** tout ce qui est **debout** sur le sol. Un arbre ou un pilier non découpé est couché sur le sol et s'étire. Les dalles, l'herbe et les motifs au sol ne se découpent pas. Suivre le contour de près : un contour lâche emporte un morceau du fond, qui se voit quand la caméra bouge.

## 5. Brancher et voir

1. Ajouter l'entrée dans `ARENA_DIORAMAS_V1`.
2. Dans `capture-editor-v2.js`, changer le jeton `?v=` des **deux imports** du relief (`dom-arena-diorama-v1.js` et `arena-dioramas-v1.js`), sinon le navigateur garde l'ancienne version. **Ne pas** ajouter de jeton aux balises `js` / `css` du HTML : des tests échouent.
3. Mettre à jour le texte de la case dans le HTML (il dit « arène Forêt »).
4. Dans le test, `arenaDioramaForAssetV1("core:arena-cave-01")` doit renvoyer `null`. Si la grotte est ajoutée, remplacer par un identifiant qui n'a pas de découpe.

Chemin dans l'éditeur : onglet **Combat** → ouvrir la carte **Équipes du test** → choisir l'**Arène du test** → cocher **Décor en relief** → **Tester en combat**.

## 6. Pièges et défauts connus

- **Feuilles jugées trop « cartoon »** par l'auteur, et pas au niveau de la peinture. Ne pas les reproduire telles quelles : les retirer, ou les refaire fidèles au style.
- **Ne pas mettre `leaves: []` sans corriger le moteur** : il créerait 26 carrés blancs. Dans `buildScene`, remplacer `length: 26` par `length: config.leaves.length ? 26 : 0`.
- Le moteur anime les feuilles seulement. Neige, braises ou sable volant n'existent pas : ce serait du code en plus, à proposer d'abord.
- Une caméra qui bouge plus fort montre les trous derrière les découpes. Garder les amplitudes actuelles.
- Le relief n'existe que dans **l'aperçu de l'éditeur**, pas dans la PWA publique.
- Three.js 0.160.0 est chargé depuis jsDelivr à la demande. Sans réseau, l'arène peinte reste affichée.
- La fluidité sur vrai téléphone ou vraie carte graphique **n'a pas été mesurée**.

## 7. Vérifier

1. `npm run ci` : tout doit passer.
2. Regarder chaque arène dans un navigateur, en **1280 × 720** et en **844 × 390** (téléphone couché) :
   - caméra immobile, l'image doit ressembler à la peinture d'origine ;
   - caméra décalée à gauche puis à droite : pas de morceau étiré, coupé, doublé ou de trou visible.
3. Pour figer la caméra, remplacer `window.requestAnimationFrame` par une fonction vide avant de monter le décor, puis appeler `diorama.render(3, 0.2, 0)` (temps, décalage x, décalage y), où `diorama` est l'objet renvoyé par `mountArenaDioramaV1`.
4. Faire tester l'auteur avant de passer à l'arène suivante, en lui disant exactement quoi regarder.

## 8. Prévu plus tard (ne pas coder sans demande)

L'auteur prévoit un **bouton activer / désactiver les arènes 3D dans les réglages de l'univers**. Aujourd'hui il n'y a que la case d'essai de l'éditeur. Rappel du projet : tout ce qui est créé doit rester éditable dans l'éditeur.
