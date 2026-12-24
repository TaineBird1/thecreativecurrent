import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const DEFAULT_GA_MEASUREMENT_ID = 'G-ZFKZE3V96V'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  // Public Measurement ID, not a secret. Defaulting here means production
  // records traffic without a Vercel env-var step; set VITE_GA_MEASUREMENT_ID
  // only to point a preview at a different GA4 property.
  const gaMeasurementId = env.VITE_GA_MEASUREMENT_ID || DEFAULT_GA_MEASUREMENT_ID

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'ga4-measurement-id',
        transformIndexHtml(html) {
          return html.replaceAll('__GA_MEASUREMENT_ID__', gaMeasurementId)
        },
      },
    ],
  }
})
