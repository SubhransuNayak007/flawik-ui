import { castAnimals, castPeople } from "../../smooth-data/cast";
function requireCast(members, id) {
  const member = members.find((entry) => entry.id === id);
  if (!member) {
    throw new Error(`Missing demo cast member: ${id}`);
  }
  return member;
}
const DEMO_CAST = {
  diego: requireCast(castPeople, "diego-ramos"),
  jun: requireCast(castPeople, "jun-park"),
  maple: requireCast(castAnimals, "maple-golden"),
  maya: requireCast(castPeople, "maya-solis"),
  zara: requireCast(castPeople, "zara-ndiaye")
};
export {
  DEMO_CAST
};
