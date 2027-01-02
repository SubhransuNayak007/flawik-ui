import React from 'react';
import CultNeumorphEyebrow from './CultNeumorphEyebrow';

export default function CultNeumorphEyebrowShowcase() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6">
      <CultNeumorphEyebrow intent="default">Archive v2.4</CultNeumorphEyebrow>
      <CultNeumorphEyebrow intent="accent">Active Cat</CultNeumorphEyebrow>
      <CultNeumorphEyebrow intent="subtle">Draft</CultNeumorphEyebrow>
    </div>
  );
}
