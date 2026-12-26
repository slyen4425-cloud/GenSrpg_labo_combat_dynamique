// Découpe en profondeur d'un décor de combat peint, en pixels de l'image d'origine.
// La peinture reste la seule source : aucune nouvelle image, seulement des contours.
export const ARENA_DIORAMAS_V1 = Object.freeze({
  "core:arena-forest-01": Object.freeze({
    width: 1536, height: 864,
    horizonY: 235, focalPx: 1300, cameraHeight: 1.6,
    groundTopY: 312,   // là où le sol rencontre le lac
    pivotY: 560,       // hauteur des combattants : ce plan ne bouge pas quand la caméra bouge
    // Du plus lointain au plus proche. footY = ligne où l'élément touche le sol.
    layers: Object.freeze([
      { id: "bois-gauche", footY: 344, sway: 0, points: [[-90,-70],[450,-70],[470,40],[560,-70],[650,30],[605,80],[545,100],[535,195],[610,225],[640,262],[700,268],[752,292],[772,312],[700,320],[500,318],[330,322],[250,330],[110,336],[-90,352]] },
      { id: "bois-droit", footY: 344, sway: 0, points: [[1135,-70],[1626,-70],[1626,348],[1440,336],[1380,332],[1300,322],[1210,312],[1122,314],[1118,292],[1150,268],[1192,284],[1245,262],[1250,235],[1292,214],[1330,180],[1392,130],[1382,70],[1300,50],[1200,28],[1150,12]] },
      { id: "premier-gauche", footY: 930, sway: 5, behind: [-230, 0], points: [[-90,478],[22,488],[42,540],[82,545],[62,575],[108,580],[132,615],[200,618],[252,642],[298,720],[300,766],[345,745],[385,728],[500,722],[560,748],[600,788],[652,828],[690,960],[-90,960]] },
      { id: "premier-droit", footY: 930, sway: 4, behind: [230, 0], points: [[1626,560],[1536,576],[1452,610],[1418,652],[1400,716],[1335,728],[1282,748],[1250,790],[1172,748],[1142,800],[1102,828],[1062,815],[1030,960],[1626,960]] },
      { id: "rocher-bas", footY: 960, sway: 0, behind: [0, 80], points: [[745,960],[760,850],[800,834],[880,808],[962,826],[1012,872],[1020,960]] }
    ]),
    water: Object.freeze({ fall: [1006,176,1110,262], lake: [735,272,1190,309] }),
    leaves: ["#7fae35", "#5f8f2c", "#a9b84a", "#b98a34"]
  })
});

export function arenaDioramaForAssetV1(assetId) {
  return ARENA_DIORAMAS_V1[assetId] ?? null;
}
