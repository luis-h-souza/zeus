import type { APIRoute } from "astro";
import { siteUrl } from "../lib/seo";

export const prerender = true;

/**
 * robots.txt gerado no build.
 *
 * A URL do sitemap vem de `site.url` — a mesma fonte de verdade que o
 * canonical e o hreflang. Assim, trocar de domínio (via a variável de
 * ambiente `SITE_URL`) não deixa o robots.txt a apontar para o domínio
 * antigo.
 */
export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /

# Bloqueia páginas internas sem valor para indexação
Disallow: /404
Disallow: /404.html

Sitemap: ${siteUrl("/sitemap.xml")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
