import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import seo from './scripts/vite-plugin-seo.js'
import content from './scripts/vite-plugin-content.js'
import downloads from './scripts/vite-plugin-downloads.js'
import offline from './scripts/vite-plugin-offline.js'

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), 'VITE_')

    return {
        plugins: [
            content(),
            react(),
            seo({ siteUrl: env.VITE_SITE_URL }),
            downloads({ siteUrl: env.VITE_SITE_URL }),
            offline(),
        ],
        server: { port: 3000 },
        preview: { port: 3000 },
        // Même dossier de sortie qu'avec Create React App : le déploiement sur le VPS ne change pas.
        build: { outDir: 'build' },
    }
})
