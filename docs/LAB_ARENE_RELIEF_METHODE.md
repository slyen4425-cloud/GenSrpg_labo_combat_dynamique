# Arènes de combat en relief : méthode pour ajouter les autres décors

Ce document se suffit à lui-même : une autre IA ou une autre personne peut le suivre sans connaître le travail déjà fait. Les 30 arènes de combat officielles sont faites, les 10 temples de gardien compris (l'exemple détaillé est la **Forêt**, `core:arena-forest-01`). Ce document sert pour ajouter un nouveau décor.

Dépôt : `slyen4425-cloud/GenSrpg_labo_combat_dynamique` (public).

## Consigne (à donner telle quelle)

> Ajoute le décor en relief à la nouvelle arène en suivant `docs/LAB_ARENE_RELIEF_METHODE.md`. Commence par **une seule** arène et fais-la valider par l'auteur avant de continuer. Lis d'abord `docs/LAB_CHARTE.md`. Travaille sur une branche à part, puis une PR, avec les contrôles verts. Ne dis jamais « c'est en ligne » sans l'avoir vérifié, et dis ce que tu n'as pas pu tester. Réponds en français, simplement.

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

Aucune nouvelle image n'est nécessaire. Exception : les 10 temples de gardien (v2) sont servis par le site des médias (`https://slyen4425-cloud.github.io/gensrpg-media/assets/library/core/arenas/champion/…`), pas par `global-assets` qui garde les anciens. Les autres peintures sont sur la branche `global-assets`, au format **1536 × 864** :

`https://raw.githubusercontent.com/slyen4425-cloud/GenSrpg_labo_combat_dynamique/global-assets/assets/library/core/arenas/<dossier>/<fichier>`

Exemples : `forest/arena_forest_01.png`, `cave/arena_cave_02.webp`, `champion/air/arena_champion_air_01.webp`. Le champ `file` de la liste officielle donne le chemin de chaque arène. Vérifie la taille de chaque image avant de la découper.

Règle : **pas de gros binaire dans Git**. Si une nouvelle image devenait nécessaire, demander à l'auteur avant.

## 3 bis. Si tu es chargé des visuels (GPT)

Tu fournis des **images**, pas du code. Une arène à la fois, à faire valider avant la suivante. Toujours **exactement 1536 × 864**, sans recadrer, zoomer ni déplacer quoi que ce soit : chaque pixel doit rester au même endroit que dans la peinture d'origine. Si ton outil sort une autre taille (souvent 1536 × 1024), recadre et vérifie en superposant avec l'original.

| Image | Contenu | Sert à |
|---|---|---|
| `<arène>_masque.png` | La peinture, avec **chaque objet debout** (arbre, pilier, rocher, statue) rempli d'un aplat de couleur différente et franche, bord net. Le sol, l'eau et le ciel restent peints. | On en tire les contours (`points`) et la ligne du pied (`footY`). **C'est la plus importante.** |
| `<arène>_fond.png` (facultatif) | La peinture **sans** ces objets, la place cachée repeinte dans le même style. | Fond propre derrière les découpes. Le moteur ne sait pas encore la charger : petit ajout de code à prévoir. Sans elle, il comble lui-même. |
| `<arène>_feuille_01.png` … (facultatif) | Une feuille, un flocon ou une braise seul, fond transparent, 256 × 128, dans le style de la peinture. | Particules. Même remarque : petit ajout de code à prévoir. |

**Les effets sont faits par le code, pas par les images** : eau qui coule, lac qui scintille, balancement du feuillage, feuilles au vent. Ne les dessine pas. Indique seulement où ils vont (rectangles de la chute et du lac, objets qui doivent bouger).

Ne repeins pas la peinture d'origine et n'ajoute aucun objet : le style ne doit pas changer. Remets les fichiers à l'auteur ; **ne les ajoute pas dans Git** (les médias restent dans une Release).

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
  water: { falls: [[1006,176,1110,262]], lakes: [[735,272,1190,309]] },
  flow: "water", glow: null, particles: null,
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
| `water` | `falls` (4 au plus) et `lakes` (6 au plus) : rectangles `[x0, y0, x1, y1]` des chutes et des étendues d'eau. Listes vides sans eau. |
| `flow` | `"water"` ou `"lava"` (coulée plus lente et dorée). |
| `glow` | `"lava"` (fissures qui respirent), `"crystal"` (cristaux bleus) ou `null`. Pas de `crystal` sous un ciel bleu : le ciel clignoterait. |
| `particles` | `{ kind: "snow" \| "ember" \| "sand", count }` ou `null`. |
| `leaves` | Couleurs des feuilles qui tombent, ou `[]` pour aucune (voir §6). |

**Quoi découper :** tout ce qui est **debout** sur le sol. Un arbre ou un pilier non découpé est couché sur le sol et s'étire. Les dalles, l'herbe et les motifs au sol ne se découpent pas. Suivre le contour de près : un contour lâche emporte un morceau du fond, qui se voit quand la caméra bouge.

## 5. Brancher et voir

1. Ajouter l'entrée dans `ARENA_DIORAMAS_V1`.
2. Dans `capture-editor-v2.js`, changer le jeton `?v=` des **deux imports** du relief (`dom-arena-diorama-v1.js` et `arena-dioramas-v1.js`), sinon le navigateur garde l'ancienne version. **Ne pas** ajouter de jeton aux balises `js` / `css` du HTML : des tests échouent.
3. Dans `arena-dioramas-v1.js`, l'écriture courte `scene(groundTopY, [back(…), frontLeft(…), frontRight(…)], { falls, lakes, flow, glow, particles })` règle le reste toute seule.
4. Dans le test, `arenaDioramaForAssetV1("core:arena-cave-01")` doit renvoyer `null`. Si la grotte est ajoutée, remplacer par un identifiant qui n'a pas de découpe.

Chemin dans l'éditeur : onglet **Combat** → ouvrir la carte **Équipes du test** → choisir l'**Arène du test** → cocher **Arènes en relief** → **Tester en combat**.

## 6. Pièges et défauts connus

- **Feuilles jugées trop « cartoon »** par l'auteur, et pas au niveau de la peinture. Ne pas les reproduire telles quelles : les retirer, ou les refaire fidèles au style.
- `leaves: []` : aucune feuille.
- Neige, braises et sable volant sont gérés (`particles`). Tout autre effet serait du code en plus, à proposer d’abord.
- Une caméra qui bouge plus fort montre les trous derrière les découpes. Garder les amplitudes actuelles.
- Premier plan : la découpe a un bord fondu et emporte un peu de sol ; garder `footY` vers 850 et `behind` à une cinquantaine de pixels, sinon une trace apparaît au sol quand la caméra bouge.
- Les combats d'aventure de la PWA montent ce relief une fois le Hub épinglé sur ce Combat ; vérifier la version publiée avant de le dire.
- Three.js 0.160.0 est chargé depuis jsDelivr à la demande. Sans réseau, l'arène peinte reste affichée.
- La fluidité sur vrai téléphone ou vraie carte graphique **n'a pas été mesurée**.

## 7. Vérifier

1. `npm run ci` : tout doit passer.
2. Regarder chaque arène dans un navigateur, en **1280 × 720** et en **844 × 390** (téléphone couché) :
   - caméra immobile, l'image doit ressembler à la peinture d'origine ;
   - caméra décalée à gauche puis à droite : pas de morceau étiré, coupé, doublé ou de trou visible.
3. Pour figer la caméra, remplacer `window.requestAnimationFrame` par une fonction vide avant de monter le décor, puis appeler `diorama.render(3, 0.2, 0)` (temps, décalage x, décalage y), où `diorama` est l'objet renvoyé par `mountArenaDioramaV1`.
4. Faire tester l'auteur avant de passer à l'arène suivante, en lui disant exactement quoi regarder.

## 8. Le réglage d'univers

La case **Arènes en relief** de l'éditeur est un réglage enregistré par univers (`src/contracts/arena-relief-setting-v1.js`), **désactivé par défaut**. Un combat monte le relief avec `mountUniverseArenaReliefV1` (moteur) : réglage activé **et** découpe existante pour l'arène, sinon l'arène peinte reste. La PWA publique ne l'utilise pas encore.
