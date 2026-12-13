// Actualités : un fichier Markdown par annonce dans src/content/actualites/.
// Lu au build par Vite (vite-plugin-content.js) pour le site, et par vite-plugin-seo.js pour les pages de partage,
// le sitemap et le flux RSS.
//
// Format d'un fichier, par exemple src/content/actualites/ouverture-des-inscriptions.md :
//
//   ---
//   title: Les inscriptions sont ouvertes
//   date: 2027-02-01
//   description: Une phrase qui résume l'annonce (liste des actualités, aperçu sur les réseaux, RSS).
//   image: /actualites/affiche.jpg          (facultatif, fichier dans public/actualites/)
//   imageAlt: Ce que montre l'image          (obligatoire si image)
//   imageCredit: Photo : Prénom Nom          (facultatif)
//   draft: true                              (facultatif : visible en développement seulement)
//   ---
//
//   Le texte de l'annonce, en Markdown. Intertitres avec ##.
//
// Le nom du fichier donne l'adresse : /actualites/ouverture-des-inscriptions.

import fs from 'node:fs'
import path from 'node:path'
import { Marked } from 'marked'

export const NEWS_DIR = 'src/content/actualites'

// Le titre de l'annonce est le h1 de la page : un « # » dans le texte devient un intertitre h2.
const marked = new Marked({
    gfm: true,
    walkTokens(token) {
        if (token.type === 'heading' && token.depth === 1) token.depth = 2
    },
})

function frontMatter(raw, file) {
    const data = {}
    for (const line of raw.split(/\r?\n/)) {
        if (!line.trim() || line.trim().startsWith('#')) continue
        const colon = line.indexOf(':')
        if (colon < 1) throw new Error(`${file} : ligne d'en-tête illisible « ${line} »`)
        const key = line.slice(0, colon).trim()
        let value = line.slice(colon + 1).trim()
        if (/^(["']).*\1$/.test(value)) value = value.slice(1, -1)
        data[key] = value === 'true' ? true : value === 'false' ? false : value
    }
    return data
}

export function parseArticle(source, file) {
    const match = source.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
    if (!match) throw new Error(`${file} : l'en-tête entre deux lignes --- est manquant`)
    const meta = frontMatter(match[1], file)
    for (const key of ['title', 'date', 'description']) {
        if (!meta[key]) throw new Error(`${file} : « ${key} » manque dans l'en-tête`)
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`${file} : la date s'écrit AAAA-MM-JJ`)
    if (meta.image && !meta.imageAlt) throw new Error(`${file} : « imageAlt » décrit l'image pour qui ne la voit pas`)

    return {
        slug: path.basename(file, '.md'),
        title: meta.title,
        date: meta.date,
        description: meta.description,
        image: meta.image || null,
        imageAlt: meta.imageAlt || '',
        imageCredit: meta.imageCredit || null,
        draft: meta.draft === true,
        html: marked.parse(match[2]),
    }
}

// Annonces publiées, de la plus récente à la plus ancienne.
export function readArticles(root, { drafts = false } = {}) {
    const dir = path.join(root, NEWS_DIR)
    if (!fs.existsSync(dir)) return []
    return fs
        .readdirSync(dir)
        .filter((f) => f.endsWith('.md'))
        .map((f) => parseArticle(fs.readFileSync(path.join(dir, f), 'utf8'), f))
        .filter((a) => drafts || !a.draft)
        .sort(byDate)
}

export const byDate = (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title)
