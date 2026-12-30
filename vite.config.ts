import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// На GitHub Pages сайт проекта живёт в подпапке /имя-репозитория/.
// Адрес подставляет .github/workflows/deploy.yml через BASE_PATH.
const base = `/${(process.env.BASE_PATH ?? '').replace(/^\/|\/$/g, '')}/`.replace('//', '/');

export default defineConfig({
  base,
  plugins: [react()],
});
