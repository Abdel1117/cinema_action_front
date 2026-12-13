// Plugin Vite : balises de partage (Open Graph) par page, actualités, flux RSS, sitemap.xml et robots.txt.
//
// Les réseaux sociaux n'exécutent pas le JavaScript : pour qu'un lien vers /participer affiche le bon titre,
// le build écrit build/participer/index.html, copie de index.html avec les balises de cette page. Chaque
// actualité a la sienne (build/actualites/<adresse>/index.html).
// Le serveur doit donc servir {route}/index.html avant de se rabattre sur /index.html (voir README).
//
// L'image d'aperçu, l'URL canonique, le sitemap et le flux RSS exigent des adresses absolues : ils ne sont
// produits que si VITE_SITE_URL est défini (ex. https://www.exemple.fr dans .env.production).

import fs from 'node:fs'
import path from 'node:path'
import { PAGES, RSS, SITE, articlePage } from '../src/seo.js'
import { FILMS } from '../src/assets/Data/selection.js'
import { readArticles } from './content.js'

const MARK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const pageUrl = (site, route) => site + (route === '/' ? '/' : route)

// Une page encore vide (pas d'actualité, sélection pas annoncée) n'est ni indexée ni listée dans le sitemap.
function sitePages(articles) {
    const pages = { ...PAGES }
    const hide = (route) => {
        pages[route] = { ...pages[route], noindex: true, sitemap: false }
    }
    if (!articles.length) hide('/actualites')
    if (!FILMS.length) hide('/selection')
    for (const article of articles) pages[`/actualites/${article.slug}`] = { ...articlePage(article), lastmod: article.date }
    return pages
}

function headTags(route, page, site, rss) {
    const url = site && pageUrl(site, route)
    const image = page.image ? { ...SITE.image, ...page.image, width: null, height: null } : SITE.image
    const tags = [
        `<title>${esc(page.title)}</title>`,
        `<meta name="description" content="${esc(page.description)}" />`,
        page.noindex && '<meta name="robots" content="noindex" />',
        url && `<link rel="canonical" href="${url}" />`,
        rss && `<link rel="alternate" type="application/rss+xml" title="${esc(RSS.title)}" href="${site}${RSS.path}" />`,
        `<meta property="og:type" content="${page.type || 'website'}" />`,
        `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
        '<meta property="og:locale" content="fr_FR" />',
        `<meta property="og:title" content="${esc(page.title)}" />`,
        `<meta property="og:description" content="${esc(page.description)}" />`,
        url && `<meta property="og:url" content="${url}" />`,
        page.published && `<meta property="article:published_time" content="${page.published}" />`,
        site && `<meta property="og:image" content="${site}${image.src}" />`,
        site && image.width && `<meta property="og:image:width" content="${image.width}" />`,
        site && image.height && `<meta property="og:image:height" content="${image.height}" />`,
        site && `<meta property="og:image:alt" content="${esc(image.alt)}" />`,
        '<meta name="twitter:card" content="summary_large_image" />',
    ]
    return `<!-- seo:start -->\n    ${tags.filter(Boolean).join('\n    ')}\n    <!-- seo:end -->`
}

// Flux RSS 2.0 des actualités. Les liens relatifs du texte deviennent absolus, comme l'exigent les lecteurs de flux.
export function rssFeed(articles, site) {
    const absolute = (html) => html.replace(/(href|src)="\/(?!\/)/g, `$1="${site}/`)
    const cdata = (html) => `<![CDATA[${html.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`
    // Une annonce datée du jour est publiée le matin, heure de Paris.
    const pubDate = (date) => new Date(`${date}T09:00:00+01:00`).toUTCString()
    const items = articles.map((a) => {
        const link = `${site}/actualites/${a.slug}`
        return [
            '    <item>',
            `      <title>${esc(a.title)}</title>`,
            `      <link>${link}</link>`,
            `      <guid isPermaLink="true">${link}</guid>`,
            `      <pubDate>${pubDate(a.date)}</pubDate>`,
            `      <description>${esc(a.description)}</description>`,
            `      <content:encoded>${cdata(absolute(a.html))}</content:encoded>`,
            '    </item>',
        ].join('\n')
    })
    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
        '  <channel>',
        `    <title>${esc(RSS.title)}</title>`,
        `    <link>${site}/actualites</link>`,
        `    <description>${esc(PAGES['/actualites'].description)}</description>`,
        '    <language>fr-FR</language>',
        `    <atom:link href="${site}${RSS.path}" rel="self" type="application/rss+xml" />`,
        articles.length ? `    <lastBuildDate>${pubDate(articles[0].date)}</lastBuildDate>` : null,
        ...items,
        '  </channel>',
        '</rss>',
        '',
    ]
        .filter((line) => line !== null)
        .join('\n')
}

export default function seo({ siteUrl } = {}) {
    const site = (siteUrl || '').replace(/\/$/, '')
    let root
    let outDir

    return {
        name: 'caf-seo',
        configResolved(config) {
            root = config.root
            outDir = path.resolve(config.root, config.build.outDir)
        },
        // En développement, le flux RSS est servi à la volée, brouillons compris.
        configureServer(server) {
            server.middlewares.use(RSS.path, (req, res) => {
                const origin = `http://${req.headers.host}`
                res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
                res.end(rssFeed(readArticles(root, { drafts: true }), origin))
            })
        },
        transformIndexHtml(html) {
            const articles = readArticles(root)
            return html.replace(MARK, headTags('/', sitePages(articles)['/'], site, site && articles.length > 0))
        },
        writeBundle() {
            const articles = readArticles(root)
            const pages = sitePages(articles)
            const rss = Boolean(site) && articles.length > 0
            const base = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
            for (const [route, page] of Object.entries(pages)) {
                if (route === '/') continue
                const dir = path.join(outDir, route.slice(1))
                fs.mkdirSync(dir, { recursive: true })
                fs.writeFileSync(path.join(dir, 'index.html'), base.replace(MARK, headTags(route, page, site, rss)))
            }

            const robots = ['User-agent: *', 'Disallow:', site && `Sitemap: ${site}/sitemap.xml`]
            fs.writeFileSync(path.join(outDir, 'robots.txt'), robots.filter(Boolean).join('\n') + '\n')

            if (!site) {
                this.warn("VITE_SITE_URL n'est pas défini : pas de sitemap.xml, de flux RSS, d'image d'aperçu ni d'URL canonique.")
                return
            }
            const urls = Object.entries(pages)
                .filter(([, page]) => page.sitemap !== false)
                .map(([route, page]) =>
                    page.lastmod
                        ? `  <url><loc>${pageUrl(site, route)}</loc><lastmod>${page.lastmod}</lastmod></url>`
                        : `  <url><loc>${pageUrl(site, route)}</loc></url>`,
                )
            fs.writeFileSync(
                path.join(outDir, 'sitemap.xml'),
                `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
            )
            if (rss) fs.writeFileSync(path.join(outDir, RSS.path.slice(1)), rssFeed(articles, site))
        },
    }
}
