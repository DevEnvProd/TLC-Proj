import { Service, Partner, MembershipTier, Experience } from './types';

export const SERVICES: Service[] = [
  {
    id: 'aviation',
    title: 'Private Aviation',
    description: 'Bespoke flight experiences tailored to your schedule. From light jets to VIP airliners.',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1200',
    path: '/services/aviation',
  },
  {
    id: 'stays',
    title: 'Luxury Stays',
    description: 'Exclusive access to the world\'s most prestigious hotels, private villas, and penthouses.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200',
    path: '/services/stays',
  },
  {
    id: 'yachts',
    title: 'Yacht Charter',
    description: 'Sail the Mediterranean or the Caribbean on a private yacht with a dedicated crew.',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&q=80&w=1200',
    path: '/services/yachts',
  },
  {
    id: 'gaming',
    title: 'VIP Gaming',
    description: 'Private gaming salons and high-roller reservations at the world\'s premier casinos.',
    image: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&q=80&w=1200',
    path: '/services/gaming',
  },
  {
    id: 'dining',
    title: 'Fine Dining',
    description: 'Michelin-star reservations and private chef experiences curated for your palate.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200',
    path: '/services/dining',
  },
  {
    id: 'spa',
    title: 'Spa & Wellness',
    description: 'Rejuvenating retreats and private wellness sessions at world-class luxury spas.',
    image: 'https://images.unsplash.com/photo-1544161515-4af6b1d46152?auto=format&fit=crop&q=80&w=1200',
    path: '/services/spa',
  },
];

export const PARTNERS: Partner[] = [
  {
    id: 'platinum',
    name: 'Platinum Casino',
    logo: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&q=80&w=200',
    benefits: ['Exclusive VIP Lounge Access', 'Private Gaming Rooms', 'Suite Upgrades', 'Personal Casino Host'],
    description: 'The ultimate destination for high-stakes gaming and unparalleled luxury.',
    path: '/partners/platinum',
  },
  {
    id: 'mbs',
    name: 'Marina Bay Sands',
    logo: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=200',
    benefits: ['Infinity Pool Access', 'VIP Check-in', 'Priority Dining Reservations'],
    description: 'An iconic landmark offering world-class entertainment and luxury.',
    path: '/partners/mbs',
  },
  {
    id: 'rwg',
    name: 'Resorts World Genting',
    logo: 'https://images.unsplash.com/photo-1623718649591-311775a30c43?auto=format&fit=crop&q=80&w=200',
    benefits: ['Private Gaming Suites', 'Luxury Transportation', 'Exclusive Event Access'],
    description: 'A premier integrated resort destination in the heart of Malaysia.',
    path: '/partners/rwg',
  },
  {
    id: 'venetian',
    name: 'The Venetian Macau',
    logo: 'https://images.unsplash.com/photo-1546412414-e1885261bb9b?auto=format&fit=crop&q=80&w=200',
    benefits: ['Gondola VIP Experience', 'Luxury Suite Upgrades', 'Exclusive Shopping Perks'],
    description: 'The world\'s largest casino resort, blending Italian charm with Asian luxury.',
    path: '/partners/venetian',
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'guest',
    name: 'Guest',
    price: 'Free',
    features: ['Browse Services', 'Standard Support', 'Newsletter Access'],
    color: 'border-gray-200',
  },
  {
    id: 'silver',
    name: 'Silver Member',
    price: '$5,000 / year',
    features: ['Access to Standard Bookings', '24/7 Concierge Support', 'Member-only Events'],
    color: 'border-gray-400',
  },
  {
    id: 'gold',
    name: 'Gold Member',
    price: '$15,000 / year',
    features: ['Priority Access', 'VIP Upgrades', 'Global Luxury Network', 'Airport Fast-track'],
    color: 'border-gold',
  },
  {
    id: 'platinum',
    name: 'Platinum Member',
    price: '$50,000 / year',
    features: ['Dedicated Personal Concierge', 'Exclusive Casino Benefits', 'Private Jet Credits', 'Unlimited VIP Access'],
    color: 'border-charcoal',
  },
];

export const CURATED_EXPERIENCES: Experience[] = [
  {
    id: '1',
    title: 'Private Island Escape',
    location: 'Maldives',
    image: 'https://images.unsplash.com/photo-1506929197327-fb8770b39bf7?auto=format&fit=crop&q=80&w=1200',
    price: 'From $25,000 / night',
  },
  {
    id: '2',
    title: 'Monaco Grand Prix VIP',
    location: 'Monaco',
    image: 'https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&q=80&w=1200',
    price: 'From $45,000 / package',
  },
  {
    id: '3',
    title: 'Macau High Roller Night',
    location: 'Macau',
    image: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&q=80&w=1200',
    price: 'From $100,000 / experience',
  },
];
