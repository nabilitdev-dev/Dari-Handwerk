import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

// Ohne SITE_URL entsteht eine Vorschau mit noindex. Mit SITE_URL gilt der Build als Livegang.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !/(impressum|datenschutz|404)/.test(page) })],
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
})
