// Largest adventure team of a universe, hero included
// (metadata.teamMaxMembersV1). Independent from the number of fighters on
// screen (combatActiveSlotsV1). Absent = historical rule: 6 creatures, plus
// the playable hero when the universe has one.
export const TEAM_MAX_MEMBERS_V1=7;
export function normalizeTeamMaxMembersV1(value){
  if(value===undefined||value===null)return null;
  if(!Number.isInteger(value)||value<1||value>TEAM_MAX_MEMBERS_V1)
    throw new RangeError('Taille maximale de l\'équipe : entier de 1 à '+TEAM_MAX_MEMBERS_V1);
  return value;
}
