export interface Experience {
  slug: string
  title: string
  kind: 'Day trip' | 'Safari' | 'Climb' | 'Beach'
  duration: string
  summary: string
  points: string[]
}

/** Add-ons offered before or after a climb. Prices are quoted on request. */
export const EXPERIENCES: Experience[] = [
  {
    slug: 'materuni',
    title: 'Materuni Waterfalls & Coffee Farm',
    kind: 'Day trip',
    duration: '1 day',
    summary: 'Walk through Chagga farmland to a 70 m waterfall, then roast and brew your own coffee with a local family.',
    points: ['Ideal the day before your climb', 'Easy walking, 2 to 3 hours', 'Lunch with a local family'],
  },
  {
    slug: 'hot-springs',
    title: 'Kikuletwa Hot Springs',
    kind: 'Day trip',
    duration: '1 day',
    summary: 'A turquoise, spring-fed pool shaded by fig trees. The best possible reward for tired legs after the summit.',
    points: ['Perfect the day after you descend', 'Swimming and picnic lunch', 'About 1.5 hours from Moshi'],
  },
  {
    slug: 'meru',
    title: 'Mount Meru Climb',
    kind: 'Climb',
    duration: '3 to 4 days',
    summary: 'Tanzania’s second-highest peak (4,566 m), with wildlife on the lower slopes. The best acclimatisation before Kilimanjaro.',
    points: ['Walk with an armed ranger among giraffe and buffalo', 'Hut accommodation', 'A dramatic knife-edge summit ridge'],
  },
  {
    slug: 'tarangire-ngorongoro',
    title: 'Tarangire & Ngorongoro Safari',
    kind: 'Safari',
    duration: '3 days',
    summary: 'Elephant herds and baobabs in Tarangire, then a full day in the Ngorongoro Crater, one of the densest concentrations of wildlife in Africa.',
    points: ['Private 4x4 with pop-up roof', 'Lodge or tented camp', 'Pairs well with any climb'],
  },
  {
    slug: 'serengeti',
    title: 'Serengeti & Ngorongoro Safari',
    kind: 'Safari',
    duration: '5 days',
    summary: 'Endless plains, big cats and, in season, the Great Migration, finishing in the Ngorongoro Crater.',
    points: ['Two nights in the central Serengeti', 'Migration routing by season', 'Fly-out options available'],
  },
  {
    slug: 'zanzibar',
    title: 'Zanzibar Beach Escape',
    kind: 'Beach',
    duration: '4+ days',
    summary: 'White sand, warm water and the old lanes of Stone Town. A short flight from Kilimanjaro and the classic way to finish.',
    points: ['Flights and transfers arranged', 'Stone Town, spice farms, snorkelling', 'Hotels for every budget'],
  },
]

export const STEPS = [
  { n: '01', title: 'Tell us your plans', text: 'Share your dates, group size and how many days you have. It takes two minutes.' },
  { n: '02', title: 'Get a tailored itinerary', text: 'We reply within 24 hours with a route recommendation, a clear price and answers to every question.' },
  { n: '03', title: 'Climb with confidence', text: 'Secure your dates with a deposit. We handle transfers, hotels, permits, crew and equipment.' },
]

export const WHY = [
  { title: 'Local mountain guides', text: 'Our guides grew up beneath Kilimanjaro and have climbed it hundreds of times. They set the pace, read the mountain and look after you.' },
  { title: 'Safety first, always', text: 'Twice-daily health checks with a pulse oximeter, emergency oxygen on every climb and clear, practised descent plans.' },
  { title: 'Private climbs, your dates', text: 'No strangers and no fixed departures. Your group, your schedule, your pace.' },
  { title: 'Food that fuels the summit', text: 'A mountain chef cooks three fresh, hot meals a day, and we cater for vegetarian, vegan and other diets.' },
  { title: 'Fair treatment of our crew', text: 'Fair wages, proper meals, warm gear and sensible loads for every porter. A happy crew makes a safer climb.' },
  { title: 'Honest, all-inclusive prices', text: 'Park fees, hotels and transfers included. No surprises on the mountain.' },
]
