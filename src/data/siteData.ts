import { IconName } from '@/components/Icon'

export const routes: Record<string, string> = {
  Home: '/',
  About: '/about',
  Services: '/services',
  Fleet: '/fleet',
  Clients: '/clients',
  'Track Shipment': '/track',
  Contact: '/contact',
}

export interface ServiceItem {
  icon: IconName
  n: string
  title: string
  text: string
}

export const services: ServiceItem[] = [
  {
    icon: 'truck',
    n: '01',
    title: 'Surface Transportation',
    text: 'Time-definite road distribution supported by a hub-and-spoke approach for efficient commercial movement.',
  },
  {
    icon: 'globe',
    n: '02',
    title: 'Air Freight',
    text: 'Specialised, time-sensitive air cargo coordination that complements the surface network with multimodal options.',
  },
  {
    icon: 'fleet',
    n: '03',
    title: 'Full Truck Load',
    text: 'Dedicated capacity, fewer touchpoints and direct origin-to-destination movement.',
  },
  {
    icon: 'route',
    n: '04',
    title: 'Dedicated Vehicles',
    text: 'A transport solution reserved around your lanes, schedules and service standards.',
  },
  {
    icon: 'warehouse',
    n: '05',
    title: 'Warehousing',
    text: 'Organised storage, handling and dispatch support built for inventory visibility.',
  },
  {
    icon: 'box',
    n: '06',
    title: 'Last-Mile Delivery',
    text: 'Reliable final-leg fulfilment with clear handoffs and delivery coordination.',
  },
  {
    icon: 'headset',
    n: '07',
    title: 'Logistics Coordination',
    text: 'A dedicated service representative to align vehicles, routes, documents and delivery milestones.',
  },
]

export const serviceFeatures: Record<string, string[]> = {
  'Surface Transportation': ['Hub-and-spoke distribution model', 'Track and trace visibility'],
  'Air Freight': ['Time-sensitive multimodal routing', 'Specialist documentation support'],
  'Full Truck Load': ['Exclusive vehicle capacity', 'Reduced cargo touchpoints'],
  'Dedicated Vehicles': ['Regular lane planning', 'Aligned dispatch schedules'],
  Warehousing: ['Structured storage support', 'Inventory handling coordination'],
  'Last-Mile Delivery': ['Final-leg delivery planning', 'Clear proof-of-delivery handoff'],
  'Logistics Coordination': ['Dedicated service representative', 'Milestone and document alignment'],
}

export const vehicles: [string, string, string, string][] = [
  [
    'Pickup',
    'Agile city movement',
    'Ideal for lighter, urgent loads and flexible pickup or last-mile requirements.',
    'Compact access',
  ],
  [
    '20 FT',
    'Versatile cargo carrier',
    'A practical choice for medium commercial loads with enclosed, dedicated capacity.',
    'Balanced capacity',
  ],
  [
    '22 FT',
    'Everyday business freight',
    'Flexible space for palletised goods, distribution loads and regular lanes.',
    'Business ready',
  ],
  [
    '24 FT',
    'Added load flexibility',
    'More room for growing consignments and consolidated commercial cargo.',
    'Room to grow',
  ],
  [
    '32 FT',
    'High-volume movement',
    'Our largest listed vehicle option for substantial full-load and long-haul requirements.',
    'Maximum capacity',
  ],
]

export const clientLogos: [string, string][] = [
  ['Godrej', '/assets/clients/godrej.png'],
  ['Bosch', '/assets/clients/bosch.jpg'],
  ['Lazer', '/assets/clients/lazer.jpg'],
  ['KEI Wires and Cables', '/assets/clients/kei.jpg'],
  ['Marico', '/assets/clients/marico.png'],
  ['Kansai Nerolac Paints', '/assets/clients/kansai-nerolac.png'],
  ['Bajaj Electricals', '/assets/clients/bajaj-electricals.jpg'],
  ['Wipro', '/assets/clients/wipro.png'],
  ['Usha', '/assets/clients/usha.png'],
  ['XP India', '/assets/clients/xp-india.jpg'],
]
