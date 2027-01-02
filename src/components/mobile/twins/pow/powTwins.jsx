import React from 'react';
import PowEffectTwin from './PowEffectTwin';
import PowTransitionTwin from './PowTransitionTwin';

const makeEffect = (effectId) => {
  const Component = (props) => <PowEffectTwin effectId={effectId} {...props} />;
  Component.displayName = `PowEffect_${effectId}`;
  return Component;
};

const makeTransition = (transitionId) => {
  const Component = (props) => <PowTransitionTwin transitionId={transitionId} {...props} />;
  Component.displayName = `PowTransition_${transitionId}`;
  return Component;
};

export const POW_TWINS = {
  // 14 Effects (Sources/Pow/Effects/)
  'pow-glow': makeEffect('glow'),
  'pow-haptic-feedback': makeEffect('haptic'),
  'pow-jump': makeEffect('jump'),
  'pow-ping': makeEffect('ping'),
  'pow-pulse': makeEffect('pulse'),
  'pow-push-down': makeEffect('push-down'),
  'pow-rise': makeEffect('rise'),
  'pow-shake': makeEffect('shake'),
  'pow-shine': makeEffect('shine'),
  'pow-smoke': makeEffect('smoke'),
  'pow-sound-effect': makeEffect('sound'),
  'pow-spin': makeEffect('spin'),
  'pow-spray': makeEffect('spray'),
  'pow-wiggle': makeEffect('wiggle'),

  // 19 MovingParts Transitions (17 files in Sources/Pow/Transitions/)
  'pow-anvil': makeTransition('anvil'),
  'pow-blinds': makeTransition('blinds'),
  'pow-blur': makeTransition('blur'),
  'pow-boing': makeTransition('boing'),
  'pow-clock': makeTransition('clock'),
  'pow-film-exposure': makeTransition('film-exposure'),
  'pow-snapshot': makeTransition('snapshot'),
  'pow-flicker': makeTransition('flicker'),
  'pow-flip': makeTransition('flip'),
  'pow-rotate-3d': makeTransition('rotate-3d'),
  'pow-glare': makeTransition('glare'),
  'pow-iris': makeTransition('iris'),
  'pow-move': makeTransition('move'),
  'pow-poof': makeTransition('poof'),
  'pow-pop': makeTransition('pop'),
  'pow-skid': makeTransition('skid'),
  'pow-swoosh': makeTransition('swoosh'),
  'pow-vanish': makeTransition('vanish'),
  'pow-wipe': makeTransition('wipe'),
};
