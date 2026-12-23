// One temporary appearance per active creature slot; locomotion and contact
// remain owned by Animation Core and Visible Model Collision respectively.
import { applySpriteVisual,fxAuthorPixelsV1 } from "./dom-skill-fx.js";
import {playCreatureIdleStripV1} from "../../assets/creature-idle-preview-v1.js";
import {composeCreatureMovementPoseV1} from "./dom-keyframes.js";
import {matchRestPoseToIdleV1,measureCreatureBodyV1} from "../../assets/creature-rest-pose-v1.js?v=rest-size-20261223";

// Beyond this delay the model is shown at its native size rather than stay hidden.
const REST_MEASURE_TIMEOUT_MS = 4000;

export function createDomCreatureMovementVisualV1({ motion, image, collisionModel, onAppearanceChange = () => {} }) {
  if (!motion || !image || !collisionModel) throw new TypeError("motion/image/collisionModel required");
  let active = null;
  let sourceUrl = null;
  const preparedByUrl = new Map();
  // The existing appearance owner decodes GIFs only when an authored speed
  // differs from native. Browsers cannot speed up an <img> GIF with CSS.
  // Reuse the native frame-player from dom-skill-fx, not a second idle engine.
  const decodedGifByUrl = new Map();
  function gifFrames(visual) {
    const mime=visual?.animatedImageMime==="image/webp" ? "image/webp" : visual?.animatedGif ? "image/gif" : null;
    if(!mime || Number(visual.frameSpeedMultiplier??1)===1)
      return Promise.resolve(null);
    const url=String(visual.url),key=mime+":"+url;
    if(decodedGifByUrl.has(key)) return decodedGifByUrl.get(key);
    const promise=(async()=>{
      const win=image.ownerDocument.defaultView;
      if(!win?.ImageDecoder || !win?.fetch ||
        !(await win.ImageDecoder.isTypeSupported?.(mime))) return null;
      let decoder=null;
      try {
        const response=await win.fetch(url);
        if(!response.ok) return null;
        decoder=new win.ImageDecoder({data:await response.arrayBuffer(),type:mime});
        await decoder.tracks.ready;
        const count=decoder.tracks.selectedTrack?.frameCount ?? 0;
        if(!Number.isInteger(count) || count<2 || count>72) return null;
        sprite.className += " skill-fx--sprite";
        sprite.dataset.assetId=visual.assetId??"";
        if(visual.recolor) sprite.style.filter=`hue-rotate(${visual.recolor.hueRotateDeg}deg) saturate(${visual.recolor.saturationPct}%)`;
        const canvas=image.ownerDocument.createElement("canvas");
        const ctx=canvas.getContext("2d");
        if(!ctx) return null;
        const frames=[],durations=[];
        for(let i=0;i<count;i++){
          const decoded=await decoder.decode({frameIndex:i,completeFramesOnly:true});
          const frame=decoded.image;
          try {
            canvas.width=frame.displayWidth;
            canvas.height=frame.displayHeight;
            ctx.clearRect(0,0,canvas.width,canvas.height);
            ctx.drawImage(frame,0,0);
            frames.push(canvas.toDataURL("image/png"));
            durations.push(Number.isFinite(frame.duration)&&frame.duration>0
              ? frame.duration/1000 : 83); // WebCodecs uses microseconds.
          } finally { frame.close(); }
        }
        return Object.freeze({frames:Object.freeze(frames),
          frameDurationsMs:Object.freeze(durations)});
      } catch { return null; } // Keep original native animated image if WebCodecs is unavailable.
      finally { decoder?.close?.(); }
    })();
    decodedGifByUrl.set(key,promise);
    return promise;
  }
  let disposed = false;
  const originalOpacity = image.style.opacity;
  const originalVisibility = image.style.visibility;
  const originalTransform = image.style.transform;
  const originalTransition = image.style.transition;

  function cancel() {
    if (!active) return;
    const record = active;
    active = null;
    record.resolveReady?.(false);
    record.spin?.cancel?.();
    record.frame?.frameAnimation?.cancel?.();
    record.node?.remove?.();
    image.style.opacity = originalOpacity;
    image.style.visibility = originalVisibility;
    image.style.transition = originalTransition;
    applyRestPose();
    if(record.shadowPublished)onAppearanceChange(null);
    if (record.swapped && sourceUrl && image.src !== sourceUrl) {
      collisionModel.clear();
      image.src = sourceUrl;
      const restore = () => { if (!active) collisionModel.refreshFromImage(); };
      image.addEventListener("load", restore, { once: true });
      if (image.complete && image.naturalWidth > 0) restore();
    }
  }

  // The fixed model shown between appearances (hit, cast pose, attack
  // without an authored strip) keeps the VISIBLE size of the animated idle, so
  // the body never jumps. It follows the idle size and offsets of the editor.
  // Without an animated idle the historic native size is kept.
  let restPose = null;
  let restToken = 0;
  const originalClipPath = image.style.clipPath ?? "";
  function applyRestPose() {
    if (restPose) {
      const arena=motion.closest?.("[data-combat-arena]") ?? null;
      const pose=composeCreatureMovementPoseV1({arena,visual:restPose,authorPixels:fxAuthorPixelsV1});
      const shift=restPose.shiftXPct||restPose.shiftYPct
        ? "translate("+restPose.shiftXPct.toFixed(2)+"%, "+restPose.shiftYPct.toFixed(2)+"%) " : "";
      image.style.transform = shift+pose;
      collisionModel.setPresentationScale(restPose.displayScale);
    } else {
      image.style.transform = originalTransform;
      collisionModel.setPresentationScale(1);
    }
  }
  function setRestPose(visual) {
    const token = ++restToken;
    image.style.clipPath = originalClipPath;
    const authored = visual ? Object.freeze({
      displayScale:Number(visual.displayScale) > 0 ? Number(visual.displayScale) : 1,
      offsetX:Number(visual.offsetX)||0, offsetY:Number(visual.offsetY)||0}) : null;
    const documentRef = image.ownerDocument;
    if (!visual?.url || !sourceUrl || typeof documentRef?.createElement !== "function") {
      restPose = authored;
      if (!active) applyRestPose();
      return;
    }
    // Never paint the model at a guessed size: keep it unpainted (collision
    // mask and layout untouched) while both pictures are being measured.
    restPose = null;
    if (!active) applyRestPose();
    image.style.clipPath = "inset(50%)";
    const reveal = () => { image.style.clipPath = originalClipPath; };
    const win = documentRef.defaultView;
    const timer = win?.setTimeout?.(() => { if (token === restToken) reveal(); }, REST_MEASURE_TIMEOUT_MS);
    Promise.all([
      measureCreatureBodyV1(documentRef, visual.url, visual.frameCount),
      measureCreatureBodyV1(documentRef, sourceUrl)
    ]).then(([idleBody, modelBody]) => {
      if (disposed || token !== restToken) return;
      win?.clearTimeout?.(timer);
      restPose = matchRestPoseToIdleV1(authored, idleBody, modelBody);
      if (!active) {
        applyRestPose();
        onAppearanceChange(null);
      }
      reveal();
    });
  }
  // Ground shadow of the standing model, in the same place and size as its body.
  function restShadowPose() {
    return restPose;
  }

  function preparedKey(visual) {
    return String(visual.url) + "::frames=" + Math.max(1, Math.floor(Number(visual.frameCount) || 1));
  }

  function prepare(visual, normalUrl, ...additionalVisuals) {
    cancel();
    sourceUrl = normalUrl;
    preparedByUrl.clear();
    for (const item of [visual, ...additionalVisuals]) {
      preload(item);
    }
  }

  function preload(visual) {
    if (!visual?.url || preparedByUrl.has(preparedKey(visual))) return;
    const source = image.ownerDocument.createElement("img");
    source.crossOrigin = "anonymous";
    const ready = new Promise(resolve => {
      source.onload = () => {
        try {
          const count = Math.max(1, Math.floor(Number(visual.frameCount) || 1));
          let maskSource = visual.url;
          if (count > 1) {
            const canvas = image.ownerDocument.createElement("canvas");
            canvas.width = Math.floor(source.naturalWidth / count);
            canvas.height = source.naturalHeight;
            if (canvas.width < 1 || canvas.height < 1) throw new Error("empty sprite frame");
            const ctx = canvas.getContext("2d");
            if (!ctx) throw new Error("canvas unavailable");
            ctx.drawImage(source, 0, 0, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
            maskSource = canvas.toDataURL("image/png");
          }
          resolve({ maskSource, count, source });
        } catch {
          resolve(null); // Fail closed: never show a shape with a wrong collision mask.
        }
      };
      source.onerror = () => resolve(null);
    });
    preparedByUrl.set(preparedKey(visual), { ready });
    source.src = visual.url;
    if (source.complete && source.naturalWidth > 0) source.onload?.();
  }

  function play(visual, durationMs, direction = 1, idle = false) {
    if (disposed || !visual?.url || !sourceUrl) return null;
    if (idle && active?.idleVisual === visual) return active.handle;
    if (active) cancel();
    if (!preparedByUrl.has(preparedKey(visual))) preload(visual);
    const record = { node: null, spin: null, frame: null, swapped: false, tintMaskUrl: null };
    let resolveReady;
    const ready=new Promise(resolve=>{resolveReady=resolve;});
    record.resolveReady=resolveReady;
    record.idleVisual=idle ? visual : null;
    record.handle=Object.freeze({ready,cancel() { if (active === record) cancel(); }});
    active = record;
    const duration = Math.max(1, Number(durationMs) || 1);
    Promise.resolve(preparedByUrl.get(preparedKey(visual))?.ready).then(async frame => {
      if (disposed || active !== record) { resolveReady(false); return; }
      if (!frame) { cancel(); return; }
      const decodedGif=await gifFrames(visual);
      if (disposed || active !== record) { resolveReady(false); return; }
      const transition = Number(visual.transitionMs) || 0;
      image.style.transition = transition ? "opacity " + transition + "ms ease" : "";
      collisionModel.setPresentationScale(Number(visual.displayScale) || 1);
      // The real image used by VisibleModelCollision changes with the appearance,
      // rather than leaving the original body as an invisible hit box.
      record.swapped = true;
      collisionModel.clear();
      let accepted=false;
      const onLoad = () => {
        if (active !== record || accepted) return;
        if (!collisionModel.refreshFromImage()) { cancel(); return; }
        accepted=true;
        const mask=collisionModel.opaqueMask;
        if(mask) {
          record.shadowPublished=true;
          onAppearanceChange({mask,visual});
        }
      };
      image.addEventListener("load", onLoad, { once: true });
      image.src = frame.maskSource;
      if (image.complete && image.naturalWidth > 0) onLoad();
      if(active!==record){resolveReady(false);return;}

      // Both a single PNG and a sprite-strip use the SAME animated shell.
      // Status tint is rendered inside it so the color follows its rotation.
      const shell = image.ownerDocument.createElement("span");
      shell.dataset.creatureMovementVisual = "true";
      Object.assign(shell.style, {
        position: "absolute", inset: "0", display: "block",
        width: "100%", height: "100%", pointerEvents: "none",
        zIndex: "1", transformOrigin: "center"
      });
      const sprite = image.ownerDocument.createElement("span");
      sprite.className = "skill-fx";
      Object.assign(sprite.style, {
        position: "absolute", inset: "0", display: "block", width: "100%", height: "100%",
        backgroundSize: "100% 100%"
      });
      shell.append(sprite);
      motion.append(shell);
      record.node = shell;
      record.tintMaskUrl = frame.maskSource;
      // Collision retains the hidden image; only the appearance shell is painted.
      // Visibility prevents other opacity transitions/status effects revealing the old body.
      image.style.opacity = "0";
      image.style.visibility = "hidden";
      let playback;
      if (idle && frame.count > 1 && !decodedGif) {
        const canvas=image.ownerDocument.createElement("canvas");
        Object.assign(canvas.style,{width:"100%",height:"100%",display:"block"});
        sprite.append(canvas);
        const player=playCreatureIdleStripV1(canvas,frame.source,visual);
        playback={frameAnimation:player};
        sprite.dataset.idleStripCanvas="true";
      } else playback = applySpriteVisual(sprite, {
        ...visual,
        ...(decodedGif ? {frames:decodedGif.frames,
          frameDurationsMs:decodedGif.frameDurationsMs}:{}),
        frameCount:decodedGif?.frames.length ?? frame.count,
        playbackMode:visual.playbackMode ?? (frame.count>1 ? "loop" : "once")
      },duration);
      // A genuine GIF with its native timing is a single image, not a strip.
      // Preserve source proportions; don't animate its background coordinates.
      if((visual.animatedGif || visual.animatedImageMime==="image/webp") && !decodedGif) {
        sprite.style.backgroundSize="contain";
        sprite.style.backgroundRepeat="no-repeat";
        sprite.style.backgroundPosition="center";
        sprite.style.animationName="none";
      }
      if((visual.animatedGif || visual.animatedImageMime==="image/webp") && visual.frameSpeedMultiplier!==1 && !decodedGif)
        shell.dataset.idleSpeedFallback="native";
      record.frame = playback;
      // Keep the fighter's actual motion transform, collision owner and
      // gameplay coordinates untouched. Only the presentation shell is nudged,
      // to compensate for off-centre artwork in individual attack strips.
      // All author offsets share the same arena unit as the body and skill FX.
      const arena=motion.closest?.("[data-combat-arena]") ?? null;
      const poseScale=composeCreatureMovementPoseV1({
        arena,visual,authorPixels:fxAuthorPixelsV1
      });
      shell.style.transform = poseScale;
      resolveReady(true);
      if (visual.mode === "roll" && visual.rotationTurns > 0) {
        record.spin = shell.animate([
          { transform: poseScale + " rotate(0deg)" },
          { transform: poseScale + " rotate(" + (360 * visual.rotationTurns * direction) + "deg)" }
        ], { duration, easing: "linear", iterations: 1, fill: "forwards" });
        Promise.resolve(record.spin.finished).catch(() => {});
      }
    }).catch(() => { if (active === record) cancel(); });
    return record.handle;
  }

  return Object.freeze({
    prepare, play, cancel, setRestPose, restShadowPose,
    tintTarget() {
      return active?.node
        ? Object.freeze({ host: active.node, maskUrl: active.tintMaskUrl })
        : Object.freeze({ host: motion, maskUrl: null });
    },
    dispose() { cancel(); preparedByUrl.clear(); decodedGifByUrl.clear(); disposed = true; }
  });
}
