import React, { useEffect, useState } from 'react';
import { Circle, Triangle } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

const maxScore = 10;
const lapCount = 5;

const getScore = (lastScore) => {
  const teamOneScore = (lastScore?.teamOne.score ?? 0) + 1;
  const teamTwoScore = (lastScore?.teamTwo.score ?? 0) + 2;

  return {
    lap: ((lastScore?.lap ?? 1) % lapCount) + 1,
    teamOne: {
      tag: 'CAT',
      name: 'MISO',
      score: teamOneScore % maxScore,
      win: teamOneScore >= maxScore ? (lastScore?.teamOne.win ?? 0) + 1 : (lastScore?.teamOne.win ?? 0),
    },
    teamTwo: {
      tag: 'LIB',
      name: 'YUZU',
      score: teamTwoScore % maxScore,
      win: teamTwoScore >= maxScore ? (lastScore?.teamTwo.win ?? 0) + 1 : (lastScore?.teamTwo.win ?? 0),
    },
  };
};

function ScoreDigit({ score }) {
  return (
    <div className="relative flex h-16 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--sunken)]">
      <p className="text-[38px] font-semibold leading-none tabular-nums text-[var(--text-primary)]">{score}</p>
      <div className="absolute inset-x-0 top-1/2 h-px bg-[var(--border)]" />
    </div>
  );
}

/**
 * AnimataLiveScore — split-flap scoreboard widget with period indicators and hover status drawer.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataLiveScore({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [game, updateGame] = useState({
    teamOne: { score: 7, win: 1, name: 'MISO', tag: 'CAT' },
    teamTwo: { score: 5, win: 0, name: 'YUZU', tag: 'LIB' },
    lap: 1,
  });

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = setInterval(() => {
      updateGame((current) => getScore(current));
    }, 8000);
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <div
      className={cn(
        'group/score relative size-52 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-md',
        className,
      )}
    >
      <div className="flex h-28 flex-col">
        <div className="flex shrink-0 items-center justify-between text-[13px] font-semibold leading-none">
          <span>{game.teamOne.name}</span>
          <span>{game.teamTwo.name}</span>
        </div>
        <div className="flex w-full flex-1 items-center justify-center gap-2.5">
          <div className="flex gap-1">
            <ScoreDigit score={String(game.teamOne.score).padStart(2, '0').charAt(0)} />
            <ScoreDigit score={String(game.teamOne.score).padStart(2, '0').charAt(1)} />
          </div>
          <div className="flex gap-1">
            <ScoreDigit score={String(game.teamTwo.score).padStart(2, '0').charAt(0)} />
            <ScoreDigit score={String(game.teamTwo.score).padStart(2, '0').charAt(1)} />
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-14 overflow-hidden border-t border-[var(--border)] bg-[var(--sunken)] text-[12px] font-semibold leading-none text-[var(--text-primary)]">
        <div className="flex h-14 items-center justify-around px-4 transition-transform duration-300 group-hover/score:-translate-y-full motion-reduce:transition-none">
          <div className="flex items-center gap-1 tabular-nums">
            <Triangle className="size-2 fill-current" aria-hidden="true" />
            <span>
              {game.lap}
              {['st', 'nd', 'rd'][game.lap - 1] ?? 'th'}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Circle size={7} className="fill-[var(--component-accent)] text-[var(--component-accent)]" />
            <Circle size={7} className="text-[var(--text-subtle)]" />
            <Circle size={7} className="text-[var(--text-subtle)]" />
          </div>
          <div className="tabular-nums">
            {game.teamOne.win} - {game.teamTwo.win}
          </div>
        </div>
        <div className="flex h-14 items-center justify-center bg-[var(--component-accent-fill)] text-white transition-transform duration-300 group-hover/score:-translate-y-full motion-reduce:transition-none">
          Reading room match
        </div>
      </div>
    </div>
  );
}
