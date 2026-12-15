import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://jeffreytang.com',
  publicDir: './static',
  build: { format: 'file' },
  devToolbar: { enabled: false },
})
