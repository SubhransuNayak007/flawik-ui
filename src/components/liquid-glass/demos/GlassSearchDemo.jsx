import React, { useState } from 'react';
import { Folder, LayoutGrid, Users, Zap } from 'lucide-react';
import { GlassSearch } from '../glass-search';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

const files = [
  'Friday khutbah notes.md',
  'Hajj checklist.pdf',
  'Nawawi forty hadith.pdf',
  'Ramadan plan.md',
  'Sirah reading list.md',
  'Zakat sheet.xlsx',
];

const layers = [
  {
    value: 'apps',
    label: 'Apps',
    icon: <LayoutGrid className="size-4" aria-hidden="true" />,
    items: [
      { value: 'calendar', label: 'Calendar', keywords: ['hijri'] },
      { value: 'maps', label: 'Maps' },
      { value: 'notes', label: 'Notes' },
      { value: 'prayer-times', label: 'Prayer times', keywords: ['salah', 'adhan'] },
      { value: 'qibla', label: 'Qibla', keywords: ['compass', 'kaaba'] },
      { value: 'quran', label: 'Quran', keywords: ['mushaf'] },
    ],
  },
  {
    value: 'files',
    label: 'Files',
    icon: <Folder className="size-4" aria-hidden="true" />,
    search: (query, signal) =>
      new Promise((resolve) => {
        const id = setTimeout(
          () =>
            resolve(
              files
                .filter((name) => name.toLowerCase().includes(query.toLowerCase()))
                .map((name) => ({ value: name, label: name, description: 'Documents' })),
            ),
          500,
        );
        signal.addEventListener('abort', () => clearTimeout(id));
      }),
  },
  {
    value: 'people',
    label: 'People',
    icon: <Users className="size-4" aria-hidden="true" />,
    items: [
      { value: 'bilal', label: 'Bilal ibn Rabah', description: 'The first muezzin' },
      { value: 'muadh', label: 'Muadh ibn Jabal', description: 'Teacher of Yemen' },
      { value: 'musab', label: 'Musab ibn Umayr', description: 'Envoy to Medina' },
      { value: 'umar', label: 'Umar ibn al-Khattab', description: 'Al-Faruq' },
    ],
  },
  {
    value: 'actions',
    label: 'Actions',
    icon: <Zap className="size-4" aria-hidden="true" />,
    items: [
      { value: 'new-note', label: 'New note', keywords: ['create', 'write'] },
      { value: 'sadaqah', label: 'Give sadaqah', keywords: ['charity', 'donate'] },
      { value: 'mute', label: 'Mute for prayer', keywords: ['silence', 'quiet'] },
      { value: 'night', label: 'Night mode', keywords: ['dark'] },
    ],
  },
];

export function GlassSearchDemo() {
  const [opened, setOpened] = useState(null);
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center px-4">
      <LiquidGlassGridBackdrop />
      <GlassSearch
        label="Search"
        placeholder={opened ? `Opened ${opened}. Search again` : 'Search'}
        layers={layers}
        limit={3}
        className="w-full max-w-md"
        onAction={(item) => setOpened(item.label)}
      />
    </div>
  );
}
