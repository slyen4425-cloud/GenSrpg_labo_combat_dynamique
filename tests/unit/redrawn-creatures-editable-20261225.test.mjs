import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

// Every redrawn creature animation must stay selectable in the editor (KO has its own path).
test("redrawn movement, attack and channel strips are offered by the editor",()=>{
  const catalog=JSON.parse(readFileSync(new URL("../../data/assets/catalog/global-visual-assets.v1.json",import.meta.url),"utf8"));
  const redrawn=/^capture\/creatures\/(gemmor|gorice|lumilo|scarabacier|selachombre|sylvorne|veuve-jaune)\/release-v1\//;
  const rows=catalog.assets.filter(a=>redrawn.test(a.resource.file??"")&&!a.tags.includes("ko"));
  assert.ok(rows.length>0);
  for(const row of rows)assert.ok(row.compatibility.uses.includes("editor"),row.id);
  const channel=rows.filter(a=>a.tags.includes("channel")||a.tags.includes("channel-end"));
  assert.equal(channel.length,4);
  for(const row of channel)assert.ok(row.tags.includes("attack"),row.id);
});
