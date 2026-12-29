import React from 'react';
import AiCitations from './AiCitations';

const SOURCES = [
  { id: 1, title: 'Feline Nap Timing', note: 'Average indoor sleep reaches 14–16 hours daily.' },
  { id: 2, title: 'Window Light Guide', note: 'Morning sun shifts east to south before noon.' },
];

export default function AiCitationsShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <AiCitations
        answer="Cats spend most afternoons near warm glass to conserve energy during peak rest hours."
        sources={SOURCES}
      />
    </div>
  );
}
