// Les annonces de src/content/actualites/*.md (format : scripts/content.js).
// Les brouillons (draft: true) ne s'affichent qu'en développement : au build, ils valent null.

const modules = import.meta.glob('./actualites/*.md', { eager: true, import: 'default' })

export const NEWS = Object.values(modules)
    .filter((article) => article && (import.meta.env.DEV || !article.draft))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))

export const findArticle = (slug) => NEWS.find((article) => article.slug === slug)
