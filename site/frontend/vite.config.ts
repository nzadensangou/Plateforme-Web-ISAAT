import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Les ports viennent de site/.env.local (modèle : site/.env.example).
// En développement, /api est transmis à l'API Spring Boot : le navigateur ne voit qu'une seule origine,
// ce qui permet au cookie de session (SameSite=Strict) de fonctionner.
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, '..', ''), ...process.env }
  for (const cle of ['SITE_PORT', 'API_PORT']) {
    if (!env[cle]) throw new Error(`${cle} manquant : copier site/.env.example vers site/.env.local`)
  }
  return {
    plugins: [react(), tailwindcss()],
    envDir: '..',
    server: {
      port: Number(env.SITE_PORT),
      strictPort: true,
      proxy: { '/api': env.VITE_API_PROXY_TARGET ?? `http://localhost:${env.API_PORT}` },
    },
  }
})
