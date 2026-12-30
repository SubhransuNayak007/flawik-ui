import React from 'react';
import FeatureVoting from './FeatureVoting';

const INITIAL = [
  { id: '1', title: 'Heated window perch', desc: 'Winter comfort upgrade', votes: 24, voted: false },
  { id: '2', title: 'Extra cardboard fort', desc: 'Two-story living room box', votes: 19, voted: true },
  { id: '3', title: 'Quiet treat jar lid', desc: 'Silent late-night snacks', votes: 14, voted: false },
];

export default function FeatureVotingShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <FeatureVoting initialItems={INITIAL} className="max-w-[340px]" />
    </div>
  );
}
