import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const pagina = (nome: string) => fileURLToPath(new URL(nome, import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5180 },
  build: {
    rollupOptions: {
      // Só a entrada (/) vai para o público. O painel da lâmpada (luz.html)
      // existe apenas no `npm run dev` e não é publicado.
      input: { inicio: pagina('index.html') },
    },
  },
})
