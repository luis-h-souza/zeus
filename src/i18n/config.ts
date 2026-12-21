export type Locale = "pt" | "en" | "es" | "fr";

export const DEFAULT_LOCALE: Locale = "pt";
export const SECONDARY_LOCALES: readonly Exclude<Locale, "pt">[] = ["en", "es", "fr"];
export const ALL_LOCALES: readonly Locale[] = ["pt", "en", "es", "fr"];

export interface LocaleMeta {
  readonly code: Locale;
  readonly htmlLang: string;
  readonly shortLabel: string;
  readonly nativeName: string;
}

export const localeMeta: Record<Locale, LocaleMeta> = {
  pt: {
    code: "pt",
    htmlLang: "pt-PT",
    shortLabel: "PT",
    nativeName: "Português",
  },
  en: {
    code: "en",
    htmlLang: "en",
    shortLabel: "EN",
    nativeName: "English",
  },
  es: {
    code: "es",
    htmlLang: "es",
    shortLabel: "ES",
    nativeName: "Español",
  },
  fr: {
    code: "fr",
    htmlLang: "fr",
    shortLabel: "FR",
    nativeName: "Français",
  },
};

/**
 * Strips any secondary locale prefix (`/en`, `/es`, `/fr`) from a pathname
 * to obtain the canonical route relative to `/`.
 */
export function stripLocalePrefix(pathname: string): string {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  for (const loc of SECONDARY_LOCALES) {
    if (clean === `/${loc}` || clean === `/${loc}/`) {
      return "/";
    }
    if (clean.startsWith(`/${loc}/`)) {
      return clean.slice(loc.length + 1);
    }
  }
  return clean === "" ? "/" : clean;
}

/**
 * Builds a localized URL preserving the canonical path, optional query string, and hash.
 */
export function localePath(path: string, locale: Locale): string {
  const [withoutHash, hash] = path.split("#");
  const [rawPathname, query] = (withoutHash || "/").split("?");
  const base = stripLocalePrefix(rawPathname || "/");
  const normalizedBase = base === "/" ? "" : base.replace(/\/+$/, "");

  const prefixed =
    locale === DEFAULT_LOCALE
      ? normalizedBase || "/"
      : `/${locale}${normalizedBase}`;

  const queryPart = query ? `?${query}` : "";
  const hashPart = hash ? `#${hash}` : "";
  return `${prefixed}${queryPart}${hashPart}`;
}
