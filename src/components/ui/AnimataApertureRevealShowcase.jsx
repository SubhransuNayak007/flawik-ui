import React from 'react';
import AnimataApertureReveal from './AnimataApertureReveal';

export default function AnimataApertureRevealShowcase() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <AnimataApertureReveal viewportHeight={380} length={2.2}>
        <AnimataApertureReveal.Media>
          <img src="/images/cats/moon-cat.jpg" alt="Moon cat resting on the library sill" />
        </AnimataApertureReveal.Media>
        <AnimataApertureReveal.Headline>
          <AnimataApertureReveal.Lead>Quiet</AnimataApertureReveal.Lead>
          <AnimataApertureReveal.Opening />
          <AnimataApertureReveal.Trail>Hours</AnimataApertureReveal.Trail>
        </AnimataApertureReveal.Headline>
        <AnimataApertureReveal.Caption>
          <AnimataApertureReveal.Text>
            Miso rests on the sunlit library sill each morning before the reading room opens.
          </AnimataApertureReveal.Text>
          <AnimataApertureReveal.Action>
            <button type="button">Read Notes</button>
          </AnimataApertureReveal.Action>
        </AnimataApertureReveal.Caption>
        <AnimataApertureReveal.Hint>Scroll</AnimataApertureReveal.Hint>
      </AnimataApertureReveal>
    </div>
  );
}
