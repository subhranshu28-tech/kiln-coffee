export const asset = (name: string) => `${import.meta.env.BASE_URL}images/${name}.jpg`

export type MenuItem = {
  name: string
  description: string
  price: string
  image: string
  tag?: string
}

export type MenuKey = 'espresso' | 'filter' | 'kitchen'

export const MENU_TABS: { key: MenuKey; label: string }[] = [
  { key: 'espresso', label: 'Espresso bar' },
  { key: 'filter', label: 'Filter & cold' },
  { key: 'kitchen', label: 'From the kitchen' },
]

export const MENU: Record<MenuKey, MenuItem[]> = {
  espresso: [
    {
      name: 'Morrow house espresso',
      description: 'Double shot, our seasonal blend — cocoa, cherry, brown sugar.',
      price: '3.50',
      image: 'roastery',
    },
    {
      name: 'Flat white',
      description: 'Silky microfoam, 6oz, your choice of single origin.',
      price: '4.50',
      image: 'table',
      tag: 'House favourite',
    },
    {
      name: 'Cortado',
      description: 'Equal parts espresso and warm milk. Small, strong, tidy.',
      price: '4.00',
      image: 'cup',
    },
    {
      name: 'Oat latte',
      description: '10oz, gentle and long, with a dusting of Saigon cinnamon.',
      price: '4.80',
      image: 'latte',
    },
    {
      name: 'Maple cold latte',
      description: 'Double shot over ice, oat milk, a little Vermont maple.',
      price: '5.20',
      image: 'barista',
      tag: 'Seasonal',
    },
  ],
  filter: [
    {
      name: 'V60 pour-over',
      description: 'Brewed to order with today’s rotating single origin.',
      price: '5.50',
      image: 'pour',
      tag: 'Brewed to order',
    },
    {
      name: 'Batch brew',
      description: 'Bright, clean and bottomless before 10am.',
      price: '3.20',
      image: 'roastery',
    },
    {
      name: 'Slow-drip cold brew',
      description: 'Steeped for 18 hours, served on tap over hand-cut ice.',
      price: '4.60',
      image: 'cafe',
    },
    {
      name: 'Tasting flight',
      description: 'Three 3oz pours from the current roast shelf, side by side.',
      price: '9.00',
      image: 'beans',
    },
    {
      name: 'Honey oat shaken espresso',
      description: 'Espresso, oat milk and wildflower honey, shaken hard.',
      price: '5.40',
      image: 'barista',
    },
  ],
  kitchen: [
    {
      name: 'Butter croissant',
      description: 'Laminated over three days, baked at dawn, shatteringly crisp.',
      price: '4.00',
      image: 'pantry',
    },
    {
      name: 'Miso brown butter cookie',
      description: 'Dark chocolate, flaky salt, a deeply caramelised edge.',
      price: '3.50',
      image: 'cafe',
    },
    {
      name: 'Sourdough & cultured butter',
      description: 'Toasted thick, served with honey and sea salt.',
      price: '5.50',
      image: 'shop',
    },
    {
      name: 'The Alder breakfast plate',
      description: 'Soft eggs, charred greens, sourdough and whatever’s fresh.',
      price: '13.50',
      image: 'interior',
    },
    {
      name: 'Banana tahini loaf',
      description: 'Toasted, with salted tahini butter. Gloriously messy.',
      price: '4.20',
      image: 'pantry',
    },
  ],
}

export type CraftStep = {
  number: string
  title: string
  italic: string
  body: string
  image: string
  alt: string
  facts: [string, string][]
}

export const CRAFT_STEPS: CraftStep[] = [
  {
    number: '01',
    title: 'We start',
    italic: 'with people.',
    body:
      'We buy direct from twelve farms we know by name, paying well above the Fair Trade floor so the next harvest can be even better than the last.',
    image: 'farm',
    alt: 'A burlap sack overflowing with freshly harvested coffee beans',
    facts: [
      ['12', 'partner farms'],
      ['2.4×', 'fair-trade price'],
    ],
  },
  {
    number: '02',
    title: 'Roasted slow,',
    italic: 'in small batches.',
    body:
      'Fifteen kilos at a time in our restored 1972 drum roaster. Light enough to taste the place, developed enough to taste like coffee. Every batch is cupped before it earns a shelf.',
    image: 'glass',
    alt: 'Coffee beans tumbling inside a vintage drum roaster',
    facts: [
      ['15 kg', 'per batch'],
      ['Tuesdays', 'roast day'],
    ],
  },
  {
    number: '03',
    title: 'Poured with',
    italic: 'far too much care.',
    body:
      'We weigh every dose, time every shot and taste every morning. If a shot runs fast, it goes down the sink — and we pull another. It is only coffee, and that is exactly the point.',
    image: 'pour',
    alt: 'A barista carefully brewing a pour-over coffee',
    facts: [
      ['18 g', 'in'],
      ['36 g', 'out · 28 sec'],
    ],
  },
]

export type Origin = {
  country: string
  code: string
  region: string
  notes: string
  price: number
  hue: string
  brightness: number
  body: number
  sweetness: number
}

