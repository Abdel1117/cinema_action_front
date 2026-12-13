// Plugin Vite : un fichier .md de src/content/actualites/ devient un module qui exporte l'annonce, déjà
// convertie en HTML. Le site n'embarque donc pas de lecteur Markdown. Format : voir scripts/content.js.

import path from 'node:path'
import { parseArticle } from './content.js'

export default function content() {
    let build = false

    return {
        name: 'caf-content',
        enforce: 'pre',
        configResolved(config) {
            build = config.command === 'build'
        },
        transform(source, id) {
            const file = id.split('?')[0]
            if (!file.endsWith('.md')) return null
            const article = parseArticle(source, path.basename(file))
            // Un brouillon n'entre pas dans le site de production : son texte n'est même pas envoyé au navigateur.
            const value = build && article.draft ? null : article
            return { code: `export default ${JSON.stringify(value)}`, map: null }
        },
    }
}
