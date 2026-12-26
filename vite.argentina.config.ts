import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// Second app of this repo, served from https://<user>.github.io/namibia-wildlife/argentina/
// It is built AFTER the Namibia app, into a sub-folder of the same dist/.
const BASE = "/namibia-wildlife/argentina/";

export default defineConfig({
  root: fileURLToPath(new URL("./argentina", import.meta.url)),
  base: BASE,
  css: { postcss: {} },
  build: { assetsInlineLimit: 0,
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
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
      },
    }),
  ],
});
