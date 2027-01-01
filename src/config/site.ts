/**
 * Business details shown across the site.
 *
 * ⚠️ Replace the placeholder contact details below with the client's real ones
 * before launch. Everything on the site reads from this one file.
 */
export const SITE = {
  name: 'Elite Kilimanjaro Expedition',
  shortName: 'Elite Kilimanjaro',
  tagline: 'Guided Kilimanjaro climbs, done properly.',
  description:
    'Private and small-group Kilimanjaro climbs on every major route, led by local mountain guides. Machame, Lemosho, Marangu, Rongai, Umbwe and the Northern Circuit, with safari and Zanzibar extensions.',
  locale: 'en',

  // --- Contact (placeholders: replace) ---
  email: 'info@elitekilimanjaroexpedition.com',
  phoneDisplay: '+255 700 000 000',
  phoneHref: '+255700000000',
  /** WhatsApp number in international format, digits only. */
  whatsapp: '255700000000',
  address: 'Moshi, Kilimanjaro, Tanzania',
  timezone: 'Africa/Dar_es_Salaam',
  hours: 'Mon to Sat, 8:00 to 18:00 EAT',

  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    tiktok: 'https://www.tiktok.com/',
    tripadvisor: 'https://www.tripadvisor.com/',
  },

  /** Optional JSON endpoint for enquiries (Formspree, Web3Forms, Getform…). */
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '',
} as const

export const NAV: { href: string; label: string; menu?: boolean }[] = [
  { href: '/kilimanjaro', label: 'Kilimanjaro', menu: true },
  { href: '/experiences', label: 'Experiences' },
  { href: '/about', label: 'About' },
  { href: '/packing-list', label: 'Packing list' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
]

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${SITE.whatsapp}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}
