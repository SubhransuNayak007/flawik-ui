import { somePeople } from "../../smooth-data/people";
import { sceneById } from "../../smooth-data/scenes";
const src = (id) => sceneById(id)?.src ?? "";
const sceneAlt = (id) => sceneById(id)?.alt ?? "";
const INVITES = [
  {
    badge: "Hosting",
    id: 1,
    location: "Seafront Studio",
    scene: "sunrise-yoga",
    subtitle: "Sat, June 14 \xB7 6:00 AM",
    title: "Sunrise Yoga"
  },
  {
    badge: "Going",
    id: 2,
    location: "Rue L\xE9on",
    // An 8pm supper, so warm light rather than a night mountain range.
    scene: "supper-club",
    subtitle: "Fri, June 20 \xB7 8:00 PM",
    title: "Supper Club"
  },
  {
    badge: "Going",
    id: 3,
    location: "Praia do Amado",
    scene: "dawn-patrol",
    subtitle: "Sun, June 22 \xB7 7:30 AM",
    title: "Dawn Patrol"
  },
  {
    badge: "Interested",
    id: 4,
    location: "Garden Cinema",
    // A 9pm screening under the sky.
    scene: "open-air-cinema",
    subtitle: "Thu, June 26 \xB7 9:00 PM",
    title: "Open-Air Cinema"
  }
];
const INVITE_HOSTS = somePeople(INVITES.length, 30);
const inviteImage = src;
const PHOTO_TABS = [
  { name: "Mountains", scene: "alpine-dawn" },
  { name: "Sea", scene: "tidal-cove" },
  { name: "Forest", scene: "emerald-forest" }
];
const STACK_CAST = somePeople(3, 12);
const STACK_SCENES = [
  "volcanic-coast",
  "terracotta-dunes",
  "emerald-terraces",
  "glacial-lagoon"
];
const TILT_SCENE = "alpine-dawn";
const TILT_CARD = {
  eyebrow: "Studio pass",
  meta: "Gate 04 \xB7 09:41",
  title: "Color Studies"
};
const sceneSrc = src;
const metadataScene = sceneById("turquoise-canyon");
if (!(metadataScene?.author && metadataScene.source && metadataScene.published)) {
  throw new Error("Missing provenance for the metadata landscape");
}
const METADATA_SCENE = metadataScene;
const METADATA_DETAILS = {
  by: metadataScene.author,
  created: metadataScene.published,
  source: metadataScene.source,
  updated: "Not provided"
};
const METADATA_DESCRIPTION = metadataScene.alt;
export {
  INVITES,
  INVITE_HOSTS,
  METADATA_DESCRIPTION,
  METADATA_DETAILS,
  METADATA_SCENE,
  PHOTO_TABS,
  STACK_CAST,
  STACK_SCENES,
  TILT_CARD,
  TILT_SCENE,
  inviteImage,
  sceneAlt,
  sceneSrc
};
