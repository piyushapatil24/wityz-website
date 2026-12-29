import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { pages } from './src/pages.js'

const SITE = 'https://wityz.com'
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Build ke baad har page ki apni HTML file banata hai (about.html, products.html...)
// taaki Google ko "404 not found" ki jagah asli page mile. Saath mein sitemap.xml bhi.
function pageFiles() {
  return {
    name: 'wityz-page-files',
    apply: 'build',
    writeBundle({ dir }) {
      const home = fs.readFileSync(path.join(dir, 'index.html'), 'utf8')
      for (const [url, page] of Object.entries(pages)) {
        if (url === '/') continue
        let html = home
        const swap = (find, to) => {
          if (!find.test(html)) throw new Error(`index.html: ${find} not found`)
          html = html.replace(find, (_, a, b) => a + esc(to) + b)
        }
        swap(/(<title>)[^<]*(<\/title>)/, page.title)
        swap(/(<meta name="description" content=")[^"]*(")/, page.description)
        swap(/(<link rel="canonical" href=")[^"]*(")/, SITE + url)
        swap(/(<meta property="og:title" content=")[^"]*(")/, page.title)
        swap(/(<meta property="og:description" content=")[^"]*(")/, page.description)
        swap(/(<meta property="og:url" content=")[^"]*(")/, SITE + url)
        const file = path.join(dir, url.slice(1))
        fs.mkdirSync(path.dirname(file), { recursive: true })
        fs.writeFileSync(file + '.html', html)
        // /products aur /commodities ke andar bhi pages hain, isliye folder mein bhi ek copy
        if (Object.keys(pages).some((u) => u.startsWith(url + '/'))) {
          fs.mkdirSync(file, { recursive: true })
          fs.writeFileSync(path.join(file, 'index.html'), html)
        }
      }
      const urls = Object.keys(pages).map((url) => `  <url><loc>${SITE}${url}</loc></url>`).join('\n')
      fs.writeFileSync(
        path.join(dir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // wityz.com ke liye '/'. Sub-folder par host karna ho toh BASE_PATH set karo.
  base: process.env.BASE_PATH || '/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), pageFiles()],
})
