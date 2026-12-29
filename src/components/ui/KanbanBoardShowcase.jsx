import React from 'react';
import KanbanBoard from './KanbanBoard';

const TASKS = [
  { id: 1, title: 'Refill bowl', col: 0 },
  { id: 2, title: 'Brush Miso', col: 0 },
  { id: 3, title: 'Open blinds', col: 1 },
  { id: 4, title: 'Wash mat', col: 2 },
];

export default function KanbanBoardShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-3">
      <KanbanBoard initialTasks={TASKS} />
    </div>
  );
}
