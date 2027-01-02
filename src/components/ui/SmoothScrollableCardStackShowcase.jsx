import React from "react";
"use client";
import {
  STACK_CAST,
  STACK_SCENES,
  sceneAlt,
  sceneSrc
} from "./smooth-examples/shared/demo-fixtures";
import ScrollableCardStack from "./smooth/scrollable-card-stack";
import { founder, getAvatarUrl } from "./smooth-data";
const cards = [
  {
    avatar: founder.avatar,
    handle: "@educalvolpz",
    href: founder.social.twitter,
    name: founder.name
  },
  ...STACK_CAST.map((person) => ({
    avatar: getAvatarUrl(person.avatar),
    handle: person.handle,
    href: "https://x.com/educalvolpz",
    name: person.name
  }))
];
const items = cards.map((card, index) => ({
  ...card,
  id: STACK_SCENES[index],
  image: sceneSrc(STACK_SCENES[index]),
  imageAlt: sceneAlt(STACK_SCENES[index])
}));
function ScrollableCardStackDemo() {
  return <div className="mx-auto w-full max-w-md">
      <ScrollableCardStack
    cardHeight={200}
    className="mx-auto"
    items={items}
    perspective={1200}
    transitionDuration={200}
  />
    </div>;
}
export {
  ScrollableCardStackDemo as default
};
