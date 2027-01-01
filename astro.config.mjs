// @ts-check
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

// Set SITE_URL in your hosting provider (Vercel / Cloudflare Pages) to the real domain.
const site = process.env.SITE_URL || 'https://www.elitekilimanjaroexpedition.com'

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: {
    format: 'file', // /kilimanjaro/machame -> kilimanjaro/machame.html (clean URLs on Vercel & Cloudflare)
    inlineStylesheets: 'always', // one fewer render-blocking request
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap()],
  image: { responsiveStyles: false },
  vite: { plugins: [tailwindcss()] },
})
