import { site } from "../config/site";
import {
  ALL_LOCALES,
  DEFAULT_LOCALE,
  localeMeta,
  localePath,
  stripLocalePrefix,
  type Locale,
} from "../i18n/config";

/**
 * Constrói uma URL absoluta a partir de um caminho interno.
 * `siteUrl("/servicos")` -> "https://andresonzeus.pt/servicos"
 */
export function siteUrl(path = "/"): string {
  const base = site.url.replace(/\/+$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  const normalized = clean === "/" ? "/" : clean.replace(/\/+$/, "");
  return `${base}${normalized}`;
}

/**
 * Descobre o idioma a partir do pathname (`/en/servicos` -> "en").
 */
export function detectLocale(pathname: string): Locale {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  for (const locale of ALL_LOCALES) {
    if (locale === DEFAULT_LOCALE) continue;
    if (clean === `/${locale}` || clean.startsWith(`/${locale}/`)) return locale;
  }
  return DEFAULT_LOCALE;
}

/**
 * Caminho base sem prefixo de idioma (`/en/servicos` -> "/servicos").
 */
export function basePath(pathname: string): string {
  return stripLocalePrefix(pathname);
}

export interface AlternateLink {
  readonly hreflang: string;
  readonly href: string;
}

/**
 * Lista de versões alternativas da página para `rel="alternate" hreflang`.
 * Inclui sempre `x-default` a apontar para a versão portuguesa.
 */
export function alternatesFor(pathname: string): AlternateLink[] {
  const base = basePath(pathname);
  const links: AlternateLink[] = ALL_LOCALES.map((locale) => ({
    hreflang: localeMeta[locale].htmlLang,
    href: siteUrl(localePath(base, locale)),
  }));
  links.push({
    hreflang: "x-default",
    href: siteUrl(localePath(base, DEFAULT_LOCALE)),
  });
  return links;
}

/**
 * URL canónica da página (uma só por idioma, apontando para si própria).
 */
export function canonicalFor(pathname: string, locale: Locale): string {
  return siteUrl(localePath(basePath(pathname), locale));
}

/**
 * Caminho "bonito" da página, já normalizado para uso em breadcrumbs.
 */
export function prettyPath(pathname: string): string {
  const base = basePath(pathname);
  return base === "/" ? "/" : base.replace(/\/+$/, "");
}

/**
 * `true` apenas em deploys de produção.
 *
 * Nas pre-visualizações (Vercel `preview`, branches alternativos) o site
 * inteiro é servido com `noindex`, para que o Google não indexe URLs
 * duplicadas a canonicizar a produção.
 */
export function isProductionBuild(): boolean {
  return __IS_PRODUCTION__;
}
