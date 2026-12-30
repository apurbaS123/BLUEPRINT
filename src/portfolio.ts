export const VIEWS = {
  'mirza-lounge': 'Olive wall panels behind a taupe sofa beside a deep arched window seat',
  'mirza-media': 'Floating console and a ribbed timber panel framing the television',
  'mirza-partition': 'Open timber shelves dividing the lounge from the dining table',
  'mirza-bar': 'Breakfast counter and two black stools seen from the lounge',
  'mirza-kitchen': 'L-shaped kitchen with pale lower cabinets and a warmly lit ribbed counter',
  'mirza-overview': 'High view of the breakfast counter opening onto the dining area',
  'mirza-table': 'Six dining chairs and a light table beneath a cage pendant',
  'mirza-dining': 'Dining area beside a planter screen with a view into the lounge',
  'suite-bed': 'Platform bed under abstract art beside an illuminated oval mirror',
  'suite-side': 'Pale timber bed frame facing the arched wardrobe doors',
  'suite-wardrobe': 'Two arch inlays on a fitted wardrobe beside illuminated display shelves',
  'living-screen': 'Plants and ceramics on a tall open divider between living and dining',
  'living-wall': 'Television set against a pale panel with dark vertical timber fins',
  'living-entry': 'View from the dining table towards the entry and patterned screen',
  'living-dining': 'Curved brown dining chairs under a pair of slender wall lights',
  'stay-reception': 'Cream corner sofa and geometric wall art facing the reception counter',
  'stay-one': 'Upholstered headboard, open wardrobe and a desk opposite the bed',
  'stay-two': 'Two lounge chairs beside sheer curtains in a warm guest bedroom',
  'stay-three': 'Long timber desk beside the bed and a softly lit wardrobe',
} as const

export type ImageKey = keyof typeof VIEWS
export const ROOM_TYPES = ['Living', 'Kitchen', 'Dining', 'Bedroom', 'Reception'] as const
export const IMAGE_SIZES: Record<ImageKey, [number, number]> = {
  'mirza-lounge': [1920, 1080],
  'mirza-media': [1920, 1080],
  'mirza-partition': [1920, 1080],
  'mirza-bar': [1920, 1080],
  'mirza-kitchen': [1920, 1080],
  'mirza-overview': [1920, 1080],
  'mirza-table': [1920, 1080],
  'mirza-dining': [1920, 1080],
  'suite-bed': [2400, 1598],
  'suite-side': [2400, 1598],
  'suite-wardrobe': [2400, 1598],
  'living-screen': [2400, 1598],
  'living-wall': [2400, 1598],
  'living-entry': [2400, 1598],
  'living-dining': [2400, 1598],
  'stay-reception': [1774, 887],
  'stay-one': [1716, 917],
  'stay-two': [1844, 853],
  'stay-three': [1832, 859],
}

export type RoomType = (typeof ROOM_TYPES)[number]

type Space = {
  id: string
  type: RoomType
  name: string
  views: [ImageKey, ...ImageKey[]]
  body: string
  materials: string[]
}
export type Room = Space & { project: string; image: ImageKey }
type Collection = {
  slug: string
  name: string
  context: string
  cover: ImageKey
  summary: string
  palette: { name: string; hex: string }[]
  rooms: Space[]
}