export const ORIGINS: Origin[] = [
  {
    country: 'Ethiopia',
    code: 'ET',
    region: 'Hambela Estate',
    notes: 'White peach, jasmine, wildflower honey',
    price: 20,
    hue: '#d6783c',
    brightness: 0.9,
    body: 0.38,
    sweetness: 0.76,
  },
  {
    country: 'Colombia',
    code: 'CO',
    region: 'La Esperanza',
    notes: 'Red apple, panela, soft cacao',
    price: 18,
    hue: '#7f8b56',
    brightness: 0.62,
    body: 0.64,
    sweetness: 0.82,
  },
  {
    country: 'Kenya',
    code: 'KE',
    region: 'Gatugi AA',
    notes: 'Blackcurrant, pink grapefruit, cane sugar',
    price: 22,
    hue: '#b64238',
    brightness: 0.96,
    body: 0.56,
    sweetness: 0.6,
  },
  {
    country: 'Sumatra',
    code: 'ID',
    region: 'Kerinci Highlands',
    notes: 'Cedar, dark chocolate, orange peel',
    price: 19,
    hue: '#9b6a3f',
    brightness: 0.34,
    body: 0.92,
    sweetness: 0.68,
  },
]

export type Plan = {
  name: string
  description: string
  price: number
  bags: string
  features: string[]
  featured?: boolean
}

export const PLANS: Plan[] = [
  {
    name: 'The Solo',
    description: 'One bag, one lovely excuse to get out of bed.',
    price: 17,
    bags: '1 × 250g',
    features: [
      '250g freshly roasted bag',
      'Roaster’s choice of origin',
      'Brew guide card in every box',
      'Skip or pause anytime',
    ],
  },
  {
    name: 'The Counter',
    description: 'Two bags, two origins, zero chance of running dry.',
    price: 31,
    bags: '2 × 250g',
    features: [
      '2 × 250g bags, lightly rested',
      'Always two different origins',
      'Tasting notes and farm stories',
      '10% off in the café',
      'Free carbon-neutral delivery',
    ],
    featured: true,
  },
  {
    name: 'The Studio',
    description: 'For offices, studios and very generous hosts.',
    price: 56,
    bags: '4 × 250g',
    features: [
      '4 × 250g bags or 1kg bulk',
      'Ground to order for your brewer',
      'Half bags? Just ask',
      'Priority roast-day dispatch',
    ],
  },
]

export const FREQUENCIES = [
  { key: 'weekly', label: 'Every week', multiplier: 0.9 },
  { key: 'fortnightly', label: 'Every 2 weeks', multiplier: 0.95 },
  { key: 'monthly', label: 'Monthly', multiplier: 1 },
] as const

export type FrequencyKey = (typeof FREQUENCIES)[number]['key']

export const GALLERY = [
  { image: 'cafe', alt: 'The word CAFE painted above the counter in a warm coffee bar' },
  { image: 'latte', alt: 'Three lattes on a wooden table beside a leafy plant' },
  { image: 'interior', alt: 'A light-filled café dining room with plants and bentwood chairs' },
  { image: 'barista', alt: 'Two friends holding lattes over a wooden table' },
  { image: 'pantry', alt: 'A quiet café counter lined with stools and shelves' },
  { image: 'table', alt: 'A flat white on a pale blue saucer on a dark table' },
  { image: 'shop', alt: 'A neighbourhood espresso bar with hanging bulbs and a long counter' },
  { image: 'roast', alt: 'A close-up of roasted coffee beans in a white bowl' },
  { image: 'beans', alt: 'A rich spread of dark roasted coffee beans' },
  { image: 'cup', alt: 'A top-down view of two lattes with leaf latte art' },
]

export const HOURS: { day: string; open: number; close: number }[] = [
  { day: 'Sunday', open: 8, close: 16 },
  { day: 'Monday', open: 7, close: 17 },
  { day: 'Tuesday', open: 7, close: 17 },
  { day: 'Wednesday', open: 7, close: 17 },
  { day: 'Thursday', open: 7, close: 18 },
  { day: 'Friday', open: 7, close: 18 },
  { day: 'Saturday', open: 8, close: 17 },
]

export const formatHour = (hour: number) => {
  const suffix = hour < 12 ? 'am' : 'pm'
  const display = hour % 12 === 0 ? 12 : hour % 12
  return `${display}${suffix}`
}

const CAFE_TIME_ZONE = 'America/New_York'
const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
}

function getCafeClock(now: Date) {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: CAFE_TIME_ZONE,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(now)
    let weekday = ''
    let hour = 0
    let minute = 0
    for (const part of parts) {
      if (part.type === 'weekday') weekday = part.value
      else if (part.type === 'hour') hour = Number(part.value)
      else if (part.type === 'minute') minute = Number(part.value)
    }
    const dayIndex = WEEKDAY_INDEX[weekday]
    if (dayIndex !== undefined && Number.isFinite(hour) && Number.isFinite(minute)) {
      return { dayIndex, hour, minute }
    }
  } catch {
    /* fall back to the visitor's clock if Intl time zones are unavailable */
  }
  return { dayIndex: now.getDay(), hour: now.getHours(), minute: now.getMinutes() }
}

export function getOpenStatus(now = new Date()) {
  const clock = getCafeClock(now)
  const todayIndex = clock.dayIndex
  const today = HOURS[todayIndex]
  const current = clock.hour + clock.minute / 60
  const isOpen = current >= today.open && current < today.close

  if (isOpen) {
    return {
      open: true,
      label: `Open now · until ${formatHour(today.close)}`,
      todayIndex,
    }
  }

  const opensLaterToday = current < today.open
  const next = opensLaterToday ? today : HOURS[(todayIndex + 1) % 7]
  const when = opensLaterToday ? ' today' : ' tomorrow'
  return {
    open: false,
    label: `Closed · opens ${formatHour(next.open)}${when}`,
    todayIndex,
  }
}
