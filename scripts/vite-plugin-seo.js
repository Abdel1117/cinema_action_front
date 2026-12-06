// Plugin Vite : balises de partage (Open Graph) par page, sitemap.xml et robots.txt.
//
// Les réseaux sociaux n'exécutent pas le JavaScript : pour qu'un lien vers /participer affiche le bon titre,
// le build écrit build/participer/index.html, copie de index.html avec les balises de cette page.
// Le serveur doit donc servir {route}/index.html avant de se rabattre sur /index.html (voir README).
//
// L'image d'aperçu, l'URL canonique et le sitemap exigent des adresses absolues : ils ne sont produits
// que si VITE_SITE_URL est défini (ex. https://www.exemple.fr dans .env.production).

import fs from 'node:fs'
import path from 'node:path'
import { PAGES, SITE } from '../src/seo.js'

const MARK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const pageUrl = (site, route) => site + (route === '/' ? '/' : route)

function headTags(route, site) {
    const page = PAGES[route]
    const url = site && pageUrl(site, route)
    const tags = [
        `<title>${esc(page.title)}</title>`,
        `<meta name="description" content="${esc(page.description)}" />`,
        page.noindex && '<meta name="robots" content="noindex" />',
        url && `<link rel="canonical" href="${url}" />`,
        '<meta property="og:type" content="website" />',
        `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
        '<meta property="og:locale" content="fr_FR" />',
        `<meta property="og:title" content="${esc(page.title)}" />`,
        `<meta property="og:description" content="${esc(page.description)}" />`,
        url && `<meta property="og:url" content="${url}" />`,
        site && `<meta property="og:image" content="${site}${SITE.image.src}" />`,
        site && `<meta property="og:image:width" content="${SITE.image.width}" />`,
        site && `<meta property="og:image:height" content="${SITE.image.height}" />`,
        site && `<meta property="og:image:alt" content="${esc(SITE.image.alt)}" />`,
        '<meta name="twitter:card" content="summary_large_image" />',
    ]
    return `<!-- seo:start -->\n    ${tags.filter(Boolean).join('\n    ')}\n    <!-- seo:end -->`
}

export default function seo({ siteUrl } = {}) {
    const site = (siteUrl || '').replace(/\/$/, '')
    let outDir

    return {
        name: 'caf-seo',
        configResolved(config) {
            outDir = path.resolve(config.root, config.build.outDir)
        },
        transformIndexHtml(html) {
            return html.replace(MARK, headTags('/', site))
        },
        writeBundle() {
            const base = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
            for (const route of Object.keys(PAGES)) {
                if (route === '/') continue
                const dir = path.join(outDir, route.slice(1))
                fs.mkdirSync(dir, { recursive: true })
                fs.writeFileSync(path.join(dir, 'index.html'), base.replace(MARK, headTags(route, site)))
            }

            const robots = ['User-agent: *', 'Disallow:', site && `Sitemap: ${site}/sitemap.xml`]
            fs.writeFileSync(path.join(outDir, 'robots.txt'), robots.filter(Boolean).join('\n') + '\n')

            if (!site) {
                this.warn("VITE_SITE_URL n'est pas défini : pas de sitemap.xml, d'image d'aperçu ni d'URL canonique.")
                return
            }
            const urls = Object.entries(PAGES)
                .filter(([, page]) => page.sitemap !== false)
                .map(([route]) => `  <url><loc>${pageUrl(site, route)}</loc></url>`)
            fs.writeFileSync(
                path.join(outDir, 'sitemap.xml'),
                `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
            )
        },
    }
}
