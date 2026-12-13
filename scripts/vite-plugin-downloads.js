// Plugin Vite : fichiers à télécharger, produits à partir des données du site pour rester toujours à jour.
//   /agenda/*.ics : « Ajouter à mon agenda » (src/calendar.js)
//   /kit/*.pdf    : kit du candidat (src/assets/Data/kit.js, mis en page par scripts/pdf.js)
// Au build, ils sont écrits dans build/ ; en développement, ils sont produits à chaque demande.

import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { calendar } from '../src/utils/ics.js'
import { renderPdf } from './pdf.js'

// load(chemin) importe un module de src/ : directement au build, par Vite en développement
// (pour que les modifications de festival.js ou kit.js soient prises en compte sans redémarrer).
async function downloads(load, site) {
    const [{ FESTIVAL }, { CALENDAR_FILES, calendarEvents }, { KIT, kitDocument, kitHref }] = await Promise.all([
        load('/src/assets/Data/festival.js'),
        load('/src/calendar.js'),
        load('/src/assets/Data/kit.js'),
    ])
    const files = new Map()
    for (const [id, event] of Object.entries(calendarEvents(site))) {
        files.set(CALENDAR_FILES[id], {
            type: 'text/calendar; charset=utf-8',
            build: async () => calendar({ name: FESTIVAL.name, events: [event] }),
        })
    }
    for (const doc of KIT) {
        files.set(kitHref(doc), {
            type: 'application/pdf',
            build: () =>
                renderPdf(kitDocument(doc.id, { site }), { festival: FESTIVAL.name, provisional: FESTIVAL.provisional }),
        })
    }
    return files
}

export default function downloadsPlugin({ siteUrl } = {}) {
    const site = (siteUrl || '').replace(/\/$/, '') || null
    let root
    let outDir

    return {
        name: 'caf-downloads',
        configResolved(config) {
            root = config.root
            outDir = path.resolve(config.root, config.build.outDir)
        },
        configureServer(server) {
            server.middlewares.use(async (req, res, next) => {
                const pathname = decodeURIComponent((req.url || '').split('?')[0])
                if (!pathname.startsWith('/agenda/') && !pathname.startsWith('/kit/')) return next()
                try {
                    const files = await downloads((p) => server.ssrLoadModule(p), site || `http://${req.headers.host}`)
                    const file = files.get(pathname)
                    if (!file) return next()
                    res.setHeader('Content-Type', file.type)
                    res.end(await file.build())
                } catch (error) {
                    next(error)
                }
            })
        },
        async writeBundle() {
            const files = await downloads((p) => import(pathToFileURL(path.join(root, p)).href), site)
            for (const [href, file] of files) {
                const target = path.join(outDir, href.slice(1))
                fs.mkdirSync(path.dirname(target), { recursive: true })
                fs.writeFileSync(target, await file.build())
            }
        },
    }
}
