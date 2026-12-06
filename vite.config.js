import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import seo from './scripts/vite-plugin-seo.js'

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), 'VITE_')

    return {
        plugins: [react(), seo({ siteUrl: env.VITE_SITE_URL })],
        server: { port: 3000 },
        preview: { port: 3000 },
        // Même dossier de sortie qu'avec Create React App : le déploiement sur le VPS ne change pas.
        build: { outDir: 'build' },
    }
})
