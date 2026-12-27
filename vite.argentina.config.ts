import { existsSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// Second app of this repo, served from https://<user>.github.io/namibia-wildlife/argentina/
// It is built AFTER the Namibia app, into a sub-folder of the same dist/.
const BASE = "/namibia-wildlife/argentina/";

const PHOTOS = fileURLToPath(new URL("./argentina/src/assets/photos/", import.meta.url));
const photoBytes = existsSync(PHOTOS) ? readdirSync(PHOTOS).filter((f) => f.endsWith(".webp")).reduce((n, f) => n + statSync(PHOTOS + f).size, 0) : 0;

export default defineConfig({
  root: fileURLToPath(new URL("./argentina", import.meta.url)),
  base: BASE,
  css: { postcss: {} },
  // The app tells the size of the photo download before it starts.
  define: { __PHOTO_BYTES__: JSON.stringify(photoBytes) },
  build: { assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        // Photos get their own folder, so the service worker can tell them apart.
        assetFileNames: (a) => `assets/${a.originalFileNames.some((f) => f.includes("assets/photos/")) ? "photos/" : ""}[name]-[hash][extname]`,
      },
    },
    outDir: fileURLToPath(new URL("./dist/argentina", import.meta.url)),
    emptyOutDir: true,
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "prompt",
      manifest: {
        id: BASE,
        name: "Guía de Argentina",
        short_name: "Argentina",
        description: "Guía de campo e itinerario: Iguazú, Buenos Aires y Patagonia",
        lang: "es",
        start_url: BASE,
        scope: BASE,
        display: "standalone",
        background_color: "#fbf4ea",
        theme_color: "#fbf4ea",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,webp,woff2}"],
        // Some 16 MB of photos: not downloaded on install, but kept once seen or when asked for in Viaje.
        globIgnores: ["**/node_modules/**/*", "**/assets/photos/**"],
        runtimeCaching: [{
          urlPattern: /\/argentina\/assets\/photos\/[^/]+\.webp$/,
          handler: "CacheFirst",
          options: {
            cacheName: "argentina-fotos", // also in src/lib/fotos.ts
            expiration: { maxEntries: 600 },
            cacheableResponse: { statuses: [200] },
          },
        }],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
      },
    }),
  ],
});
