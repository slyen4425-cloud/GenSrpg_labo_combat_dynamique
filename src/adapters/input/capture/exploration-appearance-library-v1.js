// Read-only view of the map appearances the author drew for one universe.
// Exploration owns them (same origin in the game); absent in the lab alone.
export async function listUniverseAppearancesV1(universeId,{storage=globalThis.localStorage}={}){
  if(!universeId)return [];
  try{
    const base=new URL('../../../../../exploration-lab/src/storage/',import.meta.url);
    const [store,projects]=await Promise.all([
      import(new URL('user-hero-store-v1.js',base).href),
      import(new URL('exploration-universe-hero-projects-v1.js',base).href)]);
    return await projects.createExplorationUniverseHeroProjectsV1({
      storage,heroStore:store.createUserHeroStoreV1()}).list(universeId);
  }catch(error){
    console.warn(error?.message??error);
    return [];
  }
}
