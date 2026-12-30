import type { ImageKey } from './portfolio'

export * from './portfolio'

export const BRAND = {
  name: 'BLUEPRINT studio',
  address: 'Lokhra Rd, Lokhra, Guwahati, Assam 781013',
  phone: '6901598958',
  tagline: 'Residential & hospitality interiors',
}

export const NAV = [
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'The studio', to: '/studio' },
] as const

export type PackageId = 'consult' | 'room' | 'home'
export type Package = {
  id: PackageId
  number: string
  name: string
  summary: string
  image: ImageKey
  includes: string[]
}

export const PACKAGES: Package[] = [
  {
    id: 'consult', number: '01', name: 'Design consultation', image: 'stay-reception',
    summary: 'For a specific decision, such as where to put the dining table or how to light a reading corner.',
    includes: ['Review of the existing space', 'Layout and lighting advice', 'Material suggestions'],
  },
  {
    id: 'room', number: '02', name: 'Room design', image: 'suite-side',
    summary: 'Plan a room in detail and see the furniture, storage and lighting together in a 3D view.',
    includes: ['Furniture plan', 'Colour and finish palette', '3D room views', 'Storage and lighting details'],
  },
  {
    id: 'home', number: '03', name: 'Full interiors', image: 'mirza-partition',
    summary: 'Bring several rooms together, from the first view through the front door to the last guest bedroom.',
    includes: ['Room-by-room brief', 'Connected layouts', '3D interior views', 'Joinery and lighting plans'],
  },
]

export const COMPARE = {
  title: 'Compare services',
  rows: [
    { label: 'Design advice', values: [true, true, true] },
    { label: 'Furniture planning', values: ['Discussion', 'One room', 'Multiple rooms'] },
    { label: '3D views', values: [false, true, true] },
    { label: 'Storage details', values: [false, true, true] },
    { label: 'Whole property layout', values: [false, false, true] },
  ],
}

export const SERVICES_PAGE = {
  label: 'Services',
  title: 'Plan your interiors',
  intro: 'The rooms, drawings and level of detail determine the fee. Start by choosing the scope that fits your project.',
  faqTitle: 'Common questions',
  faq: [
    { q: 'What should I bring to a consultation?', a: 'A floor plan or rough dimensions, a few photos and a list of things you want to keep. Saved rooms from the portfolio can help explain your preferences.' },
    { q: 'Can we look at a single room?', a: 'Yes. A bedroom, kitchen or living area can have its own layout, finish palette and set of views.' },
    { q: 'What can I see in a 3D render?', a: 'A render shows how the proposed layout, lighting and finishes look together. Check real samples in the room before choosing colours.' },
    { q: 'How is the fee worked out?', a: 'A quote depends on the size of the space, the number of rooms and the drawings or views you need.' },
  ],
}

export const PORTFOLIO_PAGE = {
  label: 'Portfolio / 3D interiors',
  title: 'Room by room',
  intro: 'Explore the rooms in each project from different angles. Save a room you like to your ideas board and add a note about the detail that caught your eye.',
  savedOnly: 'Saved only',
  empty: 'No rooms match this selection. Try another room type or save a favourite first.',
}

export const PROCESS = [
  {
    number: '01', name: 'The brief', image: 'mirza-lounge',
    body: 'Start with a typical day in the room. Who uses it, what needs to fit and which parts of the layout get in the way?',
    youGet: ['A list of priorities', 'Scope for a quote'], weNeed: ['Room photos', 'Your budget and timing'],
  },
  {
    number: '02', name: 'Space planning', image: 'mirza-overview',
    body: 'Plot the openings and fixed services, then test furniture positions against the routes people take through the space.',
    youGet: ['Furniture layout', 'Storage locations'], weNeed: ['Dimensions or a floor plan', 'Sizes of furniture to keep'],
  },
  {
    number: '03', name: 'Colour and light', image: 'stay-two',
    body: 'Look at the light from each window. Use it to choose where to sit, what needs a lamp and how much contrast the room can carry.',
    youGet: ['Finish palette', 'Lighting concept'], weNeed: ['Favourite rooms', 'Material preferences'],
  },
  {
    number: '04', name: '3D views', image: 'living-entry',
    body: 'Walk through the layout in a sequence of renders. Check the views from the door, the sofa and the table before refining the design.',
    youGet: ['Interior renders', 'Design review'], weNeed: ['Feedback on each view'],
  },
  {
    number: '05', name: 'Final details', image: 'suite-wardrobe',
    body: 'Resolve the junctions between surfaces, the way wardrobe doors open and the position of lighting beside the furniture.',
    youGet: ['Agreed drawings', 'Finish selections'], weNeed: ['Final design decisions'],
  },
] satisfies { number: string; name: string; image: ImageKey; body: string; youGet: string[]; weNeed: string[] }[]

export const PROCESS_PAGE = {
  label: 'Process', title: 'From plan to detail',
  intro: 'Follow a full interior design project through five stages. A consultation or a single room can focus on just the decisions you need help with.',
  youGet: 'Design work', weNeed: 'What to bring',
}

export const BOOK = {
  label: 'Consultation',
  title: 'Plan a consultation',
  intro: 'Call our Guwahati studio to arrange a visit, or prepare a brief with your preferred time and saved rooms. The brief stays on this device until you share it.',
  steps: ['Service', 'Your project', 'Preferred time', 'Your details'],
  propertyTypes: ['Apartment', 'House', 'Homestay', 'New build', 'Other'],
  budgets: ['Under ₹2 lakh', '₹2–5 lakh', '₹5–10 lakh', 'Over ₹10 lakh', 'To discuss'],
  formats: [
    { id: 'home', label: 'On site' },
    { id: 'video', label: 'Video call' },
  ],
  attachBoard: 'Include my ideas board',
  successTitle: 'Your brief is ready',
  successBody: 'Download your brief and call the studio to confirm a time. Saving a brief does not reserve an appointment.',
  existingTitle: 'Your consultation brief',
  cancel: 'Delete brief',
  cancelConfirm: 'Delete this brief from this device?',
}

export const SAVED_PAGE = {
  label: 'Ideas board',
  title: 'Your saved rooms',
  intro: 'Keep track of the finishes, lighting and layouts you like. Your board and notes stay in this browser.',
  empty: 'Tap the heart on a room to save it here.',
  notePlaceholder: 'Which detail would you use at home?',
  clear: 'Clear board',
  clearConfirm: 'Remove every saved room and note from this device?',
  share: 'Plan a consultation',
}

export const NOT_FOUND = {
  title: 'Page not found',
  body: 'Browse the latest interiors or return to the studio homepage.',
}
