// Décor de combat en relief (essai) : la peinture de l'arène est posée sur un sol, un fond
// et des découpes placées en profondeur. Vue de face immobile = la peinture d'origine,
// à l'identique ; la profondeur apparaît quand la caméra glisse. Présentation seule :
// aucune règle de combat, aucune position de combattant n'est modifiée.
import { arenaDioramaForAssetV1 } from "../../assets/arena-dioramas-v1.js?v=reglage-univers-20261226";
import { readArenaReliefV1 } from "../../contracts/arena-relief-setting-v1.js";

export const THREE_MODULE_URL_V1 = "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const percent = (value, fallback) => {
  const match = /^(-?\d+(?:\.\d+)?)%$/.exec(String(value ?? "").trim());
  return match ? Number(match[1]) / 100 : fallback;
};

// Partie de l'image visible avec background-size: cover, en pixels image.
export function coverWindowV1(imageWidth, imageHeight, boxWidth, boxHeight, position = "50% 50%") {
  if (!(imageWidth > 0 && imageHeight > 0 && boxWidth > 0 && boxHeight > 0)) {
    throw new RangeError("coverWindowV1 : dimensions positives requises");
  }
  const [x, y] = String(position).trim().split(/\s+/);
  const scale = Math.max(boxWidth / imageWidth, boxHeight / imageHeight);
  const offsetX = (boxWidth - imageWidth * scale) * percent(x, 0.5);
  const offsetY = (boxHeight - imageHeight * scale) * percent(y, 0.5);
  const u0 = -offsetX / scale + 0, v0 = -offsetY / scale + 0; // « + 0 » : pas de zéro négatif
  return { u0, v0, u1: u0 + boxWidth / scale, v1: v0 + boxHeight / scale };
}

// Profondeur du sol vu à la ligne v de l'image.
export function groundDepthV1(config, v) {
  if (!(v > config.horizonY)) throw new RangeError("groundDepthV1 : la ligne doit être sous l'horizon");
  return config.focalPx * config.cameraHeight / (v - config.horizonY);
}

// Point de l'espace qui se projette sur le pixel (u, v) à la profondeur donnée.
export function imagePointToWorldV1(config, u, v, depth) {
  return [
    (u - config.width / 2) * depth / config.focalPx,
    -(v - config.horizonY) * depth / config.focalPx,
    -depth
  ];
}

// Fenêtre de projection quand la caméra glisse de (dx, dy) : le plan des combattants reste fixe.
export const DIORAMA_OVERSCAN_V1 = 0.955;
export function shiftedWindowV1(config, window_, dx, dy) {
  const k = config.focalPx / groundDepthV1(config, config.pivotY);
  const cu = config.width / 2, cv = config.pivotY, z = DIORAMA_OVERSCAN_V1;
  return { u0: cu + (window_.u0 - cu) * z - k * dx, u1: cu + (window_.u1 - cu) * z - k * dx,
    v0: cv + (window_.v0 - cv) * z + k * dy, v1: cv + (window_.v1 - cv) * z + k * dy };
}

// Comble, dans la peinture du fond, la place des découpes avec les couleurs voisines :
// seules de fines bandes en apparaissent quand la caméra bouge.
function paintBehind(documentRef, image, config) {
  const { width, height } = config, small = [384, 216];
  const canvas = (w, h) => Object.assign(documentRef.createElement("canvas"), { width: w, height: h });
  const hole = canvas(width, height), mask = hole.getContext("2d");
  mask.fillStyle = "#000";
  for (const layer of config.layers) {
    mask.beginPath();
    layer.points.forEach(([u, v], i) => i ? mask.lineTo(u, v) : mask.moveTo(u, v));
    mask.closePath(); mask.fill();
  }
  const known = canvas(width, height), k = known.getContext("2d");
  k.drawImage(image, 0, 0, width, height);
  k.globalCompositeOperation = "destination-out";
  k.drawImage(hole, 0, 0);
  // Pyramide : des versions de plus en plus petites de ce qu'on connaît remplissent les trous.
  const levels = [canvas(...small)];
  levels[0].getContext("2d").drawImage(known, 0, 0, ...small);
  while (levels.at(-1).width > 3) {
    const from = levels.at(-1), next = canvas(Math.ceil(from.width / 2), Math.ceil(from.height / 2));
    next.getContext("2d").drawImage(from, 0, 0, next.width, next.height);
    levels.push(next);
  }
  const fill = canvas(...small), f = fill.getContext("2d");
  for (const level of [...levels].reverse()) {
    for (let pass = 0; pass < 3; pass += 1) f.drawImage(level, 0, 0, ...small);
  }
  const out = canvas(width, height), o = out.getContext("2d");
  o.drawImage(fill, 0, 0, width, height);
  // Là où une découpe le précise, on reprend la vraie peinture voisine plutôt qu'un flou.
  for (const layer of config.layers) {
    if (!layer.behind) continue;
    o.save(); o.beginPath();
    layer.points.forEach(([u, v], i) => i ? o.lineTo(u, v) : o.moveTo(u, v));
    o.closePath(); o.clip();
    o.drawImage(known, layer.behind[0], layer.behind[1]);
    o.restore();
  }
  o.drawImage(known, 0, 0);
  return out;
}

