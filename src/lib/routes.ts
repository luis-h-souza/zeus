import { ALL_LOCALES, localePath, type Locale } from "../i18n/config";
import { getServicesData } from "../data/services";

export type ChangeFreq =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

export interface RouteDefinition {
  /** Caminho base, sem prefixo de idioma. */
  readonly base: string;
  readonly changefreq: ChangeFreq;
  readonly priority: number;
}

/**
 * Rotas "de topo" do site — partilhadas por todos os idiomas.
 */
const STATIC_ROUTES: readonly RouteDefinition[] = [
  { base: "/", changefreq: "weekly", priority: 1.0 },
  { base: "/servicos", changefreq: "monthly", priority: 0.9 },
  { base: "/portfolio", changefreq: "monthly", priority: 0.7 },
  { base: "/sobre", changefreq: "yearly", priority: 0.6 },
  { base: "/contacto", changefreq: "monthly", priority: 0.8 },
  { base: "/privacidade", changefreq: "yearly", priority: 0.2 },
];

/**
 * Todas as rotas do site, uma por idioma.
 */
export function allRoutes(): {
  locale: Locale;
  base: string;
  path: string;
  changefreq: ChangeFreq;
  priority: number;
}[] {
  const routes: {
    locale: Locale;
    base: string;
    path: string;
    changefreq: ChangeFreq;
    priority: number;
  }[] = [];

  for (const locale of ALL_LOCALES) {
    for (const route of STATIC_ROUTES) {
      routes.push({
        locale,
        base: route.base,
        path: localePath(route.base, locale),
        changefreq: route.changefreq,
        priority: route.priority,
      });
    }

    for (const service of getServicesData(locale)) {
      const base = `/servicos/${service.slug}`;
      routes.push({
        locale,
        base,
        path: localePath(base, locale),
        changefreq: "monthly",
        priority: 0.8,
      });
    }
  }

  return routes;
}
