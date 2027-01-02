/* Shared local demo data for Lightswind-adapted showcases (pure SVG data URIs, zero external URLs). */
const svgCard = (label, shade = '#171717', accent = '#007aff') =>
  'data:image/svg+xml;utf8,' + encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 280'>" +
    "<rect width='400' height='280' fill='" + shade + "'/>" +
    "<circle cx='310' cy='70' r='54' fill='" + accent + "' fill-opacity='0.28'/>" +
    "<path d='M0 210 Q140 150 280 205 T400 185 V280 H0Z' fill='#ffffff' fill-opacity='0.08'/>" +
    "<text x='28' y='246' fill='#fafafa' font-family='sans-serif' font-size='22' font-weight='600'>" + label + "</text></svg>"
  );

export const LW_IMAGES = [
  svgCard('Miso', '#171717', '#007aff'),
  svgCard('Biscuit', '#262626', '#4da3ff'),
  svgCard('Pepper', '#0a0a0a', '#007aff'),
  svgCard('Nori', '#1f1f1f', '#4da3ff'),
  svgCard('Clover', '#2a2a2a', '#007aff'),
];

export const LW_ITEMS = [
  { id: 1, title: 'Miso', subtitle: 'East sill', description: 'Prefers folded cotton throws in morning light.', content: 'East windowsill, 08:15 to 12:00.', image: LW_IMAGES[0], imageUrl: LW_IMAGES[0], img: LW_IMAGES[0], src: LW_IMAGES[0], brand: 'Flawik', tag: 'Index', tags: ['UI', 'Motion'], href: '#lw', link: '#lw', year: '2026', category: 'Library', name: 'Miso', role: 'Window Watcher', bio: 'Tracks sunbeams across the studio floor.', color: '#007aff', bg: '#171717', icon: null },
  { id: 2, title: 'Biscuit', subtitle: 'Archive shelf', description: 'Sleeps inside the spare specimen crate.', content: 'Top shelf near the design manuals.', image: LW_IMAGES[1], imageUrl: LW_IMAGES[1], img: LW_IMAGES[1], src: LW_IMAGES[1], brand: 'Flawik', tag: 'Tokens', tags: ['Grey', 'Blue'], href: '#lw', link: '#lw', year: '2026', category: 'Tokens', name: 'Biscuit', role: 'Shelf Archivist', bio: 'Inspects every newly opened cardboard box.', color: '#4da3ff', bg: '#262626', icon: null },
  { id: 3, title: 'Pepper', subtitle: 'Reading nook', description: 'Listens to rain against the glass pane.', content: 'East bench beside the floor lamp.', image: LW_IMAGES[2], imageUrl: LW_IMAGES[2], img: LW_IMAGES[2], src: LW_IMAGES[2], brand: 'Flawik', tag: 'Glass', tags: ['Lens', 'Blur'], href: '#lw', link: '#lw', year: '2026', category: 'Glass', name: 'Pepper', role: 'Rain Observer', bio: 'Audits every drop falling past the terrace.', color: '#007aff', bg: '#0a0a0a', icon: null },
  { id: 4, title: 'Nori', subtitle: 'Studio desk', description: 'Guards the mechanical keyboard after dusk.', content: 'Corner pad left of the monitor.', image: LW_IMAGES[3], imageUrl: LW_IMAGES[3], img: LW_IMAGES[3], src: LW_IMAGES[3], brand: 'Flawik', tag: 'Icons', tags: ['SVG', 'Grid'], href: '#lw', link: '#lw', year: '2026', category: 'Icons', name: 'Nori', role: 'Keyboard Lead', bio: 'Tests shortcut resilience daily.', color: '#4da3ff', bg: '#1f1f1f', icon: null },
];

export const LW_NODES = [
  { id: 'n1', label: 'Core', x: 80, y: 70 },
  { id: 'n2', label: 'Tokens', x: 220, y: 40 },
  { id: 'n3', label: 'Icons', x: 220, y: 120 },
  { id: 'n4', label: 'Registry', x: 350, y: 80 },
];

export const LW_CONNECTIONS = [
  { from: 'n1', to: 'n2' },
  { from: 'n1', to: 'n3' },
  { from: 'n2', to: 'n4' },
  { from: 'n3', to: 'n4' },
];