const VERTEX = `
uniform float t, sway, footY, horizonY, focal, halfWidth;
varying vec3 rest;
void main(){
  vec3 p = position;
  float depth = -p.z;
  rest = position;
  vec2 px = vec2(halfWidth + p.x * focal / depth, horizonY - p.y * focal / depth);
  // Le feuillage ondule d'autant plus qu'il est loin de son pied ; la peinture suit le mouvement.
  float lift = clamp((footY - px.y) / 320.0, 0.0, 1.0);
  p.x += sway * lift * sin(t * 1.3 + px.x * 0.021 + px.y * 0.013) * depth / focal;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const FRAGMENT = `
uniform sampler2D map;
uniform float t, water, horizonY, focal, halfWidth;
uniform vec2 size;
uniform vec4 fall, lake;
varying vec3 rest;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float inside(vec4 box, vec2 p, float soft){
  return smoothstep(box.x, box.x + soft, p.x) * (1.0 - smoothstep(box.z - soft, box.z, p.x))
       * smoothstep(box.y, box.y + soft, p.y) * (1.0 - smoothstep(box.w - soft, box.w, p.y)); }
void main(){
  // Calculé ici, pixel par pixel : sur un sol en perspective, l'interpolation entre sommets déformerait la peinture.
  vec2 px = vec2(halfWidth - rest.x * focal / rest.z, horizonY + rest.y * focal / rest.z);
  vec2 q = px;
  float onLake = water * inside(lake, px, 14.0), onFall = water * inside(fall, px, 14.0);
  q.x += onLake * sin(px.y * 0.55 + t * 2.1) * 2.2;
  vec4 c = texture2D(map, vec2(q.x / size.x, 1.0 - q.y / size.y));
  float white = smoothstep(0.55, 0.9, dot(c.rgb, vec3(0.333)));
  c.rgb += onFall * white * (noise(vec2(px.x * 0.32, (px.y - t * 95.0) * 0.07)) - 0.45) * 0.42;
  c.rgb += onLake * pow(noise(vec2(px.x * 0.09 + t * 0.7, px.y * 0.45 - t * 0.3)), 8.0) * 0.6;
  gl_FragColor = vec4(c.rgb, 1.0);
}`;

function buildScene(THREE, config, image, behind) {
  const scene = new THREE.Scene();
  const texture = source => {
    const t = new THREE.Texture(source);
    t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
    t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true;
    return t;
  };
  const painting = texture(image), background = texture(behind);
  const time = { value: 0 };
  const material = (map, { sway = 0, footY = 0, water = 0 } = {}) => new THREE.ShaderMaterial({
    vertexShader: VERTEX, fragmentShader: FRAGMENT, side: THREE.DoubleSide,
    uniforms: {
      map: { value: map }, t: time, sway: { value: sway }, footY: { value: footY }, water: { value: water },
      horizonY: { value: config.horizonY }, focal: { value: config.focalPx }, halfWidth: { value: config.width / 2 },
      size: { value: new THREE.Vector2(config.width, config.height) },
      fall: { value: new THREE.Vector4(...config.water.fall) }, lake: { value: new THREE.Vector4(...config.water.lake) }
    }
  });
  const mesh = (points, depthAt, mat, order) => {
    const flat = points.map(([u, v]) => new THREE.Vector2(u, v));
    const faces = THREE.ShapeUtils.triangulateShape(flat, []);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(
      points.flatMap(([u, v]) => imagePointToWorldV1(config, u, v, depthAt(v))), 3));
    geometry.setIndex(faces.flat());
    const m = new THREE.Mesh(geometry, mat);
    m.renderOrder = order; m.frustumCulled = false; scene.add(m);
  };
  const left = -200, right = config.width + 200, far = groundDepthV1(config, config.groundTopY);
  mesh([[left, -200], [right, -200], [right, config.groundTopY], [left, config.groundTopY]], () => far, material(background, { water: 1 }), 0);
  mesh([[left, config.groundTopY], [right, config.groundTopY], [right, 1100], [left, 1100]], v => groundDepthV1(config, v), material(background), 1);
  config.layers.forEach((layer, i) => {
    const depth = groundDepthV1(config, layer.footY);
    mesh(layer.points, () => depth, material(painting, { sway: layer.sway, footY: Math.min(layer.footY, config.height) }), 2 + i);
  });

  // Feuilles qui tombent, portées par le vent, à plusieurs profondeurs.
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const leafTexture = color => {
    const c = Object.assign(image.ownerDocument.createElement("canvas"), { width: 64, height: 32 });
    const g = c.getContext("2d");
    g.fillStyle = color; g.beginPath(); g.moveTo(3, 17);
    g.quadraticCurveTo(28, -3, 62, 14); g.quadraticCurveTo(34, 34, 3, 17); g.fill();
    g.strokeStyle = "rgba(30,45,10,0.55)"; g.lineWidth = 2; g.beginPath(); g.moveTo(3, 17);
    g.quadraticCurveTo(30, 13, 58, 14); g.stroke();
    return texture(c);
  };
  const leafGeometry = new THREE.PlaneGeometry(1, 0.66);
  const leafMaterials = config.leaves.map(color => new THREE.MeshBasicMaterial({
    map: leafTexture(color), transparent: true, depthWrite: false, side: THREE.DoubleSide
  }));
  const leaves = Array.from({ length: config.leaves.length ? 26 : 0 }, (_, i) => {
    const leaf = new THREE.Mesh(leafGeometry, leafMaterials[i % leafMaterials.length]);
    leaf.frustumCulled = false; leaf.renderOrder = 20; scene.add(leaf);
    return { leaf, depth: 3.5 + random() * 9, u: random() * config.width, v: random() * 760,
      size: 34 + random() * 22, speed: 0.6 + random() * 0.8, phase: random() * 6.28 };
  });
  const wrap = (value, span) => (value % span + span) % span;
  const blow = seconds => {
    const gust = seconds + 2.2 * Math.sin(seconds * 0.45);   // le vent souffle par rafales
    for (const p of leaves) {
      const u = wrap(p.u - gust * 62 * p.speed, config.width + 120) - 60 + Math.sin(seconds * 1.3 + p.phase) * 22;
      const v = wrap(p.v + seconds * 34 * p.speed + Math.sin(seconds * 0.9 + p.phase) * 30, 760) + 40;
      p.leaf.position.set(...imagePointToWorldV1(config, u, v, p.depth));
      p.leaf.scale.setScalar(p.size * p.depth / config.focalPx);
      p.leaf.rotation.set(Math.sin(seconds * 2.1 * p.speed + p.phase) * 0.7,
        Math.sin(seconds * 1.4 + p.phase) * 0.5, p.phase + seconds * 1.6 * p.speed);
    }
  };
  return {
    scene,
    update(seconds) { time.value = seconds; blow(seconds); },
    dispose() {
      scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
      for (const m of leafMaterials) m.map.dispose();
      painting.dispose(); background.dispose();
    }
  };
}

function loadImage(documentRef, url) {
  return new Promise((resolve, reject) => {
    const image = documentRef.createElement("img");
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Décor 3D : peinture de l'arène introuvable"));
    image.src = url;
  });
}

// Monte le décor derrière les combattants. En cas d'échec, l'arène peinte reste affichée.
export async function mountArenaDioramaV1({
  arena, imageUrl, config, loadThree = () => import(THREE_MODULE_URL_V1)
}) {
  if (!arena?.ownerDocument || !imageUrl || !config) throw new TypeError("mountArenaDioramaV1 : arène, image et découpe requises");
  const documentRef = arena.ownerDocument, view = documentRef.defaultView;
  const [THREE, image] = await Promise.all([loadThree(), loadImage(documentRef, imageUrl)]);
  if (!arena.isConnected) return null;
  const canvas = documentRef.createElement("canvas");
  canvas.dataset.arenaDiorama = "";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;";
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const diorama = buildScene(THREE, config, image, paintBehind(documentRef, image, config));
  const camera = new THREE.PerspectiveCamera();
  arena.prepend(canvas);

  const calm = view.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;
  const pointer = { x: 0, y: 0 };
  const onMove = event => {
    if (event.pointerType !== "mouse") return;
    const box = arena.getBoundingClientRect();
    pointer.x = (event.clientX - box.left) / box.width - 0.5;
    pointer.y = (event.clientY - box.top) / box.height - 0.5;
  };
  arena.addEventListener("pointermove", onMove);

  let disposed = false, frame = 0, start = null, last = -Infinity, width = 0, height = 0;
  let eased = { x: 0, y: 0 };
  function render(seconds, dx, dy) {
    const w = arena.clientWidth, h = arena.clientHeight;
    if (!w || !h) return;
    if (w !== width || h !== height) {
      width = w; height = h;
      renderer.setPixelRatio(Math.min(view.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
    }
    const style = view.getComputedStyle(arena);
    const window_ = coverWindowV1(config.width, config.height, w, h, style.backgroundPosition);
    const s = shiftedWindowV1(config, window_, dx, dy);
    const near = 0.2, k = near / config.focalPx, cx = config.width / 2;
    camera.position.set(dx, dy, 0);
    camera.updateMatrixWorld();
    camera.projectionMatrix.makePerspective((s.u0 - cx) * k, (s.u1 - cx) * k,
      -(s.v0 - config.horizonY) * k, -(s.v1 - config.horizonY) * k, near, 200);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    diorama.update(seconds);
    renderer.render(diorama.scene, camera);
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    view.cancelAnimationFrame(frame);
    arena.removeEventListener("pointermove", onMove);
    diorama.dispose(); renderer.dispose(); canvas.remove();
  }
  function loop(now) {
    if (disposed) return;
    if (!canvas.isConnected) { dispose(); return; }
    frame = view.requestAnimationFrame(loop);
    if (now - last < 30) return; // ~30 images par seconde : assez pour un décor, doux pour la batterie
    last = now;
    start ??= now;
    const seconds = (now - start) / 1000;
    const intro = calm ? 0 : Math.max(0, 1 - seconds / 3.2) ** 3;          // arrivée de côté
    const drift = calm ? 0 : 1;
    eased = { x: eased.x + (pointer.x - eased.x) * 0.06, y: eased.y + (pointer.y - eased.y) * 0.06 };
    render(seconds,
      drift * (0.1 * Math.sin(seconds * 0.33) + eased.x * 0.1) - intro * 0.22,
      drift * (0.035 * Math.sin(seconds * 0.47) - eased.y * 0.07) + intro * 0.12);
  }
  render(0, 0, 0);
  frame = view.requestAnimationFrame(loop);
  return Object.freeze({ canvas, render, dispose });
}

// Point d'entrée d'un combat : monte le relief seulement si l'univers l'a activé et
// si l'arène choisie a sa découpe. Sinon l'arène peinte reste telle quelle.
export function mountUniverseArenaReliefV1({ arena, background, universeId, storage, loadThree }) {
  if (!readArenaReliefV1(universeId, storage)) return Promise.resolve(null);
  const config = arenaDioramaForAssetV1(background?.assetId);
  if (!config || !background.url) return Promise.resolve(null);
  return mountArenaDioramaV1({ arena, imageUrl: background.url, config, ...(loadThree ? { loadThree } : {}) });
}
