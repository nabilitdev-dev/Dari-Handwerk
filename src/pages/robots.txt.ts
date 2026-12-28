import type { APIRoute } from 'astro'
import { link, live } from '../lib/site'

// Die Vorschau bleibt crawlbar, damit Suchmaschinen das noindex der Seiten lesen können.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n${live ? `\nSitemap: ${new URL(link('sitemap-index.xml'), site)}\n` : ''}`)
