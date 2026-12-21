import type { APIRoute } from "astro";
import { site } from "../config/site";
import { allRoutes } from "../lib/routes";
import { siteUrl } from "../lib/seo";

export const prerender = true;

/**
 * Sitemap estático gerado no build.
 *
 * Inclui as alternativas `xhtml:link` por idioma — é isso que permite ao
 * Google associar `/en/servicos` a `/servicos` como a mesma página em
 * línguas diferentes, em vez de as tratar como conteúdo duplicado.
 */
export const GET: APIRoute = () => {
  const routes = allRoutes();
  const lastmod = site.lastModified;

  const byBase = new Map<string, typeof routes>();
  for (const route of routes) {
    const list = byBase.get(route.base) ?? [];
    list.push(route);
    byBase.set(route.base, list);
  }

  const entries = routes
    .map((route) => {
      const group = byBase.get(route.base) ?? [];
      const alternates = group
        .map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${alt.locale === "pt" ? "pt-PT" : alt.locale}" href="${siteUrl(alt.path)}"/>`
        )
        .join("\n");
      const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl(group.find((g) => g.locale === "pt")?.path ?? "/")}"/>`;

      return [
        "  <url>",
        `    <loc>${siteUrl(route.path)}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority.toFixed(1)}</priority>`,
        alternates,
        xDefault,
        "  </url>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
