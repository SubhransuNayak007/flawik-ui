import SmoothAppleInvites from './SmoothAppleInvites';

const EVENTS = [
  {
    id: 1,
    badge: 'Hosting',
    title: 'Moon Cat Reading',
    subtitle: 'Friday, 7:00 PM',
    location: 'Flawik Archive',
    image: '/images/cats/moon-cat.jpg',
    participants: [{ avatar: '/images/cats/moon-cat.jpg' }],
  },
  {
    id: 2,
    badge: 'Open',
    title: 'Ceramic & Vase Study',
    subtitle: 'Saturday, 2:00 PM',
    location: 'Gallery Room B',
    image: '/images/arch/vase.jpg',
    participants: [{ avatar: '/images/arch/vase.jpg' }],
  },
  {
    id: 3,
    badge: 'Draft',
    title: 'Token Review',
    subtitle: 'Sunday, 11:00 AM',
    location: 'Main Shelf',
    image: '/images/cats/moon-cat.jpg',
    participants: [{ avatar: '/images/cats/moon-cat.jpg' }],
  },
];

export default function SmoothAppleInvitesShowcase() {
  return (
    <div className="relative h-80 w-full overflow-hidden">
      <SmoothAppleInvites cardWidth={190} events={EVENTS} />
    </div>
  );
}
