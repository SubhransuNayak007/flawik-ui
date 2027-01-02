import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./ShadcnAccordion";

export default function ShadcnAccordionShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-md rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] px-5 py-1">
        <Accordion type="single" collapsible defaultValue="cats-1">
          <AccordionItem value="cats-1">
            <AccordionTrigger>Why do cats knead soft blankets?</AccordionTrigger>
            <AccordionContent>
              Kneading starts in kittenhood to stimulate milk flow and stays as a
              comfort habit when a cat feels safe and ready to nap.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="cats-2">
            <AccordionTrigger>How are Flawik components styled?</AccordionTrigger>
            <AccordionContent>
              Every primitive uses pure monochrome tokens for chrome and a single
              blue accent for focus rings and active states.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="cats-3">
            <AccordionTrigger>Can I open more than one row?</AccordionTrigger>
            <AccordionContent>
              Pass type=&quot;multiple&quot; to Accordion to let readers keep
              several sections expanded at once.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
