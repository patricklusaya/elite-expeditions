import { ROUTES, type Route } from './routes'
import type { PhotoKey } from './photos'

/**
 * Commercial details per route.
 *
 * ⚠️ Prices are INDICATIVE placeholders (USD per person, based on 2 climbers,
 * including park fees). Confirm them with the client before launch.
 */
interface TourExtra {
  priceFrom: number
  cover: PhotoKey
  gallery: PhotoKey[]
  featured?: boolean
}

const EXTRA: Record<string, TourExtra> = {
  machame: { priceFrom: 2290, cover: 'machameGate', gallery: ['machameGate', 'machameCamp', 'lavaTowerSign', 'barrancoCamp', 'uhuruPeak'], featured: true },
  lemosho: { priceFrom: 2690, cover: 'lavaTower', gallery: ['lavaTower', 'lavaTowerSign', 'barrancoCamp', 'uhuruPeak', 'certificates'], featured: true },
  marangu: { priceFrom: 1990, cover: 'mwekaCamp', gallery: ['mwekaCamp', 'arrivalTeam', 'uhuruPeak', 'certificates', 'arrivalBus'] },
  rongai: { priceFrom: 2390, cover: 'uhuruPeak', gallery: ['uhuruPeak', 'arrivalBus', 'machameCamp', 'certificates', 'arrivalTeam'] },
  'northern-circuit': { priceFrom: 3190, cover: 'lavaTowerSign', gallery: ['lavaTowerSign', 'lavaTower', 'barrancoCamp', 'uhuruPeak', 'certificates'], featured: true },
  umbwe: { priceFrom: 2190, cover: 'barrancoCamp', gallery: ['barrancoCamp', 'lavaTower', 'uhuruPeak', 'mwekaCamp', 'certificates'] },
}

export type Tour = Route & TourExtra

const ORDER = ['machame', 'lemosho', 'northern-circuit', 'marangu', 'rongai', 'umbwe']

export const TOURS: Tour[] = ORDER.map((slug) => {
  const r = ROUTES.find((x) => x.slug === slug)!
  return { ...r, ...EXTRA[slug] }
})

export const getTour = (slug: string) => TOURS.find((t) => t.slug === slug)

export const GROUP_SIZES = ['1 climber', '2 climbers', '3–4 climbers', '5–6 climbers', '7+ climbers'] as const
const MULT = [1.3, 1, 0.94, 0.9, 0.86]

/** Per-person price for each group size, rounded to $10. */
export function priceTable(t: Tour) {
  return MULT.map((m) => Math.round((t.priceFrom * m) / 10) * 10)
}

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`

export const INCLUDED = [
  'Airport pick-up and drop-off (Kilimanjaro International Airport)',
  'Two nights in a hotel in Moshi, before and after the climb, with breakfast',
  'All park, camping, rescue and crew fees, plus 18% VAT',
  'Licensed, first-aid-trained mountain guides and assistant guides',
  'Porters, a mountain chef and three hot meals a day on the mountain',
  'Treated drinking water every day',
  'Quality mountain tents, sleeping mats and a dining tent with table and chairs',
  'Twice-daily health checks with a pulse oximeter',
  'Emergency oxygen and a first-aid kit carried on every climb',
  'Return transfers to and from the trailhead',
  'Summit certificate',
]

export const EXCLUDED = [
  'International flights and Tanzanian visa',
  'Travel insurance covering trekking to 6,000 m (required)',
  'Tips for the mountain crew (we share a fair guideline before you go)',
  'Personal gear (rental available at the hotel)',
  'Drinks at the hotel and personal expenses',
  'Optional private portable toilet (available on request)',
]

export const GOOD_TO_KNOW = [
  { label: 'Start & finish', text: 'Moshi, Kilimanjaro. We collect you from Kilimanjaro International Airport (JRO).' },
  { label: 'Private by default', text: 'Every climb runs privately for your group, on the dates you choose.' },
  { label: 'Fitness', text: 'No technical climbing. If you can walk 5 to 7 hours on hills, you can train for this.' },
  { label: 'Minimum age', text: 'Ten years for summit attempts, following Kilimanjaro National Park rules.' },
]
