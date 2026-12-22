// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

/**
 * URL canónica do site.
 *
 * Ordem de resolução:
 *   1. SITE_URL — variável de ambiente (Vercel: Project Settings > Environment
 *      Variables). Define o domínio em canonical, hreflang, og:url e sitemap.
 *   2. https://andresonzeus.pt — domínio final previsto.
 *
 * Definir SITE_URL é o que permite trocar de domínio sem tocar em código.
 */
const SITE_URL = process.env.SITE_URL || "https://andresonzeus.pt";

if (!process.env.SITE_URL) {
  console.warn(
    "\n[andreson-zeus] SITE_URL não está definida — a URL canónica será " +
      `"${SITE_URL}".\n` +
      "  Se esse domínio ainda não estiver registado e apontado para este\n" +
      "  deploy, defina SITE_URL com o domínio em uso, senão o canonical,\n" +
      "  o hreflang e o sitemap apontam para um endereço que não responde.\n"
  );
}

/**
 * Só a produção deve ser indexável. Na Vercel, VERCEL_ENV vale "production"
 * nos deploys de produção e "preview" nos de pre-visualização — assim um
 * preview nunca é indexado nem canoniciza a produção.
 */
const IS_PRODUCTION = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV !== "development";

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: "static",
  build: {
    // Formata o HTML durante o build (menor payload, mesmo render).
    format: "directory",
  },
  vite: {
    plugins: [tailwindcss()],
    define: {
      __SITE_URL__: JSON.stringify(SITE_URL),
      __IS_PRODUCTION__: JSON.stringify(IS_PRODUCTION),
    },
  },
});
