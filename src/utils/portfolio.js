// Liens du portfolio d'un profil : showreel, films, site personnel, IMDb…
export const PORTFOLIO_MAX = 5

const PLATFORMS = [
    ['YouTube', ['youtube.com', 'youtu.be']],
    ['Vimeo', ['vimeo.com']],
    ['Dailymotion', ['dailymotion.com', 'dai.ly']],
    ['IMDb', ['imdb.com']],
    ['Instagram', ['instagram.com']],
    ['TikTok', ['tiktok.com']],
    ['Facebook', ['facebook.com', 'fb.watch']],
    ['X', ['x.com', 'twitter.com']],
    ['LinkedIn', ['linkedin.com']],
    ['Behance', ['behance.net']],
    ['Google Drive', ['drive.google.com']],
    ['Dropbox', ['dropbox.com']],
]

// Ajoute https:// à une adresse saisie sans protocole (vimeo.com/123456).
export function normalizeUrl(value) {
    const trimmed = value.trim()
    if (!trimmed) return ''
    return /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed.replace(/^\/+/, '')}`
}

// Renvoie l'URL si c'est une adresse web utilisable (http ou https, avec un domaine), sinon null.
export function parsePortfolioUrl(value) {
    try {
        const url = new URL(normalizeUrl(value))
        if (!/^https?:$/.test(url.protocol) || !/\.[a-z\d-]{2,}$/i.test(url.hostname)) return null
        return url
    } catch {
        return null
    }
}

// Nom de la plateforme reconnue, ou le domaine du site.
export function platformOf(url) {
    const host = url.hostname.toLowerCase().replace(/^(www|m)\./, '')
    const match = PLATFORMS.find(([, domains]) => domains.some((d) => host === d || host.endsWith(`.${d}`)))
    return match ? match[0] : host
}

// Chaque ligne du formulaire garde un identifiant stable (clé React, nom du champ, clé d'erreur).
let lastId = 0
export function createLink(url = '') {
    lastId += 1
    return { id: lastId, url }
}

export function linkFieldName(id) {
    return `portfolio-${id}`
}

// Même lien saisi deux fois : www, / final et protocole ignorés.
function sameLinkKey(url) {
    return url.hostname.replace(/^www\./, '') + url.pathname.replace(/\/$/, '') + url.search
}

// Les lignes vides sont ignorées : le portfolio est facultatif.
export function validatePortfolio(links) {
    const errors = {}
    const seen = new Set()
    links.forEach((link) => {
        if (!link.url.trim()) return
        const name = linkFieldName(link.id)
        const url = parsePortfolioUrl(link.url)
        if (!url) {
            errors[name] = "Ce lien n'est pas valide. Copiez l'adresse complète de la page, par exemple https://vimeo.com/123456."
        } else if (seen.has(sameLinkKey(url))) {
            errors[name] = 'Ce lien figure déjà dans votre portfolio.'
        } else {
            seen.add(sameLinkKey(url))
        }
    })
    return errors
}

export function portfolioUrls(links) {
    return links.filter((link) => parsePortfolioUrl(link.url)).map((link) => normalizeUrl(link.url))
}
