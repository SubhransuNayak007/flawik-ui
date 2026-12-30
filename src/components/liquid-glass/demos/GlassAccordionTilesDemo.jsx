import React from 'react';
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '../glass-accordion';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

const questions = [
  {
    value: 'hours',
    question: 'When does the fast begin and end?',
    answer: 'It begins at dawn, with the call to the fajr prayer, and ends at sunset, with the call to maghrib.',
  },
  {
    value: 'excused',
    question: 'Who may leave the fast?',
    answer: 'The sick and the traveller may leave it and make up the days later. Those who cannot fast at all feed a person in need for each day.',
  },
  {
    value: 'fitr',
    question: 'What is zakat al-fitr?',
    answer: 'A small charity given for every member of the household before the Eid prayer, so that no one goes without on the day of Eid.',
  },
  {
    value: 'zakat',
    question: 'How is zakat worked out?',
    answer: 'One fortieth of the savings above the nisab that have been held for a lunar year.',
  },
];

export function GlassAccordionTilesDemo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center px-4">
      <LiquidGlassGridBackdrop rows={11} />
      <GlassAccordion variant="tiles" defaultValue={['hours']} className="max-w-md">
        {questions.map((item) => (
          <GlassAccordionItem key={item.value} value={item.value}>
            <GlassAccordionTrigger>{item.question}</GlassAccordionTrigger>
            <GlassAccordionContent>{item.answer}</GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordion>
    </div>
  );
}
