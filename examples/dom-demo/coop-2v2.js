import {applyArenaGroundAnchorsV1} from '../../src/assets/arena-ground-anchors-v1.js';
import { mountCombatDemo } from "../../src/ui/demo-app.js?v=attack-pose-hold-20261102-wall-ground-stop-20261101";
import { mountCoop2v2Test } from "../../src/ui/combat-2v2-test-ui.js?v=attack-pose-hold-20261102-wall-ground-stop-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-impact-20261101-wall-bestiary-hp-20261102-channel-ground-mine-filter-20261102-ice-channel-spikes-20261102";
import { demoPresentationAssets } from "./demo-assets.js";

const root = document.querySelector("[data-combat-demo]");
const arena = root?.querySelector("[data-combat-arena]") ?? null;

function applyArenaPresentation(arenaId) {
  if (!arena) {
    return;
  }

  const presentation =
    demoPresentationAssets.presentationForArena?.(arenaId) ?? null;

  applyArenaGroundAnchorsV1(arena,presentation?.groundAnchors);

  if (!presentation?.background?.url) {
    return;
  }

  arena.dataset.arenaBackground = "image";
  arena.dataset.arenaTheme = arenaId;
  arena.style.setProperty(
    "--arena-background-image",
    `url("${presentation.background.url}")`
  );
  arena.style.setProperty(
    "--arena-background-position",
    presentation.backgroundPosition ?? "center"
  );
  arena.style.setProperty(
    "--arena-background-size",
    presentation.backgroundSize ?? "cover"
  );
}

applyArenaPresentation("city");

Promise.resolve()
  .then(async () => {
    // Lab preview of the per-universe style: coop-2v2.html?style=atb-side
    const combatStyle = new URLSearchParams(location.search).get("style") === "atb-side" ? "atb-side" : "realtime";
    if (combatStyle === "atb-side") for (const slot of root.querySelectorAll('.fighter--player[data-demo-slot],.fighter--ally[data-demo-slot]')) slot.dataset.demoView = "opponent";
    // The standalone lab preview can exercise the same authored initiative policy.
    const mode=new URLSearchParams(location.search).get("initiative");
    const initiativeConfig=combatStyle==="atb-side"&&["wait","active"].includes(mode)?{mode,stat:"fixed"}:null;
    const visuals = await mountCombatDemo({ root });
    const combat = await mountCoop2v2Test({
      root,
      visuals,
      combatStyle,
      initiativeConfig,
      presentationAssets: demoPresentationAssets
    });

    window.addEventListener(
      "pagehide",
      () => {
        combat.dispose();
        visuals.dispose();
      },
      { once: true }
    );
  })
  .catch((error) => {
    const status = document.querySelector("[data-combat-live-status]");
    if (status) {
      status.textContent = error.message;
      status.dataset.tone = "warn";
    }
    console.error(error);
  });
