// VFX by vinish.dev (https://vinish.dev/free-vfx), CC BY 4.0. Original PNGs.
const base="https://github.com/slyen4425-cloud/Zombicide-40k/releases/download/vinish-fx-grid-v1/";
const files=[
 [
  "abyss_pool_loop_sheet_1024.png",
  "Abîme"
 ],
 [
  "beam_segment_loop_sheet_1024.png",
  "Segment de rayon"
 ],
 [
  "building_collapse_dust_sheet_1024.png",
  "Effondrement"
 ],
 [
  "burning_status_loop_sheet_1024.png",
  "Brûlure"
 ],
 [
  "charmed_hearts_loop_sheet_1024.png",
  "Charme"
 ],
 [
  "claw_slash_sheet_1024.png",
  "Griffure"
 ],
 [
  "coin_sparkle_loop_sheet_1024.png",
  "Pièce brillante"
 ],
 [
  "collect_burst_sheet_1024.png",
  "Collecte"
 ],
 [
  "confused_swirl_loop_sheet_1024.png",
  "Confusion"
 ],
 [
  "cursed_flames_loop_sheet_1024.png",
  "Flammes maudites"
 ],
 [
  "dark_orb_loop_sheet_1024.png",
  "Orbe sombre"
 ],
 [
  "dust_motes_sunbeam_loop_sheet_1024.png",
  "Poussière au soleil"
 ],
 [
  "energy_blade_trail_sheet_1024.png",
  "Traînée de lame"
 ],
 [
  "energy_orb_loop_sheet_1024.png",
  "Orbe d’énergie"
 ],
 [
  "fireball_projectile_loop_sheet_1024.png",
  "Boule de feu"
 ],
 [
  "fireflies_loop_sheet_1024.png",
  "Lucioles"
 ],
 [
  "frost_aura_loop_sheet_1024.png",
  "Aura de givre"
 ],
 [
  "frost_breath_loop_sheet_1024.png",
  "Souffle de glace"
 ],
 [
  "frost_ground_loop_sheet_1024.png",
  "Sol gelé"
 ],
 [
  "gas_leak_jet_loop_sheet_1024.png",
  "Fuite de gaz"
 ],
 [
  "heal_beam_loop_sheet_1024.png",
  "Rayon de soin"
 ],
 [
  "heavy_slash_sheet_1024.png",
  "Frappe lourde"
 ],
 [
  "homing_orb_loop_sheet_1024.png",
  "Orbe guidé"
 ],
 [
  "lightning_beam_loop_sheet_1024.png",
  "Rayon de foudre"
 ],
 [
  "magic_missile_loop_sheet_1024.png",
  "Missile magique"
 ],
 [
  "miasma_ground_loop_sheet_1024.png",
  "Miasmes"
 ],
 [
  "orbiting_sparkles_loop_sheet_1024.png",
  "Étincelles en orbite"
 ],
 [
  "plasma_beam_loop_sheet_1024.png",
  "Rayon plasma"
 ],
 [
  "plasma_bolt_loop_sheet_1024.png",
  "Tir plasma"
 ],
 [
  "poison_cloud_loop_sheet_1024.png",
  "Nuage de poison"
 ],
 [
  "poison_status_loop_sheet_1024.png",
  "Empoisonnement"
 ],
 [
  "pollen_drift_loop_sheet_1024.png",
  "Pollen"
 ],
 [
  "portal_open_sheet_1024.png",
  "Ouverture de portail"
 ],
 [
  "rage_aura_loop_sheet_1024.png",
  "Aura de rage"
 ],
 [
  "rarity_glow_rare_loop_sheet_1024.png",
  "Éclat rare"
 ],
 [
  "respawn_point_loop_sheet_1024.png",
  "Résurrection"
 ],
 [
  "sonic_wave_loop_sheet_1024.png",
  "Onde sonore"
 ],
 [
  "speed_lines_loop_sheet_1024.png",
  "Vitesse"
 ],
 [
  "spin_slash_sheet_1024.png",
  "Attaque tournoyante"
 ],
 [
  "star_glint_sheet_1024.png",
  "Éclat d’étoile"
 ],
 [
  "stun_stars_loop_sheet_1024.png",
  "Étourdissement"
 ],
 [
  "summon_circle_sheet_1024.png",
  "Cercle d’invocation"
 ],
 [
  "sword_slash_arc_sheet_1024.png",
  "Arc d’épée"
 ],
 [
  "teleport_in_sheet_1024.png",
  "Téléportation arrivée"
 ],
 [
  "teleport_out_dissolve_sheet_1024.png",
  "Téléportation départ"
 ],
 [
  "thrust_stab_sheet_1024.png",
  "Estoc"
 ],
 [
  "tornado_loop_sheet_1024.png",
  "Tornade"
 ],
 [
  "toxic_goo_bubbles_loop_sheet_1024.png",
  "Bulles toxiques"
 ],
 [
  "warp_in_ripple_sheet_1024.png",
  "Onde de téléportation"
 ],
 [
  "water_glints_loop_sheet_1024.png",
  "Reflets sur l’eau"
 ],
 [
  "x_cross_slash_sheet_1024.png",
  "Frappe croisée"
 ]
];
export const fxTypes=['Tous','Corps à corps','Projectiles','Rayons','Zones','États','Mobilité','Décors','Récompenses','Technique'];
const classify=n=>/plasma|gas_leak/.test(n)?9:/slash|blade|thrust/.test(n)?1:/orb_loop|missile|fireball|sonic/.test(n)?2:/(^|_)beam_|breath/.test(n)?3:/pool|ground|tornado|bubbles|cloud|circle|flames/.test(n)?4:/teleport|warp|speed|portal|respawn/.test(n)?6:/fireflies|dust|glints|pollen/.test(n)?7:/coin|star_glint|rarity|collect/.test(n)?8:5;
export const releaseFX=files.map(([file,label])=>{
  const name=file.replace('_sheet_1024.png','');
  return {id:'pack:capture:sprite-vinish-'+name,label,category:'skill',assetType:'sprite',mediaType:'image',
    tags:['fx',name],typeIndex:classify(name),compatibility:{uses:['editor','combat','capture'],editorRoles:['cast','travel','zone','impact','status','dodge']},
    resource:{file,runtimeUrl:base+file,mime:'image/png',frameCount:64,columns:8,rows:8,frameMs:1000/30,playbackMode:name.endsWith('_loop')?'loop':'once'}};
}).sort((a,b)=>a.label.localeCompare(b.label,'fr'));
