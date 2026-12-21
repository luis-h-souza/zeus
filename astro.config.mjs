// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // URL canónica do site. É usada nas URLs absolutas do sitemap e como
  // fallback do Astro — mantê-la em sincronia com `site.url` (src/config/site.ts).
  site: "https://andresonzeus.pt",
  output: "static",
  build: {
    // Formata o HTML durante o build (menor payload, mesmo render).
    format: "directory",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
