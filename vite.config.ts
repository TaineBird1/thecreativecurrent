import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: isSsrBuild ? {} : {
    rolldownOptions: {
      input: { main: "index.html", studioAnalytics: "src/studio-analytics.ts" },
      output: {
        entryFileNames: (chunk) => chunk.name === "studioAnalytics" ? "assets/studio-analytics.js" : "assets/[name]-[hash].js",
        codeSplitting: {
          groups: [{ name: 'posthog', test: /[\\/]node_modules[\\/]posthog-js[\\/]/ }],
        },
      },
    },
  },
  ssr: {
    noExternal: true,
  },
}))
