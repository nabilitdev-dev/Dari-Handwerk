import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwind from '@tailwindcss/vite'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: process.env.SITE_URL || 'https://dari-handwerk-eching.pearlygeranium64.chatgpt.site',
  outDir:'./dist/client',
  integrations:[react(),sitemap({filter: url=>!/(?:^|\/)(?:404(?:\.html)?|impressum|datenschutz)\/?$/.test(new URL(url).pathname)})],
  vite:{ plugins:[tailwind()], build:{assetsInlineLimit:0} },
  devToolbar:{enabled:false},
  build:{format:'directory', inlineStylesheets:'never'},
})
