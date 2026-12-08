import handlebars from 'vite-plugin-handlebars'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const page = (name) => fileURLToPath(new URL(`./${name}`, import.meta.url))

// https://vite.dev/config/
// Несколько HTML-страниц: Vite собирает каждую из них как отдельный вход.
export default defineConfig({
  publicDir: fileURLToPath(new URL('./public', import.meta.url)),
  plugins: [
    tailwindcss(),
    // HTML-partials: layout, header, aside, footer, head збираються з src/partials
    handlebars({
      partialDirectory: fileURLToPath(new URL('./src/partials', import.meta.url)),
      context(pagePath) {
        const pages = {
          '/index.html': { pageTitle: 'Головна', activePage: 'index' },
          '/about.html': { pageTitle: 'Про нас', activePage: 'about' },
          '/contacts.html': { pageTitle: 'Контакти', activePage: 'contacts' },
        }
        return {
          siteName: 'Лабораторна 7',
          labName: 'Лабораторна № 7',
          studentGroup: '6.1214-пі-1',
          studentEmail: 'nikita@gmail.com',
          ...pages[pagePath],
        }
      },
      helpers: {
        eq: (a, b) => a === b,
      },
    }),
  ],
  build: {
    outDir: fileURLToPath(new URL('./dist', import.meta.url)),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: page('index.html'),
        about: page('about.html'),
        contacts: page('contacts.html'),
      },
    },
  },
})
