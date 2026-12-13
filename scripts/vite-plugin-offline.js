// Plugin Vite : écrit build/sw.js, le service worker qui garde le site consultable hors connexion
// (scripts/sw-template.js). Il s'exécute une fois tous les fichiers écrits, pages par route comprises,
// et enregistre d'avance les pages, le code, les styles et les polices utiles au français (~ 500 Ko).
// Sa version dépend du contenu de ces fichiers : un nouveau déploiement remplace l'ancien cache.

import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

function walk(dir, base = dir) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name)
        return entry.isDirectory() ? walk(full, base) : [path.relative(base, full).split(path.sep).join('/')]
    })
}

// Polices : seulement les sous-ensembles latins en WOFF2 (le vietnamien et le WOFF ne servent qu'en secours).
const precached = (file) =>
    file.endsWith('index.html') ||
    /^assets\/.+\.(js|css)$/.test(file) ||
    (/^assets\/.+\.woff2$/.test(file) && !file.includes('vietnamese')) ||
    file === 'manifest.json' ||
    file === 'favicon.ico'

export default function offline() {
    let outDir

    return {
        name: 'caf-offline',
        apply: 'build',
        configResolved(config) {
            outDir = path.resolve(config.root, config.build.outDir)
        },
        closeBundle() {
            if (!fs.existsSync(path.join(outDir, 'index.html'))) return
            const files = walk(outDir).filter(precached).sort()
            const hash = crypto.createHash('sha256')
            for (const file of files) hash.update(file).update(fs.readFileSync(path.join(outDir, file)))

            const routes = {}
            for (const file of files.filter((f) => f.endsWith('index.html'))) {
                const route = `/${file.replace(/\/?index\.html$/, '')}`
                routes[route] = `/${file}`
            }
            const manifest = { VERSION: hash.digest('hex').slice(0, 12), PRECACHE: files.map((f) => `/${f}`), ROUTES: routes }
            const template = fs.readFileSync(new URL('./sw-template.js', import.meta.url), 'utf8')
            fs.writeFileSync(path.join(outDir, 'sw.js'), `self.__MANIFEST__ = ${JSON.stringify(manifest)};\n\n${template}`)
        },
    }
}
