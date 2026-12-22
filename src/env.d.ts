/// <reference types="astro/client" />

/**
 * Constantes injetadas pelo Vite durante o build (ver `astro.config.mjs`).
 *
 * Permitem ler valores do ambiente em código TypeScript sem depender dos
 * tipos de Node, que não estão instalados neste projeto.
 */

/** URL canónica do site (canonical, hreflang, og:url, sitemap, robots). */
declare const __SITE_URL__: string;

/** `true` apenas em deploys de produção (as pre-visualizações ficam noindex). */
declare const __IS_PRODUCTION__: boolean;
