import React from "react";
"use client";
import InlineTestimonials from "./smooth/inline-testimonials";
import { getAvatarUrl } from "./smooth-data";
import { somePeople } from "./smooth-data/people";
const QUOTES = [
  {
    quote: "We shipped the new dashboard three weeks early, and nobody had to touch the data layer to do it.",
    rating: 5
  },
  {
    quote: "The accessibility defaults meant our audit came back clean on the first try. Rare for a motion-heavy library.",
    rating: 5
  },
  {
    quote: "I reviewed 40 screens in an afternoon. Every transition already behaved the same way.",
    rating: 4
  }
];
const CAST = somePeople(QUOTES.length, 20);
const TESTIMONIALS = CAST.map((person, index) => ({
  avatar: getAvatarUrl(person.avatar),
  id: person.id,
  name: person.name,
  quote: QUOTES[index].quote,
  rating: QUOTES[index].rating,
  role: `${person.role}, ${person.company}`
}));
const [lead, engineer, reviewer] = CAST;
const STORY = `The brief was small: make the dashboard feel fast. {{${lead.id}}} ruled out a rewrite, so the team replaced the interaction layer instead. {{${engineer.id}}} took the accessibility pass, and by the time {{${reviewer.id}}} reviewed it, only copy tweaks were left.`;
function InlineTestimonialsDemo() {
  return <div className="flex w-full items-center justify-center px-5 py-6">
      <div className="w-full max-w-xl">
        <InlineTestimonials
    className="text-lg leading-8"
    testimonials={TESTIMONIALS}
    text={STORY}
  />
      </div>
    </div>;
}
export {
  InlineTestimonialsDemo as default
};
