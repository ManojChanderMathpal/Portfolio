    // vite.config.js (or .ts)
    import { defineConfig } from 'vite';
    import tailwindcss from '@tailwindcss/vite';

    export default defineConfig({
      plugins: [
        // other plugins (e.g., react(), vue())
        tailwindcss(),
      ],
    });