const collections: Collection[] = [
  {
    slug: 'mirza', name: 'Mirza Residence', context: 'Mirza, Guwahati', cover: 'mirza-lounge',
    summary: 'An olive wall wraps the sitting area. Across the room, an open shelf frames the route to the kitchen and lets light reach the dining table.',
    palette: [
      { name: 'Chalk', hex: '#eee7d8' }, { name: 'Olive', hex: '#777657' },
      { name: 'Honey', hex: '#b9804e' }, { name: 'Espresso', hex: '#39291f' },
    ],
    rooms: [
      { id: 'mirza-living', type: 'Living', name: 'The window seat', views: ['mirza-lounge', 'mirza-media', 'mirza-partition'],
        body: 'A broad arch turns the window recess into a second place to sit. The small perforations in the adjacent niche pick up the curve.',
        materials: ['Olive panelling', 'Woven rug', 'Timber'] },
      { id: 'mirza-kitchen', type: 'Kitchen', name: 'Breakfast counter', views: ['mirza-kitchen', 'mirza-bar', 'mirza-overview'],
        body: 'Two stools tuck into the end of the kitchen. A band of light brings out the narrow ribs beneath the worktop.',
        materials: ['Fluted timber', 'Matt cabinetry', 'Glass'] },
      { id: 'mirza-dining', type: 'Dining', name: 'Dining for six', views: ['mirza-table', 'mirza-dining'],
        body: 'A low pendant centres the table between the kitchen and the open partition. A long planter sits at the base of the shelves.',
        materials: ['Wood grain', 'Black metal', 'Upholstery'] },
    ],
  },
  {
    slug: 'bhangagarh', name: 'Bhangagarh Homestay', context: 'Bhangagarh, Guwahati', cover: 'stay-reception',
    summary: 'A small reception and three guest rooms share a warm palette. Each room makes different use of the space beside the bed.',
    palette: [
      { name: 'Sand', hex: '#e5cdb0' }, { name: 'Taupe', hex: '#a48a79' },
      { name: 'Amber', hex: '#c88c4a' }, { name: 'Walnut', hex: '#553827' },
    ],
    rooms: [
      { id: 'reception', type: 'Reception', name: 'Arrival lounge', views: ['stay-reception'],
        body: 'A slim desk by the window leaves space for a long sofa. Two wall lights frame a cluster of wooden hexagons.',
        materials: ['Textured plaster', 'Timber', 'Stone finish'] },
      { id: 'guest-one', type: 'Bedroom', name: 'Guest room 01', views: ['stay-one'],
        body: 'An upholstered headboard runs past the bed. Opposite, a single surface serves as a desk and a place to unpack.',
        materials: ['Upholstery', 'Wood grain', 'Glass'] },
      { id: 'guest-two', type: 'Bedroom', name: 'Guest room 02', views: ['stay-two'],
        body: 'A pair of chairs and a small table make a sitting area in the daylight beside the window.',
        materials: ['Sheer curtains', 'Pale upholstery', 'Glass'] },
      { id: 'guest-three', type: 'Bedroom', name: 'Guest room 03', views: ['stay-three'],
        body: 'The desk runs the full length of the wall towards the wardrobe. A ribbon of light marks the edge of the ceiling.',
        materials: ['Timber', 'Soft textiles', 'Glass'] },
    ],
  },
  {
    slug: 'living-and-dining', name: 'Living & Dining', context: 'Residential interiors', cover: 'living-screen',
    summary: 'A screen of open shelves and patterned panels gives the dining table its own corner while keeping the full depth of the room in view.',
    palette: [
      { name: 'Cream', hex: '#f7ead6' }, { name: 'Caramel', hex: '#bd8957' },
      { name: 'Umber', hex: '#6b4930' }, { name: 'Bronze', hex: '#40362d' },
    ],
    rooms: [
      { id: 'living', type: 'Living', name: 'The open screen', views: ['living-screen', 'living-wall'],
        body: 'The screen holds plants and small objects at different heights. Vertical fins on the opposite wall echo the rhythm of the shelves.',
        materials: ['Timber slats', 'Ceramics', 'Patterned screen'] },
      { id: 'dining', type: 'Dining', name: 'Dining alcove', views: ['living-dining', 'living-entry'],
        body: 'Curved chair backs follow the oval tabletop. A pair of wall lights leaves the ceiling above the table clear.',
        materials: ['Stone finish', 'Upholstery', 'Metal'] },
    ],
  },
  {
    slug: 'primary-bedroom', name: 'Primary Bedroom', context: 'Residential interiors', cover: 'suite-bed',
    summary: 'Rounded corners recur in the mirror, the wardrobe doors and the ceiling recess. A muted terracotta print brings colour to the pale timber.',
    palette: [
      { name: 'Ivory', hex: '#fff2de' }, { name: 'Oat', hex: '#dac1a1' },
      { name: 'Clay', hex: '#ba7048' }, { name: 'Charcoal', hex: '#4c443e' },
    ],
    rooms: [
      { id: 'bedroom', type: 'Bedroom', name: 'Bed and wardrobe', views: ['suite-bed', 'suite-side', 'suite-wardrobe'],
        body: 'A narrow mirror fits between the headboard and the door. Across the room, recessed shelves light the edge of the wardrobe.',
        materials: ['Pale timber', 'Mirror', 'Cotton'] },
    ],
  },
]

export const PROJECTS = collections.map(({ rooms, ...project }) => ({
  ...project,
  rooms: rooms.map((room): Room => ({ ...room, project: project.slug, image: room.views[0] })),
  viewCount: rooms.reduce((total, room) => total + room.views.length, 0),
}))
export const ROOMS = PROJECTS.flatMap((project) => project.rooms)
